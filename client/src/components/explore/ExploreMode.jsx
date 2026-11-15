import { useCallback, useEffect, useRef, useState } from 'react';
import { useTrip, formatDuration, getUserLocation, isLocationError } from '../../context/TripContext';
import { fetchRestaurants } from '../../services/api';
import { track } from '../../services/analytics';
import ExploreMap from './ExploreMap';
import ExploreSheet from './ExploreSheet';
import ExploreDeck from './ExploreDeck';
import DeckPlaceCard from './DeckPlaceCard';
import DeckRestaurantCard from './DeckRestaurantCard';
import RestaurantStrip from './RestaurantStrip';
import ActivityPromo from './ActivityPromo';
import WalkMode from './WalkMode';
import Icon from '../ui/Icon';
import { metersBetween } from '../../lib/walk';
import { formatKm } from '../../lib/format';
import { t } from '../../i18n/index.js';

// Explore mode assumes the user is on foot with spare time right now.
const EXPLORE_RADIUS_KM = 2;
const RESTAURANT_RADIUS_M = 1500;

// ?lat=&lng= lets you test explore mode without granting browser geolocation.
function urlLocationOverride() {
  const params = new URLSearchParams(window.location.search);
  const lat = parseFloat(params.get('lat'));
  const lng = parseFloat(params.get('lng'));
  if (Number.isFinite(lat) && Number.isFinite(lng)) return { lat, lng };
  return null;
}

// Was a fourth copy of haversine in this repo; lib/walk.js owns it now.
const haversineKm = (lat1, lng1, lat2, lng2) => metersBetween(lat1, lng1, lat2, lng2) / 1000;

function gmapsDirectionsUrl(origin, places) {
  if (!places.length) return null;
  const dest = places[places.length - 1];
  const waypoints = places.slice(0, -1).map((p) => `${p.lat},${p.lng}`).join('|');
  let url = `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}` +
    `&destination=${dest.lat},${dest.lng}&travelmode=walking`;
  if (waypoints) url += `&waypoints=${encodeURIComponent(waypoints)}`;
  return url;
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}

