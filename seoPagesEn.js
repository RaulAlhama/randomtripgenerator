// The English edition of the server-rendered pages: /en/city/<slug> and
// /en/city/<slug>/2-hour-walk.
//
// Deliberately a separate module from seoPages.js rather than a `lang`
// parameter threaded through it. The Spanish builders and their quality gates
// were tuned against real failures and are left exactly as they were; what the
// two editions genuinely share (the arithmetic on the stops, the injection into
// the template) is imported from there, and what differs is prose, which a
// parameter would not have saved.
//
// An English 2-hour page is not generated: it is the published Spanish page,
// translated (scripts/translateSeoPages.js) and stored in seo_pages under the
// page type EN_WALK_TYPE. Same stops, same order, same coordinates and total
// distance, so the two editions can never describe different walks.

const { CITIES, CITY_BY_SLUG } = require('./cityData');
const { CITIES_EN } = require('./cityDataEn');
const {
  SITE_ORIGIN,
  escapeHtml,
  PAGE_TYPES,
  injectSeoContent,
  walkLegs,
  walkPayload,
  setAlternates,
  metersBetween,
  hasCoords,
  walkMinutes,
  STREET_FACTOR,
  AFFILIATE_IDS,
} = require('./seoPages');

const EN_WALK_TYPE = 'paseo-2h-en';
const EN_WALK_URL_SLUG = '2-hour-walk';
const ES_WALK_TYPE = 'paseo-2h';

// A city as the English site sees it. `slug` stays the Spanish one, the id the
// whole project (database, client photo list) uses; `enSlug` is the URL's.
function cityEn(city) {
  const en = CITIES_EN[city.slug];
  if (!en) return null;
  return {
    slug: city.slug,
    enSlug: en.slug,
    name: en.name,
    country: en.country,
    region: en.region,
    lat: city.lat,
    lng: city.lng,
    intro: en.intro,
    highlights: en.highlights,
  };
}

const CITIES_EN_LIST = CITIES.map(cityEn).filter(Boolean);
const CITY_EN_BY_EN_SLUG = Object.fromEntries(CITIES_EN_LIST.map((c) => [c.enSlug, c]));
const CITY_EN_BY_SLUG = Object.fromEntries(CITIES_EN_LIST.map((c) => [c.slug, c]));

const cityPathEn = (c) => `/en/city/${c.enSlug}`;
const walkPathEn = (c) => `${cityPathEn(c)}/${EN_WALK_URL_SLUG}`;
const cityPathEs = (c) => `/ciudad/${c.slug}`;
const walkPathEs = (c) => `${cityPathEs(c)}/${PAGE_TYPES[ES_WALK_TYPE].urlSlug}`;

const cityTitle = (c) => `Things to do in ${c.name}`;
const walkH1 = (c) => `What to see in ${c.name} in 2 hours on foot`;
const walkLabel = (c) => `${c.name} in 2 hours on foot`;

function formatKmEn(meters) {
  return `${(meters / 1000).toFixed(1)} km`;
}

function formatWalkDistanceEn(meters) {
  if (meters < 1000) return `${Math.max(50, Math.round(meters / 50) * 50)} m`;
  return formatKmEn(meters);
}

function englishArticleUrl(title) {
  const t = String(title || '').trim();
  return t ? `https://en.wikipedia.org/wiki/${encodeURIComponent(t.replace(/ /g, '_'))}` : null;
}

