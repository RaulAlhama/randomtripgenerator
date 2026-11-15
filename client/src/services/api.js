import { isEn, t } from '../i18n/index.js';

// Every call tells the server which language the page is in, so descriptions,
// place names from the geocoder and error messages come back in it. Spanish is
// the server's default and sends nothing, which keeps existing cached URLs.
function withLang(params) {
  if (isEn) params.set('lang', 'en');
  return params;
}
const LANG_QS = isEn ? '?lang=en' : '';

export async function generateTrip(lat, lng, theme, transport, radiusMeters, count, city, country, fast, signal) {
  const params = withLang(new URLSearchParams({
    lat: String(lat),
    lng: String(lng),
    theme,
    transport,
    radius: String(radiusMeters),
  }));
  if (count) params.set('count', String(count));
  if (city) params.set('city', city);
  if (country) params.set('country', country);
  if (fast) params.set('fast', '1');
  const response = await fetch(`/api/generate-trip?${params}`, signal ? { signal } : undefined);
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || t('Error al generar la ruta'));
  }
  return response.json();
}

// Backfill descriptions for a fast (description-less) candidate response.
export async function fetchPlaceDescriptions(places, city, country, theme) {
  const response = await fetch(`/api/descriptions${LANG_QS}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ places, city, country, theme }),
  });
  if (!response.ok) throw new Error(t('No se pudieron obtener las descripciones'));
  return response.json();
}

export async function getRoute(start, waypoints, mode) {
  const params = withLang(new URLSearchParams({
    start,
    waypoints,
    mode,
  }));
  const response = await fetch(`/api/route?${params}`);
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || t('Error al calcular la ruta'));
  }
  return response.json();
}

export async function searchCity(query, sessionToken) {
  const params = withLang(new URLSearchParams({ q: query }));
  if (sessionToken) params.set('session', sessionToken);
  const response = await fetch(`/api/search-city?${params}`);
  return response.json();
}

// Google Autocomplete suggestions come without coordinates; resolve the
// selected one. Same sessionToken as the searches so Google bills one session.
export async function resolveCity(placeId, sessionToken) {
  const params = withLang(new URLSearchParams({ placeId }));
  if (sessionToken) params.set('session', sessionToken);
  const response = await fetch(`/api/resolve-city?${params}`);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || t('No se pudo localizar la ciudad'));
  }
  return response.json();
}

export async function fetchRestaurants(lat, lng, radiusMeters) {
  const params = withLang(new URLSearchParams({
    lat: String(lat),
    lng: String(lng),
    radius: String(radiusMeters),
  }));
  const response = await fetch(`/api/restaurants?${params}`);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || t('No se pudieron obtener los restaurantes'));
  }
  return response.json();
}

// Create a public share link for a built route. Returns { slug }.
export async function createShareLink(payload) {
  const response = await fetch(`/api/share${LANG_QS}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || t('No se pudo crear el enlace'));
  }
  return response.json();
}

export async function fetchSharedTrip(slug) {
  const response = await fetch(`/api/share/${encodeURIComponent(slug)}${LANG_QS}`);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || t('Esta ruta ya no está disponible'));
  }
  return response.json();
}

export async function fetchWeather(lat, lng) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,apparent_temperature,uv_index&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&timezone=auto&forecast_days=1`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Weather fetch failed');
  }
  return response.json();
}
