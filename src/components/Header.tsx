import { CircleHelp, Download, Moon, Sun } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import type { Lang } from '../types/catalog';
import { PixelSealMark } from './PixelSeal';

interface HeaderProps {
  lang: Lang;
  theme: 'light' | 'dark';
  canInstall: boolean;
  onToggleLang: (next: Lang) => void;
  onToggleTheme: () => void;
  onInstall: () => void;
  onOpenGuide: () => void;
}

export function Header({
  lang,
  theme,
  canInstall,
  onToggleLang,
  onToggleTheme,
  onInstall,
  onOpenGuide,
}: HeaderProps) {
  const copy = UI_COPY[lang];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-group" aria-label="G-Wayfinder — sealed by baran">
          <span className="brand-mascot-badge" aria-hidden="true">
            <PixelSealMark />
          </span>
          <span className="brand-title-row">
            <span className="brand-name">G-Wayfinder</span>
            <span className="unofficial-pill">{copy.unofficialBadge}</span>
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

          <button
            type="button"
            className="icon-btn"
            onClick={onOpenGuide}
            aria-label={copy.guideButton}
            title={copy.guideButton}
          >
            <CircleHelp size={17} />
          </button>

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
