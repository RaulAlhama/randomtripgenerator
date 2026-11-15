// The English edition of the server-rendered pages (seoPagesEn.js) and the
// hreflang links that tie the two editions together.
const test = require('node:test');
const assert = require('node:assert');
const { setAlternates } = require('../seoPages');
const {
  CITY_EN_BY_SLUG,
  CITY_EN_BY_EN_SLUG,
  CITIES_EN_LIST,
  EN_WALK_TYPE,
  buildWalkHtmlEn,
  buildCityHtmlEn,
  walkFaqEn,
} = require('../seoPagesEn');

// Shaped like the built English template: just what the builders touch.
const TEMPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
  <title>Home</title>
  <meta name="description" content="home" />
  <link rel="canonical" href="https://randomtripgenerator.com/en/" />
  <link rel="alternate" hreflang="es" href="https://randomtripgenerator.com/" />
  <link rel="alternate" hreflang="en" href="https://randomtripgenerator.com/en/" />
  <link rel="alternate" hreflang="x-default" href="https://randomtripgenerator.com/en/" />
  <meta property="og:url" content="x" />
  <meta property="og:title" content="x" />
  <meta property="og:description" content="x" />
  <meta name="twitter:title" content="x" />
  <meta name="twitter:description" content="x" />
  <script type="application/ld+json">
  {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"What is RandomTrip?"}]}
  </script>
</head>
<body>
  <div id="root"><div id="seo-prerender"><h1>Home</h1></div></div>
  <div id="seo-content"></div>
</body>
</html>`;

const seville = CITY_EN_BY_SLUG.sevilla;

const walkPage = {
  page_type: EN_WALK_TYPE,
  intro: 'A walk through the center of Seville past its best-known monuments, at an easy pace and with time to look around.',
  total_distance_m: 3200,
  content: [
    { name: 'Seville Cathedral', type: 'church', lat: 37.3858, lng: -5.9931, wikipedia: 'es:Catedral de Sevilla', description: 'The main church of the city, known for its bell tower.' },
    { name: 'Alcázar of Seville', type: 'palace', lat: 37.3831, lng: -5.9902, wikipedia: 'es:Real Alcázar de Sevilla', description: 'A fortified palace complex with gardens.' },
    { name: 'Plaza de España', type: 'plaza', lat: 37.3772, lng: -5.9869, wikipedia: 'es:Plaza de España (Sevilla)', description: 'A large semicircular square with tiled benches.' },
  ],
};

test('every city has an English page under its English slug', () => {
  assert.strictEqual(CITIES_EN_LIST.length, 40);
  assert.strictEqual(CITY_EN_BY_EN_SLUG.seville.slug, 'sevilla', 'the Spanish slug stays the id');
  assert.strictEqual(CITY_EN_BY_EN_SLUG.sevilla, undefined, 'the Spanish slug is not an English URL');
  assert.strictEqual(seville.name, 'Seville');
  assert.strictEqual(seville.country, 'Spain');
});

test('the English city page is in English and points at its Spanish counterpart', () => {
  const html = buildCityHtmlEn(TEMPLATE, seville, [{ city_slug: 'sevilla', page_type: EN_WALK_TYPE }]);
  assert.match(html, /<title>Things to do in Seville: top sights and a walking route — RandomTrip<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/randomtripgenerator\.com\/en\/city\/seville" \/>/);
  assert.match(html, /hreflang="es" href="https:\/\/randomtripgenerator\.com\/ciudad\/sevilla"/);
  assert.match(html, /hreflang="en" href="https:\/\/randomtripgenerator\.com\/en\/city\/seville"/);
  assert.strictEqual((html.match(/hreflang=/g) || []).length, 3, 'the home pair is replaced, not added to');
  assert.match(html, /<h1>Things to do in Seville<\/h1>/);
  assert.match(html, /href="\/en\/city\/seville\/2-hour-walk">Seville in 2 hours on foot</);
  assert.match(html, /href="\/en\/city\/lisbon">Things to do in Lisbon</);
  assert.ok(!html.includes('/ciudad/sevilla"><'), 'no links into the Spanish site from the body');
  // The client looks the city photo up by the Spanish slug.
  assert.match(html, /window\.__CITY__=\{"slug":"sevilla","name":"Seville"/);
  assert.ok(!/<div id="seo-prerender"><h1>Home/.test(html), 'the home block is gone');
});

test('a city without a translated walk does not link to one', () => {
  const html = buildCityHtmlEn(TEMPLATE, seville, []);
  assert.ok(!html.includes('2-hour-walk'));
});

test('the English walk page carries legs, its own FAQ and the route for the app', () => {
  const media = { 'Seville Cathedral': { title: 'Seville Cathedral', image: { src: 'https://upload.wikimedia.org/x.jpg', width: 320, height: 240 } } };
  const html = buildWalkHtmlEn(TEMPLATE, seville, walkPage, [], media);
  assert.match(html, /<h1>What to see in Seville in 2 hours on foot<\/h1>/);
  assert.match(html, /The 3 stops on the route/);
  assert.match(html, /About \d+ m from the previous stop, about \d+ min on foot\./);
  assert.match(html, /Estimated distance: 3\.2 km on foot/);
  assert.match(html, /href="https:\/\/en\.wikipedia\.org\/wiki\/Seville_Cathedral"/);
  assert.match(html, /Photo and more on Wikipedia/);
  assert.match(html, /hreflang="es" href="https:\/\/randomtripgenerator\.com\/ciudad\/sevilla\/en-2-horas-a-pie"/);
  // The template's FAQPage is replaced by this page's.
  assert.ok(!html.includes('What is RandomTrip?'));
  assert.match(html, /How long does this walk in Seville take\?/);
  assert.strictEqual((html.match(/"@type":"FAQPage"/g) || []).length, 1);
  // The stops reach the app so "Take this route now" can open them.
  assert.match(html, /"walk":\{"stops":\[\{"name":"Seville Cathedral"/);
});

test('the English FAQ states the same numbers as the route', () => {
  const faq = walkFaqEn(seville, walkPage);
  assert.strictEqual(faq.length, 4);
  assert.match(faq[0].a, /^It is 3\.2 km on foot, about 43 minutes of walking/);
  assert.match(faq[1].a, /The first stop is Seville Cathedral and the last is Plaza de España\./);
  assert.deepStrictEqual(walkFaqEn(seville, { ...walkPage, total_distance_m: null }), []);
});

test('setAlternates replaces the pair, or removes it when there is no counterpart', () => {
  const none = setAlternates(TEMPLATE, null);
  assert.ok(!none.includes('hreflang'));
  const both = setAlternates(TEMPLATE, { es: 'https://a/es', en: 'https://a/en' });
  assert.strictEqual((both.match(/hreflang=/g) || []).length, 3);
  assert.match(both, /hreflang="x-default" href="https:\/\/a\/en"/);
  assert.ok(both.indexOf('hreflang') < both.indexOf('</head>'));
});
