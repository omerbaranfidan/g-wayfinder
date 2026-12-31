import { RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CategorySidebar, RoleTabs } from './components/FilterWorkbench';
import { Header } from './components/Header';
import { HeroSearchBar } from './components/HeroSearchBar';
import { OnboardingTour } from './components/OnboardingTour';
import { PinnedShelf } from './components/PinnedShelf';
import { SealedBadge, SealedFooter } from './components/SealedFooter';
import { ToolCard } from './components/ToolCard';
import { ToolDrawer } from './components/ToolDrawer';
import { WorkflowSection } from './components/WorkflowSection';
import { UI_COPY } from './data/i18n';
import { MAX_PINNED_TOOLS } from './data/meta';
import { TOOLS } from './data/tools';
import { WORKFLOWS } from './data/workflows';
import type { CategoryId, Lang, PricingTier, RoleId } from './types/catalog';
import { searchTools } from './utils/search';

const STORAGE_KEYS = {
  pins: 'gwf-pinned-tools-v1',
  lang: 'gwf-lang-v1',
  theme: 'gwf-theme-v1',
  tourDone: 'gwf-tour-done-v1',
};

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    if (saved === 'tr' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'tr';
}

function readInitialTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function readInitialPins(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.pins);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(TOOLS.map((t) => t.id));
    return parsed
      .filter((id): id is string => typeof id === 'string' && validIds.has(id))
      .slice(0, MAX_PINNED_TOOLS);
  } catch {
    return [];
  }
}

function readShouldShowTour(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEYS.tourDone) !== '1';
  } catch {
    return false;
  }
}

