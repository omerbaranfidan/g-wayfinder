import { Download, Moon, Sun } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import type { Lang } from '../types/catalog';

interface HeaderProps {
  lang: Lang;
  theme: 'light' | 'dark';
  canInstall: boolean;
  onToggleLang: (next: Lang) => void;
  onToggleTheme: () => void;
  onInstall: () => void;
}

export function Header({
  lang,
  theme,
  canInstall,
  onToggleLang,
  onToggleTheme,
  onInstall,
}: HeaderProps) {
  const copy = UI_COPY[lang];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-group">
          <span className="brand-mark" aria-hidden="true">
            GWF
          </span>
          <span className="brand-text">
            <span className="brand-title-row">
              <span className="brand-name">G-Wayfinder</span>
              <span className="unofficial-pill">{copy.unofficialBadge}</span>
            </span>
            <span className="brand-sub">{copy.brandSubtitle}</span>
          </span>
        </a>

        <div className="header-actions">
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#navigator" className="nav-link">
              {copy.navTools}
            </a>
            <a href="#workflows" className="nav-link">
              {copy.navWorkflows}
            </a>
          </nav>

          {canInstall && (
            <button type="button" className="install-btn" onClick={onInstall}>
              <Download size={14} aria-hidden="true" />
              <span>{copy.installApp}</span>
            </button>
          )}

          <div className="lang-toggle" role="group" aria-label="Language switch">
            <button
              type="button"
              className={`lang-btn ${lang === 'tr' ? 'is-active' : ''}`}
              onClick={() => onToggleLang('tr')}
              aria-pressed={lang === 'tr'}
            >
              TR
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? copy.themeToDark : copy.themeToLight}
            title={theme === 'light' ? copy.themeToDark : copy.themeToLight}
          >
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </div>
      </div>
    </header>
  );
}
