// Numbers as the page's reader writes them: "1,8 km" and "4,7" in Spanish,
// "1.8 km" and "4.7" in English. The city pages already used the comma, while
// the route view, the Rutas tab, the walk and the ratings printed "1.8 km" and
// "★ 4.7", so the same route read as "4,5 km" on its page and "1.9 km" one tap
// later.
import { isEn } from '../i18n/index.js';

export function formatDecimal(value, digits = 1) {
  const fixed = Number(value).toFixed(digits);
  return isEn ? fixed : fixed.replace('.', ',');
}

export function formatKm(meters) {
  return `${formatDecimal(meters / 1000)} km`;
}
