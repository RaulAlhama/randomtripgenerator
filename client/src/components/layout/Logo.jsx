import { t, homePath } from '../../i18n/index.js';

export default function Logo() {
  return (
    <a className="logo" href={homePath()} aria-label={t('RandomTrip - inicio')}>
      <span className="logo-mark" aria-hidden="true">
        <img src="/icons/logo-mark.png" alt="" width="44" height="44" decoding="async" />
      </span>
      <span className="logo-wordmark">
        <span className="logo-text">
          RandomTrip<span className="logo-text-accent">Generator</span>
        </span>
        <span className="logo-sub">{t('Rutas a pie')}</span>
      </span>
    </a>
  );
}
