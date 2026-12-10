import { useEffect, useMemo, useRef, useState } from 'react';
import CityPlanner from './CityPlanner';
import { t, isEn } from '../../i18n/index.js';

// Real travel photography is the hero. Photos: Unsplash CDN (credited in footer).
const photo = (id, w, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=72`;

// Showcase places for the landing teaser — one real landmark per inspiration
// city. Photo ids match client/src/constants/inspiration.js. Deliberately carries
// NO distance or rating: those depend on where you actually are, and inventing
// plausible-looking numbers here would make a decorative card indistinguishable
// from a real result. The card is labelled "Ejemplo" for the same reason.
const SHOWCASE = [
  // The photo is the Metrópolis building at the top of Gran Vía, not Plaza Mayor.
  { city: 'Madrid', name: 'Gran Vía', cat: t('Clásico'), photo: '1539037116277-4db20889f2d4' },
  { city: t('Sevilla'), name: 'La Giralda', cat: t('Monumento'), photo: '1534106659956-d02ca15d30fb' },
  { city: 'Granada', name: t('La Alhambra'), cat: t('Histórico'), photo: '1620677368158-32b1293fac36' },
  { city: 'Barcelona', name: 'Sagrada Família', cat: t('Monumento'), photo: '1583422409516-2895a77efded' },
  { city: 'Toledo', name: t('Catedral de Toledo'), cat: t('Histórico'), photo: '1670691377549-155175463898' },
  { city: 'Córdoba', name: t('Mezquita-Catedral'), cat: t('Histórico'), photo: '1632904080322-e71e16a5987f' },
  // The photo is the old town's rooftops and Santa Catalina's tower.
  { city: 'Valencia', name: t('Centro histórico'), cat: t('Clásico'), photo: '1529437971227-3344caa48ce2' },
  { city: 'Málaga', name: t('Centro histórico'), cat: t('Clásico'), photo: '1512753360435-329c4535a9a7' },
];

// A small stack of real places — previews the swipe deck the product is built on.
function HeroDeck() {
  // Pick a random trio once per mount: a different city greets each visit.
  const [front, mid, back] = useMemo(() => {
    const i = Math.floor(Math.random() * SHOWCASE.length);
    return [0, 1, 2].map((k) => SHOWCASE[(i + k) % SHOWCASE.length]);
  }, []);

  return (
    <div className="hero-deck" aria-hidden="true">
      <div
        className="hero-deck-card hero-deck-back"
        style={{ backgroundImage: `url(${photo(back.photo, 420, 540)})` }}
      />
      <div
        className="hero-deck-card hero-deck-mid"
        style={{ backgroundImage: `url(${photo(mid.photo, 440, 560)})` }}
      />
      <article className="hero-deck-card hero-deck-front">
        <div
          className="hero-deck-photo"
          style={{ backgroundImage: `url(${photo(front.photo, 600, 600)})` }}
        >
          <span className="hero-deck-chip">{front.cat}</span>
          <span className="hero-deck-dist">{t('Ejemplo')}</span>
        </div>
        <div className="hero-deck-info">
          <h3 className="hero-deck-name">{front.name}</h3>
          <div className="hero-deck-meta">
            <span>{t('{city} · a pie', { city: front.city })}</span>
          </div>
        </div>
      </article>
    </div>
  );
}

export default function Hero({ onExplore, plannerRequested = false, onPlannerRequestHandled }) {
  // The planner is the power tool, not the front door: keep it folded so the
  // landing presents a single action instead of a wall of controls. Unless
  // someone was sent here for it (see searchCity in App.jsx).
  const [plannerOpen, setPlannerOpen] = useState(() => window.location.hash === '#planificar');
  const toggleRef = useRef(null);
  // Bumped on each request, so a planner that's already open still scrolls up.
  const [revealTick, setRevealTick] = useState(0);

  useEffect(() => {
    if (!plannerRequested) return;
    setPlannerOpen(true);
    setRevealTick((t) => t + 1);
    onPlannerRequestHandled?.();
  }, [plannerRequested, onPlannerRequestHandled]);

  // Whenever it opens, bring it to the top of the screen with the cursor in the
  // search. It opens near the bottom of the first screen, so the suggestions
  // used to unfold below the fold, behind the bottom bar (and, on a phone,
  // behind the keyboard).
  useEffect(() => {
    if (!plannerOpen) return;
    if (window.location.hash === '#planificar') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    toggleRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    document.querySelector('#hero-planner input')?.focus({ preventScroll: true });
  }, [plannerOpen, revealTick]);

  return (
    <section className="hero">
      <div className="hero-layout">
        <div className="hero-intro">
          <span className="hero-eyebrow">{t('Cerca de ti · a pie')}</span>
          <h1>
            {t('Qué ver cerca de ti,')} <br /><em>{t('ahora mismo')}</em>
          </h1>
          {isEn ? (
            <p className="subtitle">
              It finds where you are and builds a <strong>walking route</strong> through the best
              places around you, or shows you where to eat well. Free, no sign-up.
            </p>
          ) : (
            <p className="subtitle">
              Detecta dónde estás y te monta una <strong>ruta a pie</strong> por los mejores
              sitios de alrededor, o te enseña dónde comer bien. Gratis y sin registro.
            </p>
          )}
        </div>

        {/* Las acciones van ANTES del ejemplo en el DOM. En móvil el mazo se
            comía la primera pantalla y los botones caían por debajo del pliegue:
            la acción principal del producto no se veía al cargar. El mazo es
            decorativo (lleva aria-hidden y la etiqueta "Ejemplo"), así que no
            debe ir por delante de la acción ni en orden visual ni en tabulación.
            En escritorio el orden no cambia: esa rejilla usa grid-template-areas
            y coloca cada bloque por nombre, no por posición en el DOM. */}
        <div className="hero-actions">
          {/* Two jobs, equal billing: build a route OR find a place to eat. */}
          <div className="hero-cta-row">
            {/* Los dos trabajos son el MISMO control con distinto contenido: el
                relleno pino en uno y el borde de 2px en el otro contradecían
                "mismo peso". El antetítulo dice de qué trabajo se trata. */}
            <button type="button" className="hero-cta" onClick={() => onExplore('sitios')}>
              <span className="hero-cta-kicker">{t('Ruta a pie')}</span>
              <span className="hero-cta-label">{t('Generar mi ruta')}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>

            <button type="button" className="hero-cta hero-cta-alt" onClick={() => onExplore('restaurantes')}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                <path d="M7 2v20" />
                <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7" />
              </svg>
              <span className="hero-cta-kicker">{t('Dónde comer')}</span>
              <span className="hero-cta-label">{t('Restaurantes cerca')}</span>
            </button>
          </div>

          {/* Not a lesser version of the buttons above — a different mode. Both
              CTAs assume you're standing where you want to walk; someone
              planning from the sofa can't use either, so this needs to be
              findable rather than tucked away as a footnote. */}
          <button
            ref={toggleRef}
            type="button"
            className="planner-toggle"
            aria-expanded={plannerOpen}
            aria-controls="hero-planner"
            onClick={() => setPlannerOpen((o) => !o)}
          >
            {/* El pin se dibuja en su propio viewBox recortado a la tinta (18x22,
                el alto real del alfiler con su trazo) en lugar de en el 24x24 de
                la librería, donde sobra 1u arriba y 1.1u abajo. Con el recuadro
                pegado al dibujo, centrarlo verticalmente centra lo que se ve. */}
            <svg width="9.3" height="10.7" viewBox="2.1 0.1 19.8 22.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 10c0 6-9 12-9 12s-9-6-9-12a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            <span className="pt-label">{t('Planificar otra ciudad')}</span>
            <svg className={`planner-toggle-chevron${plannerOpen ? ' is-open' : ''}`} width="10.7" height="10.7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {plannerOpen && (
            <div className="search-form" id="hero-planner">
              <CityPlanner
                onPlan={(location, radiusKm) => onExplore('sitios', { location, radiusKm })}
              />
            </div>
          )}
        </div>

        <div className="hero-preview">
          <HeroDeck />
        </div>
      </div>
    </section>
  );
}
