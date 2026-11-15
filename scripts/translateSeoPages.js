// Translates the published Spanish 2-hour pages into English and stores each as
// a `paseo-2h-en` row in seo_pages, which is what /en/city/<slug>/2-hour-walk
// serves. Run it after generating or regenerating a Spanish page:
//
//   npm run seo:translate                   # every city that needs it
//   npm run seo:translate -- --city sevilla # one city (Spanish slug)
//   npm run seo:translate -- --force        # retranslate up-to-date pages too
//   npm run seo:translate -- --dry-run      # no DB writes, print the result
//
// The English page is the Spanish page in another language, never a separate
// generation: same stops, same order, same coordinates, same total distance.
// Only the stop names (the title of each stop's own English Wikipedia article,
// when it has one), their descriptions and the intro change. That is on
// purpose: the Spanish text already went through the gates that keep invented
// neighbourhoods, centuries and styles off the site, and a translation of it
// asserts nothing new, as long as it IS a translation. The checks below are
// there to catch the ways it might not be: a stop left out, text that grew or
// shrank, or Spanish that came back untranslated.
//
// A page that is already translated and newer than its Spanish original is
// skipped unless --force. A failed translation never replaces a published one.

require('dotenv').config();
const { initDatabase, query, getPool } = require('../database');
const { CITY_BY_SLUG } = require('../cityData');
const { EN_WALK_TYPE, ES_WALK_TYPE, CITY_EN_BY_SLUG } = require('../seoPagesEn');
const { parseLLMJsonSafe, llmCandidates, callLLMOnce, fetchExternal } = require('../server');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SLEEP_BETWEEN_WIKI = 400;
const SLEEP_BETWEEN_PAGES = 5000;

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i !== -1 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : null;
};
const DRY_RUN = flag('dry-run');
const FORCE = flag('force');
const ONLY_CITY = opt('city');

// "Seville Cathedral (building)" -> "Seville Cathedral"; same clean-up the
// generator applies to Spanish titles.
// Also "Plaza de España, Seville" -> "Plaza de España": the article title
// disambiguates by city, and on the city's own page that reads as a mistake.
// The same goes for the country ("La Caleta, Spain").
function cleanTitle(title, ...places) {
  let out = String(title || '').replace(/\s*\([^)]*\)\s*$/, '').replace(/\.+$/, '').trim();
  for (const place of places) {
    if (place && out.endsWith(`, ${place}`)) out = out.slice(0, -place.length - 2).trim();
  }
  return out;
}

// Stops whose English article is about something else than the stop, found by
// reading the full list of 308 names after the first run. An interlanguage link
// joins two articles, not two names: Pamplona's "Monumento a los Fueros" links
// to "Gamazada" (the protest it commemorates) and its archbishop's palace to
// the archdiocese. Keyed by Spanish city slug and the stop's Spanish name; the
// value is the name the English page uses. Check the summary's names after
// translating a new city and add to this when a link misleads.
const NAME_OVERRIDES = {
  'pamplona|Monumento a los Fueros de Navarra': 'Monumento a los Fueros de Navarra',
  'pamplona|Arzobispado de Pamplona': 'Arzobispado de Pamplona',
  'cadiz|Casa de Iberoamérica': 'Casa de Iberoamérica',
  'girona|Museo de Historia de los Judíos': 'Museum of Jewish History',
  'oviedo|Edificio histórico Universidad de Oviedo': 'University of Oviedo (historic building)',
  'segovia|Convento del Corpus Christi (Antigua Sinagoga Mayor)': 'Corpus Christi Convent (Old Main Synagogue)',
  // No English article at all, and a Spanish name makes no sense in Budapest.
  'budapest|Museo de Historia de Budapest': 'Budapest History Museum',
};

// The stop's name on the English page: its own English article's title, or the
// name it already has. Never a guess: a stop without an English article keeps
// the local name, which is also what the street sign says.
//
// Wikipedia throttles bursts, and a throttled lookup must not be read as "this
// stop has no English article": the first run left Prague's Charles Bridge as
// "Puente Carlos" that way. So an answer is either a title, null (the article
// has no English version) or a thrown WikiBusy after three tries, which fails
// the page instead of publishing it half-named.
class WikiBusy extends Error {}

async function englishTitle(lang, title) {
  if (lang.toLowerCase() === 'en') return title;
  if (!/^[a-z]{2,8}(-[a-z0-9]{2,8})?$/i.test(lang)) return null;
  const url = `https://${lang.toLowerCase()}.wikipedia.org/w/api.php?action=query&prop=langlinks&lllang=en&redirects=1&format=json&formatversion=2&titles=${encodeURIComponent(title)}`;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await sleep(4000 * attempt);
    try {
      const res = await fetchExternal(url, {
        timeoutMs: 8000,
        withStatus: true,
        headers: { 'User-Agent': 'RandomTripGenerator/1.0 (https://randomtripgenerator.com)' },
      });
      const pages = res.body?.query?.pages;
      if (res.status === 200 && Array.isArray(pages)) {
        const hit = pages.flatMap((p) => p.langlinks || []).find((l) => l.lang === 'en');
        return hit?.title || null;
      }
    } catch (_) { /* retry */ }
  }
  throw new WikiBusy(`${lang}:${title}`);
}