// Same questions and the same numbers as walkFaq() in seoPages.js.
function walkFaqEn(city, page) {
  const items = (page.content || []).filter(hasCoords);
  const total = page.total_distance_m;
  if (items.length < 2 || !total) return [];

  const faq = [];
  const walking = walkMinutes(total);
  const perStop = Math.floor((120 - walking) / items.length);
  faq.push({
    q: `How long does this walk in ${city.name} take?`,
    a: `It is ${formatKmEn(total)} on foot, about ${walking} minutes of walking without stopping.` +
      (perStop >= 3
        ? ` The rest of the 2 hours is split between the ${items.length} stops: about ${perStop} minutes at each, enough to see it from the outside and take photos.`
        : ''),
  });

  const first = items[0];
  const last = items[items.length - 1];
  const back = metersBetween(first, last) * STREET_FACTOR;
  faq.push({
    q: 'Where does it start and where does it end?',
    a: `The first stop is ${first.name} and the last is ${last.name}. The end is about ${formatWalkDistanceEn(back)} from the starting point (about ${walkMinutes(back)} minutes on foot), in case you need to get back.`,
  });

  faq.push({
    q: 'Is there time to go inside the monuments and museums?',
    a: 'Not within the 2 hours: the time is worked out for seeing each stop from the outside. If you want to go inside one, allow extra time for it or build a route with fewer stops.',
  });

  const legs = walkLegs(items).filter(Boolean);
  if (legs.length >= 2) {
    const longest = legs.reduce((a, b) => (b.meters > a.meters ? b : a));
    const shortest = legs.reduce((a, b) => (b.meters < a.meters ? b : a));
    faq.push({
      q: 'Which is the longest stretch?',
      a: `The one from ${longest.from} to ${longest.to}: about ${formatWalkDistanceEn(longest.meters)}, about ${longest.minutes} minutes on foot. The shortest, from ${shortest.from} to ${shortest.to}, is about ${formatWalkDistanceEn(shortest.meters)}.`,
    });
  }
  return faq;
}

function activityLinkEn(city, ids = AFFILIATE_IDS) {
  if (ids.civitatis) {
    return {
      provider: 'Civitatis',
      url: `https://www.civitatis.com/en/${city.enSlug}/?aid=${encodeURIComponent(ids.civitatis)}`,
    };
  }
  if (ids.gyg) {
    return {
      provider: 'GetYourGuide',
      url: `https://www.getyourguide.com/s/?q=${encodeURIComponent(city.name)}&partner_id=${encodeURIComponent(ids.gyg)}`,
    };
  }
  return null;
}

function activitiesSectionEn(city, placement, ids = AFFILIATE_IDS) {
  const aff = activityLinkEn(city, ids);
  if (!aff) return '';
  return `
      <h2>Book activities in ${escapeHtml(city.name)}</h2>
      <p>
        Prefer a guided visit? Book
        <a href="${escapeHtml(aff.url)}" rel="sponsored noopener" target="_blank"
          data-umami-event="activities_clicked" data-umami-event-provider="${escapeHtml(aff.provider)}"
          data-umami-event-placement="${escapeHtml(placement)}" data-umami-event-city="${escapeHtml(city.name)}">tours, tickets and guided visits
        in ${escapeHtml(city.name)}</a> with ${escapeHtml(aff.provider)} (affiliate link).
      </p>
`;
}

// extra: { leg, media, alt } as in seoPages.buildItemHtml; media is the stop's
// ENGLISH Wikipedia article.
function buildItemHtmlEn(item, extra = {}) {
  const wiki = extra.media ? englishArticleUrl(extra.media.title) : null;
  const image = extra.media && extra.media.image;
  const photo = image && image.src && wiki
    ? `<a class="seo-stop-photo" href="${escapeHtml(wiki)}" rel="noopener" target="_blank"><img src="${escapeHtml(image.src)}" alt="${escapeHtml(extra.alt || item.name)}" loading="lazy" decoding="async" width="${Number(image.width) || 320}" height="${Number(image.height) || 240}" /></a>`
    : '';
  const meta = [];
  if (extra.leg) {
    meta.push(`About ${formatWalkDistanceEn(extra.leg.meters)} from the previous stop, about ${extra.leg.minutes} min on foot.`);
  }
  if (wiki) {
    meta.push(`<a href="${escapeHtml(wiki)}" rel="noopener" target="_blank">${photo ? 'Photo and more' : 'More'} on Wikipedia</a>`);
  }
  const metaHtml = meta.length ? ` <span class="seo-stop-meta">${meta.join(' ')}</span>` : '';
  const cls = photo ? ' class="seo-stop"' : '';
  return `        <li${cls}>${photo}<strong>${escapeHtml(item.name)}:</strong> ${escapeHtml(item.description)}${metaHtml}</li>`;
}

// Cities that have a published English walk, from the published list.
function publishedWalkSlugs(publishedList) {
  return new Set(publishedList.filter((p) => p.page_type === EN_WALK_TYPE).map((p) => p.city_slug));
}

