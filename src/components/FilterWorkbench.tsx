import {
  BookOpen,
  Clapperboard,
  Code2,
  Database,
  PenTool,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { CATEGORIES, PRICING_SHORT_LABELS, ROLES } from '../data/meta';
import type { CategoryId, Lang, PricingTier, RoleId } from '../types/catalog';

const PRICING_ORDER: PricingTier[] = ['free', 'freemium', 'ai_pro_recommended', 'cloud_free'];

const CATEGORY_ICONS: Record<CategoryId, typeof BookOpen> = {
  research: BookOpen,
  dev: Code2,
  data: Database,
  media: Clapperboard,
  design: PenTool,
  growth: TrendingUp,
};

interface FilterWorkbenchProps {
  lang: Lang;
  selectedRole: RoleId | 'all';
  selectedCategory: CategoryId | 'all';
  selectedPricing: PricingTier | 'all';
  noCardOnly: boolean;
  hiddenGemsOnly: boolean;
  hiddenGemsCount: number;
  roleCounts: Record<RoleId | 'all', number>;
  categoryCounts: Record<CategoryId | 'all', number>;
  onSelectRole: (role: RoleId | 'all') => void;
  onSelectCategory: (cat: CategoryId | 'all') => void;
  onSelectPricing: (pricing: PricingTier | 'all') => void;
  onToggleNoCard: () => void;
  onToggleHiddenGems: () => void;
}

export function RoleTabs({
  lang,
  selectedRole,
  roleCounts,
  onSelectRole,
}: Pick<FilterWorkbenchProps, 'lang' | 'selectedRole' | 'roleCounts' | 'onSelectRole'>) {
  const copy = UI_COPY[lang];

  return (
    <div className="role-pill-bar" role="tablist" aria-label={copy.roleFilterLabel}>
      <button
        type="button"
        role="tab"
        aria-selected={selectedRole === 'all'}
        className={`role-tab ${selectedRole === 'all' ? 'is-active' : ''}`}
        onClick={() => onSelectRole('all')}
      >
        <span>{copy.allRoles}</span>
      </button>
      {ROLES.map((role) => (
        <button
          key={role.id}
          type="button"
          role="tab"
          aria-selected={selectedRole === role.id}
          className={`role-tab ${selectedRole === role.id ? 'is-active' : ''}`}
          onClick={() => onSelectRole(role.id)}
          title={role.hint[lang]}
        >
          <span>{role.label[lang]}</span>
          <span className="role-count tabular-nums">{roleCounts[role.id]}</span>
        </button>
      ))}
    </div>
  );
}

export function CategorySidebar({
  lang,
  selectedCategory,
  selectedPricing,
  noCardOnly,
  hiddenGemsOnly,
  hiddenGemsCount,
  categoryCounts,
  onSelectCategory,
  onSelectPricing,
  onToggleNoCard,
  onToggleHiddenGems,
}: Omit<FilterWorkbenchProps, 'selectedRole' | 'roleCounts' | 'onSelectRole'>) {
  const copy = UI_COPY[lang];

  return (
    <aside className="sidebar-card" aria-label={copy.categoryFilterLabel}>
      <div className="sidebar-head">
        <p className="sidebar-title">{copy.categoryFilterLabel}</p>
        <button
          type="button"
          className="sidebar-all-btn"
          onClick={() => onSelectCategory('all')}
        >
          {copy.allCategoriesShort}
        </button>
      </div>

      <div className="category-list">
        {CATEGORIES.map((cat) => {
          const Icon = CATEGORY_ICONS[cat.id];
          return (
            <button
              key={cat.id}
              type="button"
              className={`cat-btn ${selectedCategory === cat.id ? 'is-active' : ''}`}
              onClick={() =>
                onSelectCategory(selectedCategory === cat.id ? 'all' : cat.id)
              }
              title={cat.description[lang]}
            >
              <span className="cat-btn-left">
                <Icon size={15} className="cat-btn-icon" aria-hidden="true" />
                <span>{cat.label[lang]}</span>
              </span>
              <span className="cat-count tabular-nums">{categoryCounts[cat.id]}</span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-divider" aria-hidden="true" />

      <p className="sidebar-title">{copy.pricingFilterLabel}</p>
      <div className="plan-pill-wrap">
        <button
          type="button"
          className={`plan-pill ${selectedPricing === 'all' ? 'is-active' : ''}`}
          onClick={() => onSelectPricing('all')}
        >
          {copy.allPricing}
        </button>
        {PRICING_ORDER.map((tier) => (
          <button
            key={tier}
            type="button"
            className={`plan-pill ${selectedPricing === tier ? 'is-active' : ''}`}
            onClick={() => onSelectPricing(selectedPricing === tier ? 'all' : tier)}
          >
            {PRICING_SHORT_LABELS[tier][lang]}
          </button>
        ))}
      </div>

      <div className="sidebar-divider" aria-hidden="true" />

      <div className="switch-stack">
        <button
          type="button"
          role="switch"
          aria-checked={noCardOnly}
          className={`switch-row ${noCardOnly ? 'is-on' : ''}`}
          onClick={onToggleNoCard}
        >
          <span className="switch-copy">
            <span className="switch-title">{copy.noCardTitle}</span>
            <span className="switch-sub">{copy.noCardSub}</span>
          </span>
          <span className="switch-track" aria-hidden="true">
            <span className="switch-thumb" />
          </span>
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={hiddenGemsOnly}
          className={`switch-row ${hiddenGemsOnly ? 'is-on' : ''}`}
          onClick={onToggleHiddenGems}
        >
          <span className="switch-copy">
            <span className="switch-title switch-title-gem">
              <Sparkles size={13} color="var(--primary-text)" aria-hidden="true" />
              <span>{copy.hiddenGemsTitle}</span>
              <span className="gem-count-pill tabular-nums">{hiddenGemsCount}</span>
            </span>
            <span className="switch-sub">{copy.hiddenGemsSub}</span>
          </span>
          <span className="switch-track" aria-hidden="true">
            <span className="switch-thumb" />
          </span>
        </button>
      </div>
    </aside>
  );
}