async function englishName(item, city) {
  const override = NAME_OVERRIDES[`${city.slug}|${item.name}`];
  if (override) return override;
  const m = /^([^:]+):(.+)$/.exec(String(item.wikipedia || ''));
  if (!m) return item.name;
  const title = await englishTitle(m[1], m[2]);
  await sleep(SLEEP_BETWEEN_WIKI);
  const clean = cleanTitle(title, city.name, city.country);
  return clean || item.name;
}

async function translateWithLLM(city, intro, items, names) {
  const candidates = llmCandidates();
  if (!candidates.length) {
    console.error('[Translate] Sin clave de LLM (LLM_API_KEY o NEBIUS_API_KEY).');
    return null;
  }
  // Handed over as JSON so a stop's name and its description cannot run
  // together: with a "name | description" line the model copied the name to
  // the front of every translated description.
  const input = {
    intro,
    stops: items.map((item, i) => ({ spanish_name: item.name, english_name: names[i], description: item.description })),
  };
  const prompt = `Translate into English the text of a Spanish travel page about a 2-hour walk in ${city.name}, ${city.country}. This is the page, as JSON:

${JSON.stringify(input, null, 1)}

Translate "intro" and each stop's "description". Rules:
- A faithful translation: the same facts in the same order. Do NOT add any fact, date, century, architectural style, neighbourhood or superlative that is not in the Spanish, and do not leave any out.
- Natural, plain US English in full sentences, as a person would write it. No exclamation marks, no "nestled", "boasts", "vibrant", "hidden gem", "must-see".
- Wherever the text names one of the stops, write that stop's "english_name" instead of its Spanish name. Leave every other proper name as it is.
- A description must NOT begin with the stop's name: translate only what the description says.
- The city is "${city.name}" in English.
- One description per stop, in the same order.

Return JSON: {"intro": "...", "descriptions": ["...", "..."]}`;

  for (const { apiKey, apiBaseUrl, model } of candidates) {
    try {
      const content = await callLLMOnce(
        {
          model,
          messages: [
            { role: 'system', content: 'You are a careful translator of travel writing from Spanish to English. Answer with valid JSON only.' },
            { role: 'user', content: prompt },
          ],
          temperature: 0.2,
          max_tokens: 6000,
          response_format: { type: 'json_object' },
        },
        apiBaseUrl,
        apiKey
      );
      const parsed = content ? parseLLMJsonSafe(content) : null;
      if (parsed && typeof parsed.intro === 'string' && Array.isArray(parsed.descriptions)) {
        return { intro: parsed.intro.trim(), descriptions: parsed.descriptions.map((d) => String(d || '').trim()) };
      }
      console.error(`[Translate] Respuesta inservible de ${model}.`);
    } catch (e) {
      console.error(`[Translate] Falló ${model}:`, e.message);
    }
  }
  return null;
}

// Spanish function words with no English homograph. One of them inside a place
// name proves nothing ("Mirador del Valle"), so the names are removed first and
// it takes three different ones to call a text untranslated.
const SPANISH_WORD_RE = /\b(que|con|para|una|muy|más|está|desde|donde|también|pero|entre|sobre|hacia|los|las|del|por|sus|esta|este|como)\b/gi;

function looksSpanish(text, names) {
  let rest = String(text || '');
  for (const name of names) {
    if (name) rest = rest.split(name).join(' ');
  }
  const hits = new Set((rest.match(SPANISH_WORD_RE) || []).map((w) => w.toLowerCase()));
  return hits.size >= 3;
}

// Returns a reason code, or null when the translation can be published.
function translationProblem({ city, esIntro, esItems, names, intro, descriptions }) {
  if (descriptions.length !== esItems.length) return `count:${descriptions.length}/${esItems.length}`;
  const allNames = [...names, ...esItems.map((i) => i.name), city.name];
  for (let i = 0; i < esItems.length; i++) {
    const es = String(esItems[i].description || '');
    const en = descriptions[i];
    if (en.length < 40) return `too_short:${names[i]}`;
    if (en.length > 450) return `too_long:${names[i]}`;
    const ratio = en.length / Math.max(1, es.length);
    if (ratio < 0.5 || ratio > 1.7) return `length_ratio:${names[i]}:${ratio.toFixed(2)}`;
    if (looksSpanish(en, allNames)) return `not_english:${names[i]}`;
    if (/[¿¡]/.test(en) || en.includes('!')) return `punctuation:${names[i]}`;
    // The page prints "Name: description", so a description that opens with
    // the name reads "Seville Cathedral: Seville Cathedral The main…".
    if (en.startsWith(names[i]) || en.startsWith(esItems[i].name)) return `starts_with_name:${names[i]}`;
  }
  // A stop still called by its Spanish name in the intro, when the list right
  // below it uses the English one.
  const leftover = esItems.find((item, i) =>
    item.name !== names[i] && !names[i].includes(item.name) && intro.includes(item.name));
  if (leftover) return `intro_spanish_name:${leftover.name}`;
  if (intro.length < 120) return 'intro_too_short';
  const introRatio = intro.length / Math.max(1, esIntro.length);
  if (introRatio < 0.5 || introRatio > 1.7) return `intro_length_ratio:${introRatio.toFixed(2)}`;
  if (!intro.includes(city.name)) return 'intro_missing_city';
  if (looksSpanish(intro, allNames)) return 'intro_not_english';
  if (/[¿¡]/.test(intro) || intro.includes('!')) return 'intro_punctuation';
  return null;
}

