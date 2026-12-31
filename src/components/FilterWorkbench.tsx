import { UI_COPY } from '../data/i18n';
import { CATEGORIES, PRICING_SHORT_LABELS, ROLES } from '../data/meta';
import type { CategoryId, Lang, PricingTier, RoleId } from '../types/catalog';

const PRICING_ORDER: PricingTier[] = ['free', 'freemium', 'ai_pro_recommended', 'cloud_free'];

interface FilterWorkbenchProps {
  lang: Lang;
  selectedRole: RoleId | 'all';
  selectedCategory: CategoryId | 'all';
  selectedPricing: PricingTier | 'all';
  noCardOnly: boolean;
  roleCounts: Record<RoleId | 'all', number>;
  categoryCounts: Record<CategoryId | 'all', number>;
  onSelectRole: (role: RoleId | 'all') => void;
  onSelectCategory: (cat: CategoryId | 'all') => void;
  onSelectPricing: (pricing: PricingTier | 'all') => void;
  onToggleNoCard: () => void;
}

export function RoleTabs({
  lang,
  selectedRole,
  roleCounts,
  onSelectRole,
}: Pick<FilterWorkbenchProps, 'lang' | 'selectedRole' | 'roleCounts' | 'onSelectRole'>) {
  const copy = UI_COPY[lang];

  return (
    <div className="role-strip" role="tablist" aria-label={copy.roleFilterLabel}>
      <button
        type="button"
        role="tab"
        aria-selected={selectedRole === 'all'}
        className={`role-tab ${selectedRole === 'all' ? 'is-active' : ''}`}
        onClick={() => onSelectRole('all')}
      >
        <span>{copy.allRoles}</span>
        <span className="role-count tabular-nums">{roleCounts.all}</span>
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
  categoryCounts,
  onSelectCategory,
  onSelectPricing,
  onToggleNoCard,
}: Omit<FilterWorkbenchProps, 'selectedRole' | 'roleCounts' | 'onSelectRole'>) {
  const copy = UI_COPY[lang];

  return (
    <aside className="category-rail" aria-label={copy.categoryFilterLabel}>
      <p className="rail-heading">{copy.categoryFilterLabel}</p>
      <button
        type="button"
        className={`cat-btn ${selectedCategory === 'all' ? 'is-active' : ''}`}
        onClick={() => onSelectCategory('all')}
      >
        <span>{copy.allCategories}</span>
        <span className="cat-count tabular-nums">{categoryCounts.all}</span>
      </button>
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          type="button"
          className={`cat-btn ${selectedCategory === cat.id ? 'is-active' : ''}`}
          onClick={() => onSelectCategory(cat.id)}
          title={cat.description[lang]}
        >
          <span>{cat.label[lang]}</span>
          <span className="cat-count tabular-nums">{categoryCounts[cat.id]}</span>
        </button>
      ))}

      <div className="rail-divider" aria-hidden="true" />

      <p className="rail-heading">{copy.pricingFilterLabel}</p>
      <div className="pricing-rail-list">
        <button
          type="button"
          className={`cat-btn ${selectedPricing === 'all' ? 'is-active' : ''}`}
          onClick={() => onSelectPricing('all')}
        >
          <span>{copy.allPricing}</span>
        </button>
        {PRICING_ORDER.map((tier) => (
          <button
            key={tier}
            type="button"
            className={`cat-btn ${selectedPricing === tier ? 'is-active' : ''}`}
            onClick={() => onSelectPricing(tier)}
          >
            <span>{PRICING_SHORT_LABELS[tier][lang]}</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className={`card-toggle ${noCardOnly ? 'is-active' : ''}`}
        aria-pressed={noCardOnly}
        onClick={onToggleNoCard}
      >
        <span>{copy.noCardOnly}</span>
        <span className="toggle-dot" aria-hidden="true" />
      </button>
    </aside>
  );
}
