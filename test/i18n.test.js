// The English site is the Spanish one seen through t('texto en español'): a
// string missing from the dictionary does not fail at runtime, it just shows in
// Spanish on an English page. These tests are what catches it instead: every
// literal handed to t() needs an English entry, and the city data that exists
// once per language has to describe the same cities.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const SRC = path.join(__dirname, '..', 'client', 'src');
const load = (rel) => import(pathToFileURL(path.join(SRC, rel)).href);

function sourceFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === 'i18n' ? [] : sourceFiles(full);
    return /\.(jsx?|mjs)$/.test(entry.name) ? [full] : [];
  });
}

// t('…'), t("…") and t(`…`) with a literal first argument. A template literal
// with ${} in it is not a key t() can look up, so it is reported separately.
const T_CALL_RE = /(?<![\w.])t\(\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`)/g;

function keysIn(file) {
  const text = fs.readFileSync(file, 'utf8');
  const keys = [];
  for (const m of text.matchAll(T_CALL_RE)) {
    const raw = m[1] ?? m[2] ?? m[3];
    // Evaluate the literal's escapes the way the source would.
    keys.push({ key: raw.replace(/\\(['"`\\])/g, '$1').replace(/\\n/g, '\n'), template: m[3] !== undefined });
  }
  return keys;
}

test('every Spanish string passed to t() has an English translation', async () => {
  const en = (await load('i18n/en/index.js')).default;
  const missing = [];
  const dynamic = [];
  const used = new Set();
  for (const file of sourceFiles(SRC)) {
    for (const { key, template } of keysIn(file)) {
      const where = `${path.relative(SRC, file)}: ${key}`;
      if (template && key.includes('${')) { dynamic.push(where); continue; }
      used.add(key);
      if (!Object.prototype.hasOwnProperty.call(en, key)) missing.push(where);
    }
  }
  assert.deepStrictEqual(dynamic, [], 't() no puede buscar una plantilla con ${}: usa {marcadores}');
  assert.deepStrictEqual(missing, [], 'cadenas sin traducción al inglés');
  assert.ok(used.size > 100, `solo se encontraron ${used.size} llamadas a t(): el patrón de búsqueda está roto`);
});

test('a translation keeps the placeholders of its Spanish source', async () => {
  const en = (await load('i18n/en/index.js')).default;
  const holes = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
  const wrong = Object.entries(en)
    // The English may drop a placeholder it has no use for, never invent one.
    .filter(([es, english]) => holes(english).split(',').filter(Boolean).some((h) => !holes(es).split(',').includes(h)))
    .map(([es]) => es);
  assert.deepStrictEqual(wrong, [], 'traducciones con marcadores que el original no tiene');
});

test('the English city data mirrors cityData.js', () => {
  const { CITIES } = require('../cityData');
  const { CITIES_EN } = require('../cityDataEn');
  assert.deepStrictEqual(Object.keys(CITIES_EN), CITIES.map((c) => c.slug), 'mismas ciudades, en el mismo orden');
  const slugs = new Set();
  for (const city of CITIES) {
    const en = CITIES_EN[city.slug];
    assert.match(en.slug, /^[a-z0-9-]+$/, `${city.slug}: slug en inglés`);
    assert.ok(!slugs.has(en.slug), `${en.slug}: slug en inglés repetido`);
    slugs.add(en.slug);
    assert.ok(en.name && en.country && en.region && en.intro, `${city.slug}: faltan campos`);
    assert.strictEqual(en.highlights.length, city.highlights.length, `${city.slug}: número de imprescindibles`);
    for (const h of en.highlights) assert.ok(h.name && h.blurb, `${city.slug}: imprescindible incompleto`);
  }
});

test('the client links to the same English slugs and names the server serves', async () => {
  const { CITIES_EN } = require('../cityDataEn');
  const { SEO_CITIES } = await load('constants/cities.js');
  for (const c of SEO_CITIES) {
    const server = CITIES_EN[c.slug];
    assert.strictEqual(c.en?.slug || c.slug, server.slug, `${c.slug}: slug en inglés`);
    assert.strictEqual(c.en?.name || c.name, server.name, `${c.slug}: nombre en inglés`);
    assert.strictEqual(c.en?.country || 'Spain', server.country, `${c.slug}: país en inglés`);
  }
});
