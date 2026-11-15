// Two languages, chosen by the URL and fixed for the life of the page: the
// server serves /en/* from an English template whose <html lang="en"> is what
// this reads. There is no in-page switch, so nothing here is reactive and t()
// can be called at module level.
//
// Spanish is the source language and the key: t('Generar mi ruta') returns the
// string itself in Spanish and looks it up in the English dictionary otherwise.
// A string missing from the dictionary shows in Spanish rather than as a key,
// and test/i18n.test.js fails the build for every t('…') without an entry.
import en from './en/index.js';
import { SEO_CITIES } from '../constants/cities.js';

export const LANG =
  typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'es';
export const isEn = LANG === 'en';

// For toLocaleDateString / toLocaleTimeString.
export const LOCALE = isEn ? 'en-GB' : 'es-ES';

// t('Hola, {name}', { name }) — placeholders are {word}.
export function t(es, vars) {
  let out = isEn && Object.prototype.hasOwnProperty.call(en, es) ? en[es] : es;
  if (vars) {
    out = out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  }
  return out;
}

// ---- Paths. The Spanish site lives at the root, the English one under /en. ----

export function homePath(hash = '') {
  return (isEn ? '/en/' : '/') + hash;
}

const CITY_BY_SLUG = Object.fromEntries(SEO_CITIES.map((c) => [c.slug, c]));

// `slug` is always the Spanish one (the id the whole project uses).
export function cityPath(slug) {
  if (!isEn) return `/ciudad/${slug}`;
  return `/en/city/${CITY_BY_SLUG[slug]?.en?.slug || slug}`;
}

// which: 'privacidad' | 'terminos'
export function legalPath(which) {
  if (!isEn) return `/${which}`;
  return which === 'privacidad' ? '/en/privacy' : '/en/terms';
}

export function sharePath(slug) {
  return `${isEn ? '/en' : ''}/r/${slug}`;
}

// A city's display name and country in the page's language, from its Spanish slug.
export function cityName(slug, fallback = '') {
  const c = CITY_BY_SLUG[slug];
  if (!c) return fallback;
  return isEn ? c.en?.name || c.name : c.name;
}

export function cityCountry(slug) {
  const c = CITY_BY_SLUG[slug];
  if (!c) return '';
  return isEn ? c.en?.country || 'Spain' : c.country || 'España';
}

// The same page in the other language, for the header's language link. Known
// pages map one to one; anything else goes to the other home.
export function otherLanguageHref() {
  if (typeof window === 'undefined') return isEn ? '/' : '/en/';
  const p = window.location.pathname.replace(/\/+$/, '') || '/';
  if (isEn) {
    if (p === '/en') return '/';
    if (p === '/en/privacy') return '/privacidad';
    if (p === '/en/terms') return '/terminos';
    const m = /^\/en\/city\/([^/]+)(\/2-hour-walk)?$/.exec(p);
    if (m) {
      const c = SEO_CITIES.find((x) => (x.en?.slug || x.slug) === m[1]);
      if (c) return `/ciudad/${c.slug}${m[2] ? '/en-2-horas-a-pie' : ''}`;
    }
    const r = /^\/en(\/r\/[A-Za-z0-9_-]+)$/.exec(p);
    return r ? r[1] : '/';
  }
  if (p === '/') return '/en/';
  if (p === '/privacidad') return '/en/privacy';
  if (p === '/terminos') return '/en/terms';
  const m = /^\/ciudad\/([^/]+)(\/en-2-horas-a-pie)?$/.exec(p);
  if (m && CITY_BY_SLUG[m[1]]) {
    return `/en/city/${CITY_BY_SLUG[m[1]].en?.slug || m[1]}${m[2] ? '/2-hour-walk' : ''}`;
  }
  const r = /^(\/r\/[A-Za-z0-9_-]+)$/.exec(p);
  return r ? `/en${r[1]}` : '/en/';
}