export function App() {
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [theme, setTheme] = useState<'light' | 'dark'>(readInitialTheme);
  const [query, setQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<RoleId | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedPricing, setSelectedPricing] = useState<PricingTier | 'all'>('all');
  const [noCardOnly, setNoCardOnly] = useState(false);
  const [hiddenGemsOnly, setHiddenGemsOnly] = useState(false);
  const [pinnedIds, setPinnedIds] = useState<string[]>(readInitialPins);
  const [activeToolId, setActiveToolId] = useState<string | null>(null);
  const [showTour, setShowTour] = useState<boolean>(readShouldShowTour);
  const [toast, setToast] = useState<string | null>(null);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const navigatorRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const copy = UI_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    setToast(null);
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#11131B' : '#FFFFFF');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.pins, JSON.stringify(pinnedIds));
    } catch {
      // ignore
    }
  }, [pinnedIds]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }
      const target = e.target as HTMLElement | null;
      const isEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;
      if (e.key === '/' && !isEditable && !activeToolId && !showTour) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeToolId, showTour]);

  useEffect(() => {
    const handleInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handleInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleInstallPrompt);
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800);
  };

  const handleCloseTour = () => {
    setShowTour(false);
    try {
      localStorage.setItem(STORAGE_KEYS.tourDone, '1');
    } catch {
      // ignore
    }
  };

  const handleTogglePin = (toolId: string) => {
    setPinnedIds((prev) => {
      if (prev.includes(toolId)) {
        return prev.filter((id) => id !== toolId);
      }
      if (prev.length >= MAX_PINNED_TOOLS) {
        showToast(copy.pinnedLimitToast);
        return prev;
      }
      return [...prev, toolId];
    });
  };

  const handlePinBatch = (toolIds: string[]) => {
    setPinnedIds((prev) => {
      const next = [...prev];
      let added = 0;
      for (const id of toolIds) {
        if (next.length >= MAX_PINNED_TOOLS) break;
        if (!next.includes(id)) {
          next.push(id);
          added += 1;
        }
      }
      showToast(copy.workflowPinnedToast(added));
      return next;
    });
  };

  const handleInstall = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const result = await installPrompt.userChoice;
    if (result.outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const handleSearchSubmit = () => {
    navigatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const searchedMatches = useMemo(() => searchTools(TOOLS, query, lang), [query, lang]);

  const roleCounts = useMemo(() => {
    const counts: Record<RoleId | 'all', number> = {
      all: searchedMatches.length,
      student: 0,
      dev: 0,
      data: 0,
      creator: 0,
      design: 0,
    };
    for (const { tool } of searchedMatches) {
      for (const role of tool.roles) {
        counts[role] += 1;
      }
    }
    return counts;
  }, [searchedMatches]);

  const roleFiltered = useMemo(
    () =>
      selectedRole === 'all'
        ? searchedMatches
        : searchedMatches.filter(({ tool }) => tool.roles.includes(selectedRole)),
    [searchedMatches, selectedRole],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId | 'all', number> = {
      all: roleFiltered.length,
      research: 0,
      dev: 0,
      data: 0,
      media: 0,
      design: 0,
      growth: 0,
    };
    for (const { tool } of roleFiltered) {
      counts[tool.category] += 1;
    }
    return counts;
  }, [roleFiltered]);

  const hiddenGemsCount = useMemo(
    () => roleFiltered.filter(({ tool }) => Boolean(tool.hiddenGem)).length,
    [roleFiltered],
  );

  const visibleMatches = useMemo(
    () =>
      roleFiltered.filter(({ tool }) => {
        if (selectedCategory !== 'all' && tool.category !== selectedCategory) return false;
        if (selectedPricing !== 'all' && tool.pricingTier !== selectedPricing) return false;
        if (noCardOnly && tool.cardRequired) return false;
        if (hiddenGemsOnly && !tool.hiddenGem) return false;
        return true;
      }),
    [roleFiltered, selectedCategory, selectedPricing, noCardOnly, hiddenGemsOnly],
  );

  const pinnedTools = useMemo(
    () =>
      pinnedIds
        .map((id) => TOOLS.find((t) => t.id === id))
        .filter((t): t is (typeof TOOLS)[number] => Boolean(t)),
    [pinnedIds],
  );

  const activeTool = useMemo(
    () => (activeToolId ? TOOLS.find((t) => t.id === activeToolId) ?? null : null),
    [activeToolId],
  );

  const hasFilters =
    query.trim().length > 0 ||
    selectedRole !== 'all' ||
    selectedCategory !== 'all' ||
    selectedPricing !== 'all' ||
    noCardOnly ||
    hiddenGemsOnly;

  const resetFilters = () => {
    setQuery('');
    setSelectedRole('all');
    setSelectedCategory('all');
    setSelectedPricing('all');
    setNoCardOnly(false);
    setHiddenGemsOnly(false);
  };

  return (
    <>
      <Header
        lang={lang}
        theme={theme}
        canInstall={Boolean(installPrompt)}
        onToggleLang={setLang}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onInstall={handleInstall}
        onOpenGuide={() => setShowTour(true)}
      />

      <main>
        <HeroSearchBar
          lang={lang}
          query={query}
          inputRef={searchInputRef}
          onQueryChange={setQuery}
          onSearchSubmit={handleSearchSubmit}
        />

        <PinnedShelf
          lang={lang}
          pinnedTools={pinnedTools}
          onUnpin={handleTogglePin}
          onApplyStarter={handlePinBatch}
        />

        <section id="navigator" ref={navigatorRef} className="workbench-section">
          <div className="container">
            <div className="explorer-top-row">
              <RoleTabs
                lang={lang}
                selectedRole={selectedRole}
                roleCounts={roleCounts}
                onSelectRole={setSelectedRole}
              />

              <div className="explorer-meta">
                <span className="results-count tabular-nums">
                  {copy.resultsCount(visibleMatches.length, TOOLS.length)}
                </span>
                {query.trim().length > 0 && (
                  <span className="relevance-note">{copy.activeSearchBadge}</span>
                )}
                {hasFilters && (
                  <button type="button" className="clear-filters-btn" onClick={resetFilters}>
                    <RotateCcw size={13} aria-hidden="true" />
                    <span>{copy.clearFilters}</span>
                  </button>
                )}
              </div>
            </div>

            <div className="workbench-grid">
              <CategorySidebar
                lang={lang}
                selectedCategory={selectedCategory}
                selectedPricing={selectedPricing}
                noCardOnly={noCardOnly}
                hiddenGemsOnly={hiddenGemsOnly}
                hiddenGemsCount={hiddenGemsCount}
                categoryCounts={categoryCounts}
                onSelectCategory={setSelectedCategory}
                onSelectPricing={setSelectedPricing}
                onToggleNoCard={() => setNoCardOnly((prev) => !prev)}
                onToggleHiddenGems={() => setHiddenGemsOnly((prev) => !prev)}
              />

              <div>
                {visibleMatches.length > 0 ? (
                  <div className="tools-grid">
                    {visibleMatches.map(({ tool, matchedLegacy, matchedReplacement }) => (
                      <ToolCard
                        key={tool.id}
                        lang={lang}
                        tool={tool}
                        isPinned={pinnedIds.includes(tool.id)}
                        matchedLegacy={matchedLegacy}
                        matchedReplacement={matchedReplacement}
                        onPinToggle={handleTogglePin}
                        onInspect={setActiveToolId}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <h3 className="empty-title">{copy.emptyTitle}</h3>
                    <p className="empty-desc">{copy.emptyDescription}</p>
                    <button type="button" className="btn-ghost" onClick={resetFilters}>
                      <RotateCcw size={14} aria-hidden="true" />
                      <span>{copy.clearFilters}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <WorkflowSection
          lang={lang}
          workflows={WORKFLOWS}
          tools={TOOLS}
          onInspectTool={setActiveToolId}
          onPinWorkflow={handlePinBatch}
        />
      </main>

      <SealedFooter lang={lang} />
      <SealedBadge floating />

      <OnboardingTour lang={lang} open={showTour} onClose={handleCloseTour} />

      <ToolDrawer
        lang={lang}
        tool={activeTool}
        allTools={TOOLS}
        isPinned={activeTool ? pinnedIds.includes(activeTool.id) : false}
        onClose={() => setActiveToolId(null)}
        onPinToggle={handleTogglePin}
        onSelectTool={setActiveToolId}
      />

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