async function upsert(citySlug, intro, items, totalDistanceM) {
  await query(
    `INSERT INTO seo_pages
       (city_slug, page_type, status, reject_reason, title, meta_description, intro, content, total_distance_m, updated_at)
     VALUES ($1, $2, 'published', NULL, NULL, NULL, $3, $4, $5, NOW())
     ON CONFLICT (city_slug, page_type) DO UPDATE SET
       status = 'published',
       reject_reason = NULL,
       title = NULL,
       meta_description = NULL,
       intro = EXCLUDED.intro,
       content = EXCLUDED.content,
       total_distance_m = EXCLUDED.total_distance_m,
       updated_at = NOW()`,
    [citySlug, EN_WALK_TYPE, intro, JSON.stringify(items), totalDistanceM]
  );
}

async function main() {
  await initDatabase();

  const rows = (await query(
    `SELECT city_slug, page_type, intro, content, total_distance_m, updated_at
       FROM seo_pages WHERE status = 'published' AND page_type IN ($1, $2)`,
    [ES_WALK_TYPE, EN_WALK_TYPE]
  )).rows;
  const spanish = rows.filter((r) => r.page_type === ES_WALK_TYPE && CITY_BY_SLUG[r.city_slug] && CITY_EN_BY_SLUG[r.city_slug]);
  const english = Object.fromEntries(rows.filter((r) => r.page_type === EN_WALK_TYPE).map((r) => [r.city_slug, r]));

  const todo = spanish
    .filter((r) => !ONLY_CITY || r.city_slug === ONLY_CITY)
    .sort((a, b) => a.city_slug.localeCompare(b.city_slug));
  if (!todo.length) {
    console.error(ONLY_CITY ? `No hay página de 2 horas publicada para: ${ONLY_CITY}` : 'No hay páginas de 2 horas publicadas.');
    process.exitCode = 1;
    return;
  }

  const results = [];
  for (const es of todo) {
    const city = CITY_EN_BY_SLUG[es.city_slug];
    const existing = english[es.city_slug];
    if (existing && !FORCE && new Date(existing.updated_at) >= new Date(es.updated_at)) {
      results.push({ ciudad: es.city_slug, estado: 'al día', motivo: '' });
      continue;
    }

    const esItems = Array.isArray(es.content) ? es.content : [];
    const names = [];
    let busy = null;
    for (const item of esItems) {
      let name;
      try {
        name = await englishName(item, city);
      } catch (e) {
        busy = e.message;
        break;
      }
      // Two stops must not end up under one name.
      if (names.includes(name)) name = item.name;
      names.push(name);
    }
    if (busy) {
      console.error(`[Translate] ${es.city_slug}: Wikipedia no responde (${busy})${existing ? '; se conserva la versión publicada' : ''}`);
      results.push({ ciudad: es.city_slug, estado: 'rechazada', motivo: 'wiki_unavailable' });
      await sleep(SLEEP_BETWEEN_PAGES);
      continue;
    }

    const out = await translateWithLLM(city, es.intro, esItems, names);
    const problem = out
      ? translationProblem({ city, esIntro: es.intro, esItems, names, intro: out.intro, descriptions: out.descriptions })
      : 'llm_failed';

    if (problem) {
      console.error(`[Translate] ${es.city_slug}: rechazada (${problem})${existing ? '; se conserva la versión publicada' : ''}`);
      results.push({ ciudad: es.city_slug, estado: 'rechazada', motivo: problem });
    } else {
      const items = esItems.map((item, i) => ({ ...item, name: names[i], description: out.descriptions[i] }));
      if (DRY_RUN) {
        console.log(`\n=== ${city.name} ===\n${out.intro}`);
        items.forEach((it, i) => console.log(`${i + 1}. ${it.name}: ${it.description}`));
      } else {
        await upsert(es.city_slug, out.intro, items, es.total_distance_m);
      }
      results.push({ ciudad: es.city_slug, estado: DRY_RUN ? 'ok (dry-run)' : 'publicada', motivo: '' });
    }
    await sleep(SLEEP_BETWEEN_PAGES);
  }

  console.log('\nResumen:');
  console.table(results);
}

main()
  .catch((e) => {
    console.error('Fallo fatal:', e);
    process.exitCode = 1;
  })
  .finally(async () => {
    const pool = getPool();
    if (pool) await pool.end();
  });
