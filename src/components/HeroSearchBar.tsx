import { Search, X } from 'lucide-react';
import type { FormEvent, RefObject } from 'react';
import { UI_COPY } from '../data/i18n';
import { QUICK_INTENTS } from '../data/meta';
import type { Lang } from '../types/catalog';

interface HeroSearchBarProps {
  lang: Lang;
  query: string;
  inputRef: RefObject<HTMLInputElement | null>;
  onQueryChange: (value: string) => void;
  onSearchSubmit: () => void;
}

export function HeroSearchBar({
  lang,
  query,
  inputRef,
  onQueryChange,
  onSearchSubmit,
}: HeroSearchBarProps) {
  const copy = UI_COPY[lang];
  const intents = QUICK_INTENTS[lang];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-centered">
          <h1 className="hero-title">{copy.heroTitle}</h1>
          <p className="hero-desc">{copy.heroDescription}</p>

          <form className="search-panel" onSubmit={handleSubmit} role="search">
            <div className="search-shell">
              <Search size={18} className="search-icon" aria-hidden="true" />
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
                  ⌘K
                </span>
              )}
              <button type="submit" className="search-submit-btn">
                {copy.searchButton}
              </button>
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
          </form>
        </div>
      </div>
    </section>
  );
}
