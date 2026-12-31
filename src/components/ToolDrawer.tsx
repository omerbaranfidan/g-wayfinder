import { AlertTriangle, ArrowUpRight, Info, Pin, ShieldCheck, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { UI_COPY } from '../data/i18n';
import { CATEGORIES, PRICING_LABELS, ROLES, SUFFICIENCY_LABELS } from '../data/meta';
import type { Lang, ToolItem } from '../types/catalog';

interface ToolDrawerProps {
  lang: Lang;
  tool: ToolItem | null;
  allTools: ToolItem[];
  isPinned: boolean;
  onClose: () => void;
  onPinToggle: (toolId: string) => void;
  onSelectTool: (toolId: string) => void;
}

export function ToolDrawer({
  lang,
  tool,
  allTools,
  isPinned,
  onClose,
  onPinToggle,
  onSelectTool,
}: ToolDrawerProps) {
  const copy = UI_COPY[lang];
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!tool) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [tool, onClose]);

  if (!tool) return null;

  const category = CATEGORIES.find((c) => c.id === tool.category);
  const roleNames = tool.roles
    .map((id) => ROLES.find((r) => r.id === id)?.shortLabel[lang])
    .filter(Boolean);
  const pairedTools = tool.pairsWith
    .map((id) => allTools.find((t) => t.id === id))
    .filter((item): item is ToolItem => Boolean(item));

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-tool-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-header">
          <div>
            <h2 id="drawer-tool-title" className="drawer-title">
              {tool.name}
            </h2>
            <div className="drawer-meta">
              <span>{category?.label[lang]}</span>
              <span>·</span>
              <span>
                {copy.drawerVerifiedLabel}: {tool.lastVerified}
              </span>
              {tool.status === 'labs' && <span className="labs-tag">{copy.labsBadge}</span>}
            </div>
          </div>

          <button
            ref={closeRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label={copy.drawerClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          <p className="drawer-summary">{tool.summary[lang]}</p>

          <div className="drawer-block is-reality">
            <h3 className="drawer-block-title">
              <ShieldCheck size={14} color="var(--accent-sage)" aria-hidden="true" />
              <span>{copy.drawerPlanRealityTitle}</span>
            </h3>
            <p>{tool.freeReality[lang]}</p>
            <div className="drawer-card-row">
              <span>{PRICING_LABELS[tool.pricingTier][lang]}</span>
              <strong className={tool.cardRequired ? 'is-yes' : 'is-no'}>
                {copy.drawerCardStatusLabel}:{' '}
                {tool.cardRequired ? copy.drawerCardRequired : copy.drawerCardNotRequired}
              </strong>
            </div>
          </div>

          <div className="drawer-block is-limit">
            <h3 className="drawer-block-title">
              <AlertTriangle size={14} color="var(--accent-terracotta)" aria-hidden="true" />
              <span>{copy.drawerHonestLimitTitle}</span>
            </h3>
            <p style={{ marginBottom: 8 }}>
              <strong>{copy.drawerSufficiencyTitle}:</strong> {SUFFICIENCY_LABELS[tool.sufficiency][lang]}
            </p>
            <p>{tool.honestLimit[lang]}</p>
          </div>

          {tool.legacyNote && (
            <div className="drawer-block is-legacy">
              <h3 className="drawer-block-title">
                <Info size={14} color="var(--accent-ochre)" aria-hidden="true" />
                <span>{copy.drawerLegacyTitle}</span>
              </h3>
              <p>{tool.legacyNote[lang]}</p>
            </div>
          )}

          {tool.replaces.length > 0 && (
            <div>
              <h3 className="drawer-sub-title">{copy.drawerReplacesTitle}</h3>
              <div className="chip-wrap">
                {tool.replaces.map((rep) => (
                  <span key={rep} className="badge badge-freemium">
                    {rep}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="drawer-sub-title">{copy.drawerUseCasesTitle}</h3>
            <ul className="drawer-list">
              {tool.useCases[lang].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="drawer-sub-title">{copy.roleFilterLabel}</h3>
            <div className="chip-wrap">
              {roleNames.map((label) => (
                <span key={label} className="badge badge-neutral">
                  {label}
                </span>
              ))}
            </div>
          </div>

          {pairedTools.length > 0 && (
            <div>
              <h3 className="drawer-sub-title">{copy.drawerPairsWithTitle}</h3>
              <div className="chip-wrap">
                {pairedTools.map((pair) => (
                  <button
                    key={pair.id}
                    type="button"
                    className="pair-btn"
                    onClick={() => onSelectTool(pair.id)}
                  >
                    <span>{pair.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="drawer-footer">
          <button
            type="button"
            className={`btn-ghost ${isPinned ? 'is-pinned' : ''}`}
            onClick={() => onPinToggle(tool.id)}
          >
            <Pin size={15} />
            <span>{isPinned ? copy.drawerPinnedTool : copy.drawerPinTool}</span>
          </button>
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-open"
          >
            <span>{copy.drawerOpenOfficial}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
