import { activityAffiliate } from '../../services/affiliates';
import { track } from '../../services/analytics';
import Icon from '../ui/Icon';
import { t } from '../../i18n/index.js';

// Affiliate promo for tours/tickets in the routed city, shown under the
// stops list. Renders nothing unless an affiliate provider is configured.
// rel="sponsored" keeps the SEO footprint honest; the fine print keeps the
// user's trust — this is useful content, not a hidden ad.
export default function ActivityPromo({ city }) {
  const aff = activityAffiliate(city);
  if (!aff) return null;

  return (
    <section className="xp-promo" aria-label={t('Actividades en {city}', { city })}>
      <a
        className="xp-promo-card"
        href={aff.url}
        target="_blank"
        rel="sponsored noopener noreferrer"
        onClick={() => track('activities_clicked', { city, provider: aff.provider, placement: 'route' })}
      >
        <Icon className="xp-promo-icon" name="ticket" size={22} />
        <span className="xp-promo-text">
          <span className="xp-promo-title">{t('Entradas y visitas guiadas en {city}', { city })}</span>
          <span className="xp-promo-sub">{t('Tours y tickets sin colas con {provider}', { provider: aff.provider })}</span>
        </span>
        <svg className="xp-promo-go" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </a>
      <p className="xp-promo-disclosure">{t('Colaboración: si reservas, RandomTrip recibe una pequeña comisión.')}</p>
    </section>
  );
}