// onSearchCity: where to send someone we can't locate (the homepage's city
// planner). Without it the location errors only offer "Reintentar".
export default function ExploreMode({ onClose, onSearchCity = null, initialView = 'sitios', initialLocation = null, initialRadiusKm = null, sharedSlug = null, preloaded = false }) {
  const {
    currentTrip,
    candidates,
    stage,
    isGenerating,
    generationError,
    statusMessage,
    selectedKeys,
    weather,
    routeGeometry,
    routeDistance,
    routeDuration,
    poiKey,
    toggleCandidate,
    generateCandidates,
    buildRouteFromSelection,
    backToCandidates,
    shareTrip,
    loadSharedTrip,
    closeTrip,
    clearError,
  } = useTrip();

  const [restaurants, setRestaurants] = useState(null); // null = not fetched yet
  const [view, setView] = useState(initialView);        // 'sitios' | 'restaurantes'
  const [deckIndex, setDeckIndex] = useState(0);
  const [restIndex, setRestIndex] = useState(0);
  const [snap, setSnap] = useState('half');
  // Restaurantes is its own job: opened directly, it resolves a position here
  // and never runs the (slower, costlier) sightseeing pipeline.
  const [localOrigin, setLocalOrigin] = useState(null);
  const [restCity, setRestCity] = useState('');
  const [restError, setRestError] = useState(null);
  // Bumped to re-run the restaurants effect after a failure: `restaurants` stays
  // null on error, so without a changing dependency the effect never fires again
  // and "Reintentar" would do nothing.
  const [restRetry, setRestRetry] = useState(0);
  // A built-route stop reopened as a detail card (tap a number / map pin).
  const [cardStop, setCardStop] = useState(null);
  // Walk mode: the route in progress, on foot. Its own screen on top of this one.
  const [walking, setWalking] = useState(false);
  const launchedRef = useRef(false);

  const origin = currentTrip
    ? { lat: currentTrip.origin_lat, lng: currentTrip.origin_lng }
    : localOrigin;

  // A searched city (from the planner) wins; otherwise ?lat&lng for testing;
  // otherwise fall back to the browser's GPS.
  const startCandidates = useCallback((loc) => {
    generateCandidates({
      theme: 'mixed',
      transport: 'walking',
      radius: initialRadiusKm || EXPLORE_RADIUS_KM,
      ...(loc
        ? { locationMode: 'search', searchLocation: loc }
        : { locationMode: 'gps' }),
    });
  }, [generateCandidates, initialRadiusKm]);

  const launch = useCallback(() => {
    clearError();
    // Reopened from the "Rutas" tab: the route is already in trip state, so don't
    // generate anything (which would also cost a Google Places call).
    if (preloaded) return;
    // Opened from a share link: load that stored route instead of exploring.
    if (sharedSlug) {
      loadSharedTrip(sharedSlug);
      return;
    }
    const loc = initialLocation || urlLocationOverride();
    // Restaurantes opened directly: just resolve where the user is and let
    // the restaurants effect fetch. The sightseeing deck is only built if
    // they later switch to Sitios.
    if (initialView === 'restaurantes') {
      setRestError(null);
      if (loc) {
        setLocalOrigin(loc);
        return;
      }
      getUserLocation()
        .then(setLocalOrigin)
        .catch((e) => setRestError(e.message));
      return;
    }
    startCandidates(loc);
  }, [clearError, initialLocation, sharedSlug, loadSharedTrip, initialView, startCandidates, preloaded]);

  // Launch once on open.
  useEffect(() => {
    if (launchedRef.current) return;
    launchedRef.current = true;
    launch();
  }, [launch]);

  // Restaurants: fetch once we know where the user is. A failure is reported as
  // a failure — it used to set an empty list, which made the UI say there were
  // no well-rated restaurants nearby when the truth was that we never managed to
  // ask (the daily Google cap answers 429 and a Places outage 502, both landing
  // here). "No hay restaurantes" in the middle of Madrid is plainly false.
  // Reopening a saved route is meant to be free (it renders from the device with
  // no API calls), and restaurants are a paid Google lookup — so in that case
  // wait until the user actually opens the Restaurantes view. The strip in the
  // route sheet hides itself while the list is empty.
  useEffect(() => {
    if (!origin || restaurants !== null) return;
    if (preloaded && view !== 'restaurantes') return;
    fetchRestaurants(origin.lat, origin.lng, RESTAURANT_RADIUS_M)
      .then((data) => {
        setRestaurants(data.restaurants || []);
        if (data.city) setRestCity(data.city);
        track('restaurants_loaded', { city: data.city || '', count: (data.restaurants || []).length });
      })
      .catch((e) => {
        setRestError(e?.message || t('No hemos podido consultar los restaurantes ahora mismo. Vuelve a intentarlo en un momento.'));
      });
  }, [origin?.lat, origin?.lng, restaurants, preloaded, view, restRetry]); // eslint-disable-line react-hooks/exhaustive-deps

  // Retry just the restaurants lookup. When there's no origin yet the failure was
  // geolocation, and that needs the full launch path instead.
  const retryRestaurants = useCallback(() => {
    setRestError(null);
    setRestaurants(null);
    setRestRetry((n) => n + 1);
  }, []);

  // Lock background scroll while the overlay is open.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const handleClose = useCallback(() => {
    closeTrip();
    onClose();
  }, [closeTrip, onClose]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      // Innermost layer first: the walk, then a reopened stop card, then the deck.
      // Escaping straight out of a walk in progress would be a nasty surprise.
      if (walking) setWalking(false);
      else if (cardStop) setCardStop(null);
      else handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [handleClose, cardStop, walking]);

  // Removing a card nudges the deck to the next one — it feels like discarding.
  const handleTogglePlace = (place) => {
    const key = poiKey(place);
    const wasSelected = selectedKeys.has(key);
    toggleCandidate(key);
    if (wasSelected) setDeckIndex((i) => Math.min(i + 1, (candidates?.length || 1) - 1));
  };

  const handleBuildRoute = () => {
    buildRouteFromSelection();
  };

  // Switching to Sitios from a restaurantes-first session builds the deck
  // lazily — only then does the sightseeing pipeline (and its cost) run.
  const showSitios = () => {
    setView('sitios');
    if (!candidates && !isGenerating && !sharedSlug && !preloaded) {
      startCandidates(initialLocation || urlLocationOverride() || localOrigin);
    }
  };

  // ---- Boot states (sitios flow only — restaurantes renders its own) ----
  if (view === 'sitios' && !candidates) {
    return (
      <div className="xp-overlay" role="dialog" aria-modal="true" aria-label={t('Explora ahora')}>
        <button type="button" className="xp-top-btn xp-boot-close" onClick={handleClose} aria-label={t('Cerrar')}>
          <CloseIcon />
        </button>
        {generationError ? (
          <div className="xp-boot">
            <div className="xp-boot-icon"><Icon name={isLocationError(generationError) ? 'pinOff' : 'compass'} size={30} /></div>
            <h2>{t('No hemos podido explorar')}</h2>
            <p>{generationError}</p>
            {/* We can't locate them: searching a city is the way forward, and
                "Reintentar" alone was a dead end when the browser said no. */}
            {onSearchCity && isLocationError(generationError) ? (
              <div className="xp-boot-actions">
                <button type="button" className="xp-cta" onClick={onSearchCity}>{t('Buscar una ciudad')}</button>
                <button type="button" className="xp-ghost-btn" onClick={launch}>{t('Reintentar')}</button>
              </div>
            ) : (
              <div className="xp-boot-actions">
                <button type="button" className="xp-cta" onClick={launch}>{t('Reintentar')}</button>
                <button type="button" className="xp-ghost-btn" onClick={handleClose}>{t('Volver al inicio')}</button>
              </div>
            )}
          </div>
        ) : (
          <div className="xp-boot">
            <div className="xp-radar" aria-hidden="true">
              <span /><span /><span />
              <div className="xp-radar-dot" />
            </div>
            <h2>{t('Explorando a tu alrededor')}</h2>
            <p>{statusMessage || t('Buscando lugares cerca de ti…')}</p>
          </div>
        )}
      </div>
    );
  }

  // ---- Ready ----
  const isRoute = stage === 'route';
  const city = currentTrip?.city || restCity || '';
  const selectedCount = selectedKeys.size;
  const showSitiosRoute = view === 'sitios' && isRoute;

  // The route view (map + sheet) — only in 'sitios' after building.
  const routePlaces = currentTrip?.places || [];
  const dirUrl = origin ? gmapsDirectionsUrl(origin, routePlaces) : null;

  const routeHeader = (
    <>
      <div className="xp-head-row">
        <div className="xp-head-text">
          <span className="xp-head-title">{city ? t('Tu ruta por {city}', { city }) : t('Tu ruta')}</span>
          <span className="xp-head-sub">
            {routeDistance != null && formatKm(routeDistance)}
            {routeDuration != null && ` · ${t('{duration} a pie', { duration: formatDuration(routeDuration) })}`}
            {` · ${t('{n} paradas', { n: routePlaces.length })}`}
          </span>
        </div>
      </div>
      <div className="xp-head-actions">
        {/* The walk is the primary action now, and Google Maps stays right next to
            it rather than being replaced: Google is better at getting you down the
            street than we will ever be, and the walk screen hands each leg back to
            it. What it can't do is tell you what you're looking at. */}
        <button type="button" className="xp-cta" onClick={() => setWalking(true)}>
          {t('Empezar el paseo')}
        </button>
        {dirUrl && (
          <a
            className="xp-ghost-btn"
            href={dirUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('gmaps_opened', { city, stops: routePlaces.length })}
          >
            {t('Ver en Maps')}
          </a>
        )}
        <button type="button" className="xp-ghost-btn" onClick={backToCandidates}>{t('Cambiar sitios')}</button>
        <button type="button" className="xp-ghost-btn" onClick={shareTrip} aria-label={t('Compartir ruta')}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
            <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
          </svg>
        </button>
      </div>
    </>
  );

  // A walk in progress replaces this screen entirely rather than layering over
  // it: on the street the phone shows one thing, and the map behind would keep a
  // Leaflet instance repainting for nobody.
  if (walking && showSitiosRoute && routePlaces.length > 0) {
    return (
      <WalkMode
        places={routePlaces}
        city={city}
        origin={origin}
        routeDistance={routeDistance}
        onClose={() => setWalking(false)}
      />
    );
  }

  return (
    <div className="xp-overlay" role="dialog" aria-modal="true" aria-label={t('Explora ahora')}>
      {/* Top bar: close · segmented Sitios/Restaurantes · weather */}
      <div className={`xp-top${!showSitiosRoute ? ' xp-top-deck' : ''}`}>
        <button type="button" className="xp-top-btn" onClick={handleClose} aria-label={t('Cerrar exploración')}>
          <CloseIcon />
        </button>

        {!showSitiosRoute && (
          <div className="xp-seg" role="tablist" aria-label={t('Vista')}>
            <button
              type="button" role="tab" aria-selected={view === 'sitios'}
              className={`xp-seg-btn${view === 'sitios' ? ' is-on' : ''}`}
              onClick={showSitios}
            >
              {t('Sitios')}
            </button>
            <button
              type="button" role="tab" aria-selected={view === 'restaurantes'}
              className={`xp-seg-btn${view === 'restaurantes' ? ' is-on' : ''}`}
              onClick={() => setView('restaurantes')}
            >
              {t('Restaurantes')}
            </button>
          </div>
        )}

        <div className="xp-top-spacer" />
        {weather && (
          <div className="xp-top-pill" title={weather.desc}>
            <Icon name={weather.icon} size={18} /> {weather.temp}°
          </div>
        )}
      </div>

      {/* ---- SITIOS · route built ---- */}
      {showSitiosRoute && (
        <>
          <ExploreMap
            origin={origin}
            places={routePlaces}
            stage={stage}
            selectedKeys={selectedKeys}
            poiKey={poiKey}
            restaurants={restaurants || []}
            routeGeometry={routeGeometry}
            onSpotTap={setCardStop}
          />
          <ExploreSheet snap={snap} onSnapChange={setSnap} refreshing={isGenerating} handle={routeHeader}>
            <ol className="xp-stops">
              {routePlaces.map((p, i) => (
                <li
                  key={poiKey(p)}
                  className="xp-stop is-tappable"
                  role="button"
                  tabIndex={0}
                  onClick={() => setCardStop(p)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setCardStop(p); }
                  }}
                >
                  <span className={`xp-stop-num${p.type === 'restaurant' ? ' is-food' : ''}`}>
                    {p.type === 'restaurant' ? <Icon name="utensils" size={14} /> : i + 1}
                  </span>
                  <div className="xp-stop-info">
                    <span className="xp-stop-name">{p.name}</span>
                    {p.description && <span className="xp-stop-desc">{p.description}</span>}
                  </div>
                  <svg className="xp-stop-go" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </li>
              ))}
            </ol>
            <ActivityPromo city={city} />
            <RestaurantStrip restaurants={restaurants || []} title={t('Para reponer fuerzas')} />
          </ExploreSheet>

          {cardStop && (
            <div
              className="xp-cardmodal"
              role="dialog"
              aria-modal="true"
              aria-label={cardStop.name}
              onClick={() => setCardStop(null)}
            >
              <div className="xp-cardmodal-inner" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className="xp-top-btn xp-cardmodal-close"
                  onClick={() => setCardStop(null)}
                  aria-label={t('Cerrar')}
                >
                  <CloseIcon />
                </button>
                <DeckPlaceCard
                  place={cardStop}
                  city={city}
                  selected
                  readOnly
                  distanceKm={origin ? haversineKm(origin.lat, origin.lng, cardStop.lat, cardStop.lng) : 0}
                />
              </div>
            </div>
          )}
        </>
      )}

      {/* ---- SITIOS · curate the deck ---- */}
      {view === 'sitios' && !isRoute && (
        <ExploreDeck
          count={candidates.length}
          index={deckIndex}
          onIndexChange={setDeckIndex}
          header={
            <div className="xp-deck-header">
              {/* "Cerca de ti" is only true when the origin came from GPS. Opened
                  from a /ciudad/* page or the planner, the visitor is somewhere
                  else entirely and initialLocation says so. */}
              <span className="xp-deck-title">
                {initialLocation ? t('Qué ver en {city}', { city: city || t('la zona') }) : `${t('Cerca de ti')}${city ? ` · ${city}` : ''}`}
              </span>
              <span className="xp-deck-counter">{deckIndex + 1} / {candidates.length}</span>
            </div>
          }
          footer={
            <div className="xp-deck-footer">
              <p className="xp-deck-hint">{t('Repasa los sitios · quita los que no te encajen')}</p>
              <button
                type="button"
                className="xp-cta"
                disabled={selectedCount < 2 || isGenerating}
                onClick={handleBuildRoute}
              >
                {isGenerating
                  ? t('Calculando ruta…')
                  : selectedCount === 1
                    ? t('Crear ruta · {n} parada', { n: selectedCount })
                    : t('Crear ruta · {n} paradas', { n: selectedCount })}
              </button>
            </div>
          }
          renderCard={(i) => {
            const p = candidates[i];
            return (
              <DeckPlaceCard
                place={p}
                city={city}
                selected={selectedKeys.has(poiKey(p))}
                onToggle={() => handleTogglePlace(p)}
                distanceKm={origin ? haversineKm(origin.lat, origin.lng, p.lat, p.lng) : 0}
              />
            );
          }}
        />
      )}

      {/* ---- RESTAURANTES · deck ---- */}
      {view === 'restaurantes' && (
        restError ? (
          <div className="xp-deck-msg">
            <div className="xp-boot-icon"><Icon name={isLocationError(restError) ? 'pinOff' : 'utensils'} size={30} /></div>
            <p>{restError}</p>
            {/* Inside .xp-boot-actions for its width: bare, the button stretched
                across the whole screen on desktop. */}
            <div className="xp-boot-actions">
              {onSearchCity && isLocationError(restError) && (
                <button type="button" className="xp-cta" onClick={onSearchCity}>{t('Buscar una ciudad')}</button>
              )}
              <button
                type="button"
                className={onSearchCity && isLocationError(restError) ? 'xp-ghost-btn' : 'xp-cta'}
                onClick={origin ? retryRestaurants : launch}
              >
                {t('Reintentar')}
              </button>
            </div>
          </div>
        ) : restaurants === null ? (
          <div className="xp-deck-msg"><div className="xp-radar xp-radar-sm" aria-hidden="true"><span /><span /><div className="xp-radar-dot" /></div><p>{t('Buscando restaurantes cerca…')}</p></div>
        ) : restaurants.length === 0 ? (
          <div className="xp-deck-msg">
            <div className="xp-boot-icon"><Icon name="utensils" size={30} /></div>
            <p>{t('No hemos encontrado restaurantes valorados aquí cerca.')}</p>
          </div>
        ) : (
          <ExploreDeck
            count={restaurants.length}
            index={restIndex}
            onIndexChange={setRestIndex}
            header={
              <div className="xp-deck-header">
                <span className="xp-deck-title">{t('Para comer')}{city ? ` · ${city}` : ''}</span>
                <span className="xp-deck-counter">{restIndex + 1} / {restaurants.length}</span>
              </div>
            }
            footer={
              <div className="xp-deck-footer">
                <p className="xp-deck-hint">{t('Los mejor valorados a menos de 1,5 km · guarda con el corazón')}</p>
              </div>
            }
            renderCard={(i) => (
              <DeckRestaurantCard
                restaurant={restaurants[i]}
                featured={i === 0}
                city={city}
              />
            )}
          />
        )
      )}
    </div>
  );
}
