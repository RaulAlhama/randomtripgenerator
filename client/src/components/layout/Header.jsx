import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import ThemeToggle from '../ui/ThemeToggle';
import Logo from './Logo';
import { t, isEn, otherLanguageHref } from '../../i18n/index.js';

// The one way across to the other language: a plain link to the same page there.
const OTHER_LANG = isEn ? 'es' : 'en';
const OTHER_LANG_LABEL = isEn ? 'Español' : 'English';

export default function Header() {
  const { isDark, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close the mobile menu on outside click, Escape, or when the viewport grows
  // back to desktop width (where the inline bar takes over).
  useEffect(() => {
    if (!menuOpen) return;
    const onPointer = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    const onResize = () => { if (window.innerWidth > 640) setMenuOpen(false); };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const noSignupBadge = (
    <span className="auth-badge">
      <span className="auth-badge-dot" aria-hidden="true" />
      {t('Sin registro')}
    </span>
  );

  return (
    <header className="header">
      <Logo />

      <nav className="header-nav" aria-label={t('Secciones')}>
        <a href="#inspiracion">{t('Inspiración')}</a>
      </nav>

      {/* Desktop: inline language link + theme toggle + badge */}
      <div className="header-actions">
        <a className="lang-link" href={otherLanguageHref()} hrefLang={OTHER_LANG} lang={OTHER_LANG}>
          {OTHER_LANG_LABEL}
        </a>
        <ThemeToggle />
        {noSignupBadge}
      </div>

      {/* Mobile: single button that opens a config panel */}
      <div className="header-menu-wrap" ref={menuRef}>
        <button
          type="button"
          className="header-menu-btn"
          aria-label={t('Abrir menú')}
          aria-expanded={menuOpen}
          aria-haspopup="true"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>

        {menuOpen && (
          <div className="header-menu" role="menu">
            <a href="#inspiracion" role="menuitem" onClick={() => setMenuOpen(false)}>
              {t('Inspiración')}
            </a>
            <a href={otherLanguageHref()} hrefLang={OTHER_LANG} lang={OTHER_LANG} role="menuitem">
              {OTHER_LANG_LABEL}
            </a>
            <div className="header-menu-divider" />
            <button type="button" className="header-menu-item" role="menuitem" onClick={toggleTheme}>
              {isDark ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
              {isDark ? t('Modo claro') : t('Modo oscuro')}
            </button>
            <div className="header-menu-auth">{noSignupBadge}</div>
          </div>
        )}
      </div>
    </header>
  );
}
