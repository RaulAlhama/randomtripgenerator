import { useEffect, useRef, useState } from 'react';
import { typeIcons, typeLabels } from '../../constants/poi';
import SaveHeart from './SaveHeart';
import Icon from '../ui/Icon';
import { formatKm, formatDecimal } from '../../lib/format';
import { t } from '../../i18n/index.js';

async function resolvePlaceImage(name, city, type, lat, lng) {
  try {
    const params = new URLSearchParams({ name, city: city || '', type: type || '' });
    // With coordinates the server can reject same-named places across town.
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      params.set('lat', String(lat));
      params.set('lng', String(lng));
    }
    const res = await fetch(`/api/place-image?${params.toString()}`);
    if (!res.ok) return null;
    const data = await res.json();
    return data.url || null;
  } catch (_) {
    return null;
  }
}

// One full-screen place card in the swipe deck. Included by default; the
// action toggles it out of (or back into) the route.
// readOnly: render the card as a passive detail view (no add/remove action,
// no "out of route" badge) — used when reopening a stop from the built route.
export default function DeckPlaceCard({ place, city, selected, onToggle, distanceKm, readOnly = false }) {
  const icon = typeIcons[place.type] || typeIcons.default;
  const [imageUrl, setImageUrl] = useState(place.imageUrl || null);
  const [imgError, setImgError] = useState(false);

  // "Ver más": clamp long descriptions and only offer the toggle when the text
  // actually overflows the 3-line clamp.
  const descRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    setExpanded(false);
    const el = descRef.current;
    if (!el) { setOverflows(false); return; }
    // Measure in the clamped state (default), so scrollHeight > clientHeight
    // means there's hidden text worth a "Ver más".
    setOverflows(el.scrollHeight - el.clientHeight > 4);
  }, [place.description]);

  useEffect(() => {
    setImgError(false);
    setImageUrl(place.imageUrl || null);
    if (place.imageUrl) return;
    let cancelled = false;
    resolvePlaceImage(place.name, city, place.type, place.lat, place.lng).then((url) => {
      if (!cancelled && url) setImageUrl(url);
    });
    return () => { cancelled = true; };
  }, [place.name, place.imageUrl, place.type, city]);

  const showImage = imageUrl && !imgError;
  const distanceLabel = distanceKm < 1
    ? `${Math.round(distanceKm * 1000)} m`
    : formatKm(distanceKm * 1000);
  const hasRating = typeof place.rating === 'number' && place.rating > 0;

  return (
    <article className={`xp-dcard${selected ? ' is-on' : ' is-off'}`}>
      <div className="xp-dcard-photo">
        {showImage ? (
          <img src={imageUrl} alt="" onError={() => setImgError(true)} />
        ) : (
          <Icon className="xp-dcard-photo-icon" name={icon} size={56} strokeWidth={1.5} />
        )}
        <div className="xp-dcard-scrim" />
        <span className="xp-dcard-type">{typeLabels[place.type] || typeLabels.default}</span>
        <SaveHeart
          item={{
            kind: 'place',
            name: place.name,
            lat: place.lat,
            lng: place.lng,
            type: place.type,
            city,
            imageUrl: imageUrl || place.imageUrl || null,
            rating: place.rating ?? null,
            description: place.description || null,
          }}
        />
        {!selected && !readOnly && <span className="xp-dcard-removed">{t('Fuera de la ruta')}</span>}
      </div>

      <div className="xp-dcard-body">
        <h3 className="xp-dcard-name">{place.name}</h3>
        {/* The building's other identity, when OSM maps it twice: the town hall of
            Alhama de Murcia is the old Casa de la Familia Artero. The title says
            what you're looking at; this says what it was, which is the reason to
            stop and look at all. */}
        {place.alias && <p className="xp-dcard-alias">{place.alias}</p>}
        <div className="xp-dcard-meta">
          <span className="xp-dcard-distance">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
              <circle cx="12" cy="9" r="2.5" />
            </svg>
            {distanceLabel}
          </span>
          {hasRating && <span className="xp-dcard-rating">★ {formatDecimal(place.rating)}</span>}
        </div>
        {place.description && (
          <div className="xp-dcard-desc-wrap">
            <p ref={descRef} className={`xp-dcard-desc${expanded ? ' is-expanded' : ''}`}>
              {place.description}
            </p>
            {(overflows || expanded) && (
              <button
                type="button"
                className="xp-dcard-more"
                onClick={() => setExpanded((e) => !e)}
                aria-expanded={expanded}
              >
                {expanded ? t('Ver menos') : t('Ver más')}
              </button>
            )}
          </div>
        )}

        {!readOnly && (
          <button
            type="button"
            className={`xp-dcard-action${selected ? '' : ' is-add'}`}
            onClick={onToggle}
            aria-pressed={selected}
          >
            {selected ? (
              <>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
                {t('Quitar de la ruta')}
              </>
            ) : (
              <>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
                {t('Volver a añadir')}
              </>
            )}
          </button>
        )}
      </div>
    </article>
  );
}