// Up to six other cities' walks, rotating from the current city as the Spanish
// pages do, so the links spread instead of all pointing at the same few.
function siblingWalksEn(city, publishedList) {
  const others = [...publishedWalkSlugs(publishedList)]
    .filter((slug) => slug !== city.slug && CITY_EN_BY_SLUG[slug])
    .sort((a, b) => a.localeCompare(b));
  const start = others.findIndex((slug) => slug.localeCompare(city.slug) > 0);
  const rotated = start === -1 ? others : [...others.slice(start), ...others.slice(0, start)];
  return rotated.slice(0, 6).map((slug) => {
    const c = CITY_EN_BY_SLUG[slug];
    return { href: walkPathEn(c), label: walkLabel(c) };
  });
}

function buildWalkBlockEn(city, page, publishedList = [], media = {}) {
  const items = page.content;
  const legs = walkLegs(items);
  const itemsHtml = items
    .map((item, i) => buildItemHtmlEn(item, { leg: legs[i], media: media[item.name], alt: `${item.name}, ${city.name}` }))
    .join('\n');
  const faq = walkFaqEn(city, page);
  const faqSection = faq.length
    ? `
      <h2>Frequently asked questions about the route</h2>
${faq.map((f) => `      <h3>${escapeHtml(f.q)}</h3>\n      <p>${escapeHtml(f.a)}</p>`).join('\n')}
`
    : '';
  const distanceLine = page.total_distance_m
    ? `\n      <p>Estimated distance: ${formatKmEn(page.total_distance_m)} on foot, about 2 hours including stops.</p>`
    : '';
  const siblings = siblingWalksEn(city, publishedList);
  const siblingSection = siblings.length
    ? `
      <h2>2-hour walks in other cities</h2>
      <ul>
${siblings.map((l) => `        <li><a href="${l.href}">${escapeHtml(l.label)}</a></li>`).join('\n')}
      </ul>`
    : '';

  return `<div id="seo-prerender">
      <h1>${escapeHtml(walkH1(city))}</h1>
      <p>${escapeHtml(page.intro)}</p>

      <h2>The ${items.length} stops on the route</h2>
      <ol>
${itemsHtml}
      </ol>${distanceLine}
${faqSection}${activitiesSectionEn(city, 'paseo-2h')}
      <h2>Build your own route in ${escapeHtml(city.name)}</h2>
      <p>
        This page is a fixed selection. If you want an itinerary of your own, with a different
        starting point or a different distance, RandomTrip builds one in seconds from real
        places. Free, no sign-up.
        <a href="/en/">Build my route in ${escapeHtml(city.name)}</a>.
      </p>

      <h2>More about ${escapeHtml(city.name)}</h2>
      <ul>
        <li><a href="${cityPathEn(city)}">${escapeHtml(cityTitle(city))}</a></li>
      </ul>${siblingSection}

      <p><noscript>You need to enable JavaScript to use the interactive app.</noscript></p>
    </div>`;
}

function applyHead(html, { title, desc, url }) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[\s\S]*?"\s*\/>/, `<meta name="description" content="${escapeHtml(desc)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${url}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escapeHtml(desc)}" />`)
    .replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${escapeHtml(title)}" />`)
    .replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${escapeHtml(desc)}" />`);
}

const ldScript = (obj) =>
  `<script type="application/ld+json">\n${JSON.stringify(obj).replace(/</g, '\\u003c')}\n  </script>`;

// What the client needs to know about the page's city. `slug` is the Spanish
// one (the client looks the photo up by it); name and country are English.
function cityPayload(city) {
  return { slug: city.slug, name: city.name, lat: city.lat, lng: city.lng, country: city.country };
}

