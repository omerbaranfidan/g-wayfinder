import { Search, X } from 'lucide-react';
import type { RefObject } from 'react';
import { UI_COPY } from '../data/i18n';
import { LAST_VERIFIED_DATE, QUICK_INTENTS } from '../data/meta';
import type { Lang } from '../types/catalog';

interface HeroSearchBarProps {
  lang: Lang;
  query: string;
  totalTools: number;
  freeNoCardCount: number;
  workflowsCount: number;
  inputRef: RefObject<HTMLInputElement | null>;
  onQueryChange: (value: string) => void;
}

export function HeroSearchBar({
  lang,
  query,
  totalTools,
  freeNoCardCount,
  workflowsCount,
  inputRef,
  onQueryChange,
}: HeroSearchBarProps) {
  const copy = UI_COPY[lang];
  const intents = QUICK_INTENTS[lang];

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-layout">
          <div>
            <p className="hero-eyebrow">{copy.heroEyebrow}</p>
            <h1 className="hero-title">{copy.heroTitle}</h1>
            <p className="hero-desc">{copy.heroDescription}</p>
          </div>

          <div className="hero-stats" aria-label="Catalog overview">
            <div className="stat-tile">
              <div className="stat-value tabular-nums">{totalTools}</div>
              <div className="stat-label">{copy.statsToolsLabel}</div>
            </div>
            <div className="stat-tile">
              <div className="stat-value tabular-nums">{freeNoCardCount}</div>
              <div className="stat-label">{copy.statsFreeNoCardLabel}</div>
            </div>
            <div className="stat-tile">
              <div className="stat-value tabular-nums">{workflowsCount}</div>
              <div className="stat-label">{copy.statsWorkflowsLabel}</div>
            </div>
            <div className="stat-tile">
              <div className="stat-value is-mono tabular-nums">{LAST_VERIFIED_DATE}</div>
              <div className="stat-label">{copy.statsVerifiedLabel}</div>
            </div>
          </div>
        </div>

        <div className="search-panel">
          <div className="search-shell">
            <Search size={19} className="search-icon" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              className="search-input"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
            />
            {query ? (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => onQueryChange('')}
                aria-label={copy.searchClear}
              >
                <X size={16} />
              </button>
            ) : (
              <span className="search-hint" aria-hidden="true">
                {copy.searchShortcutHint}
              </span>
            )}
          </div>

          <div className="quick-intents">
            <span className="quick-label">{copy.quickIntentsLabel}</span>
            {intents.map((intent) => (
              <button
                key={intent}
                type="button"
                className="intent-chip"
                onClick={() => {
                  onQueryChange(intent);
                  inputRef.current?.focus();
                }}
              >
                {intent}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
