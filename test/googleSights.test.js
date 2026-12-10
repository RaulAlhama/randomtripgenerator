// Google's nearby search as the source of a trip's places (googleResultsToPOIs).
//
// The results below are shaped on real answers from 2026-12-10: around Rome's
// Termini a quarter of the "tourist attractions" were tour sellers, a street
// address and a hop-on bus; around Sevilla's centre the list opened with the
// Giralda and the Alcázar, which Overpass's deck had left out for parish churches.
const test = require('node:test');
const assert = require('node:assert');
const { googleResultsToPOIs, selectPOIsForTheme } = require('../server');

let n = 0;
const result = (name, reviews, types = [], extra = {}) => ({
  name,
  place_id: `id${n++}`,
  user_ratings_total: reviews,
  rating: 4.5,
  types: [...types, 'tourist_attraction', 'point_of_interest', 'establishment'],
  business_status: 'OPERATIONAL',
  geometry: { location: { lat: 37.38 + n / 1000, lng: -5.99 } },
  ...extra,
});

test('tour sellers, closed places, addresses and unreviewed spots are dropped', () => {
  const pois = googleResultsToPOIs([
    result('Basilica of Saint Mary of the Angels and Martyrs', 9561, ['church', 'place_of_worship']),
    result('Greenline Tours', 1653, ['travel_agency']),
    result('Hop on hop off Rome', 1),
    result('Free Walking Tours Roma', 900),
    result('Via Marsala 7.', 0),
    result('Hospital Los Venerables', 2287, [], { business_status: 'CLOSED_TEMPORARILY' }),
    result('Hotel Inglaterra', 3000, ['lodging']),
    result('Σιντριβάνι Farola', 413),
    result('(Église Saint-Nizier) location Rue de brest', 300),
    result('Candlelight Concerts', 900),
    result('Árbol de navidad', 400),
    result('Alcantarilla Stranger Things junto a Plaza Jado', 700),
    result('Fountain of Moses', 578),
  ]);
  assert.deepStrictEqual(pois.map((p) => p.name), [
    'Basilica of Saint Mary of the Angels and Martyrs',
    'Fountain of Moses',
  ]);
});

test('one place listed twice, or a statue inside a church, becomes one stop', () => {
  const at = (lat, lng) => ({ geometry: { location: { lat, lng } } });
  const pois = googleResultsToPOIs([
    result('Basilica of San Pietro in Vincoli.', 900, ['church'], at(41.8937, 12.4931)),
    result('Basilica of San Pietro in Vincoli', 12000, ['church'], at(41.8938, 12.4932)),
    result('Moses (Michelangelo)', 3000, ['church'], at(41.89372, 12.49312)),
    result('Palacio del Quirinal | Roma', 5000, ['museum'], at(41.8996, 12.4871)),
  ]);
  assert.deepStrictEqual(pois.map((p) => p.name).sort(), [
    'Basilica of San Pietro in Vincoli',
    'Palacio del Quirinal',
  ]);
});

test('a sight Google sent without its review count stays, an address does not', () => {
  const pois = googleResultsToPOIs([
    result('Plaza Mayor', undefined),
    result('Via Marsala 7.', undefined),
    result('Noches flamencas la Quimera', 429),
  ]);
  assert.deepStrictEqual(pois.map((p) => p.name), ['Plaza Mayor']);
  assert.strictEqual(pois[0].userRatingsTotal, null);
  assert.ok(pois[0].reviewWeight > 0, 'it still ranks');
});

test('a museum that also sells things is still a museum', () => {
  const [p] = googleResultsToPOIs([result('Museo del Baile Flamenco', 5247, ['museum', 'store'])]);
  assert.strictEqual(p.type, 'museum');
});

test('types come from Google, or from the name where Google has none', () => {
  const byName = Object.fromEntries(googleResultsToPOIs([
    result('Iglesia Colegial del Divino Salvador', 13118, ['church', 'place_of_worship']),
    result('Archivo General de Indias', 8150, ['museum']),
    result('Jardines del Valle', 1244, ['park']),
    result('Plaza de España', 200000),
    result('Real Alcázar de Sevilla', 105461),
    result('Mercado de la Encarnación', 2713),
    result('La Giralda', 61732),
  ]).map((p) => [p.name, p.type]));
  assert.deepStrictEqual(byName, {
    'Iglesia Colegial del Divino Salvador': 'church',
    'Archivo General de Indias': 'museum',
    'Jardines del Valle': 'garden',
    'Plaza de España': 'plaza',
    'Real Alcázar de Sevilla': 'palace',
    'Mercado de la Encarnación': 'market',
    'La Giralda': 'monument',
  });
});

test('each place carries what the photo and details lookup needs, nothing of OSM', () => {
  const [p] = googleResultsToPOIs([result('La Giralda', 61732, [], { photos: [{ photo_reference: 'ref1' }] })]);
  assert.ok(p.googlePlaceId);
  assert.strictEqual(p.googlePhotoRef, 'ref1');
  assert.strictEqual(p.userRatingsTotal, 61732);
  assert.strictEqual(p.wikipedia, null);
  assert.ok(Number.isFinite(p.lat) && Number.isFinite(p.lng));
});

test('the famous sights outrank the obscure ones in the deck', () => {
  const pois = googleResultsToPOIs([
    result('Real Alcázar de Sevilla', 105461),
    result('La Giralda', 61732),
    result('Parroquia San Isidoro', 403, ['church']),
    result('Casa de la Provincia', 484),
    result('Convento de San Leandro', 564, ['church']),
    result('Iglesia de San Ildefonso', 323, ['church']),
  ]);
  // The random term is at most 2; log10 separates 100k reviews from 500 by 2.3.
  for (let i = 0; i < 20; i++) {
    const top2 = selectPOIsForTheme(pois, 'mixed', 2).map((p) => p.name).sort();
    assert.deepStrictEqual(top2, ['La Giralda', 'Real Alcázar de Sevilla']);
  }
});