// indexHtmlEn is the built English template (client/dist/en/index.html).
function buildWalkHtmlEn(indexHtmlEn, city, page, publishedList = [], media = {}) {
  const url = `${SITE_ORIGIN}${walkPathEn(city)}`;
  const top = page.content.slice(0, 3).map((i) => i.name).join(', ');
  const title = `${walkH1(city)}: a self-guided walk — RandomTrip`;
  const desc = `A walk of about 2 hours in ${city.name} with ${page.content.length} real stops: ${top} and more. In walking order, free and with no sign-up.`;

  let html = applyHead(indexHtmlEn, { title, desc, url });
  html = setAlternates(html, { es: `${SITE_ORIGIN}${walkPathEs(city)}`, en: url });

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/en/` },
      { '@type': 'ListItem', position: 2, name: cityTitle(city), item: `${SITE_ORIGIN}${cityPathEn(city)}` },
      { '@type': 'ListItem', position: 3, name: walkH1(city), item: url },
    ],
  };
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: walkH1(city),
    numberOfItems: page.content.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: page.content.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      description: item.description,
    })),
  };
  html = html.replace('</head>', `  ${ldScript(breadcrumb)}\n  ${ldScript(itemList)}\n</head>`);

  // The template's FAQPage is the homepage's; this page has its own.
  const faq = walkFaqEn(city, page);
  if (faq.length) {
    const own = ldScript({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
    let replaced = false;
    html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, (block) => {
      if (replaced || !/"@type"\s*:\s*"FAQPage"/.test(block) || block.includes('"ItemList"')) return block;
      replaced = true;
      return own;
    });
    if (!replaced) html = html.replace('</head>', `  ${own}\n</head>`);
  }

  // walkPayload() only answers for the Spanish page type; the stops are the same.
  const walk = walkPayload({ ...page, page_type: ES_WALK_TYPE });
  return injectSeoContent(html, buildWalkBlockEn(city, page, publishedList, media), cityPayload(city), walk);
}

function buildCityBlockEn(city, publishedList = []) {
  const items = city.highlights
    .map((h) => `        <li><strong>${escapeHtml(h.name)}:</strong> ${escapeHtml(h.blurb)}</li>`)
    .join('\n');
  const otherCities = CITIES_EN_LIST.filter((c) => c.slug !== city.slug)
    .map((c) => `        <li><a href="${cityPathEn(c)}">${escapeHtml(cityTitle(c))}</a></li>`)
    .join('\n');
  const walkSection = publishedWalkSlugs(publishedList).has(city.slug)
    ? `
      <h2>Ready-made routes in ${escapeHtml(city.name)}</h2>
      <ul>
        <li><a href="${walkPathEn(city)}">${escapeHtml(walkLabel(city))}</a></li>
      </ul>
`
    : '';

  return `<div id="seo-prerender">
      <h1>${escapeHtml(cityTitle(city))}</h1>
      <p>${escapeHtml(city.intro)}</p>

      <h2>Top sights in ${escapeHtml(city.name)}</h2>
      <ul>
${items}
      </ul>
${walkSection}
      <h2>Build your walking route in ${escapeHtml(city.name)}</h2>
      <p>
        RandomTrip puts together <strong>an itinerary of your own in ${escapeHtml(city.name)}</strong> in
        seconds: it shows you the real places around you, you pick the ones you like
        and it puts them in order so you can walk them without doubling back.
        Free, no sign-up. <a href="/en/">Build my route in ${escapeHtml(city.name)}</a>.
      </p>
${activitiesSectionEn(city, 'city_page')}
      <h2>Routes in other cities</h2>
      <ul>
${otherCities}
      </ul>

      <p><noscript>You need to enable JavaScript to use the interactive app.</noscript></p>
    </div>`;
}

function buildCityHtmlEn(indexHtmlEn, city, publishedList = []) {
  const url = `${SITE_ORIGIN}${cityPathEn(city)}`;
  const title = `${cityTitle(city)}: top sights and a walking route — RandomTrip`;
  const top = city.highlights.slice(0, 3).map((h) => h.name).join(', ');
  const desc = `${cityTitle(city)}: ${top} and more, with a walking route through real places that you can open on the map. Free, no sign-up.`;

  let html = applyHead(indexHtmlEn, { title, desc, url });
  html = setAlternates(html, { es: `${SITE_ORIGIN}${cityPathEs(city)}`, en: url });
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/en/` },
      { '@type': 'ListItem', position: 2, name: cityTitle(city), item: url },
    ],
  };
  html = html.replace('</head>', `  ${ldScript(breadcrumb)}\n</head>`);
  return injectSeoContent(html, buildCityBlockEn(city, publishedList), cityPayload(city));
}

module.exports = {
  EN_WALK_TYPE,
  EN_WALK_URL_SLUG,
  ES_WALK_TYPE,
  CITIES_EN_LIST,
  CITY_EN_BY_EN_SLUG,
  CITY_EN_BY_SLUG,
  cityEn,
  cityPathEn,
  walkPathEn,
  cityPathEs,
  walkPathEs,
  walkFaqEn,
  buildWalkBlockEn,
  buildWalkHtmlEn,
  buildCityBlockEn,
  buildCityHtmlEn,
  applyHead,
  activityLinkEn,
};
