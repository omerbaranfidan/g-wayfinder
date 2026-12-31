import { ArrowUpRight, Pin } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { PRICING_SHORT_LABELS, SUFFICIENCY_SHORT_LABELS } from '../data/meta';
import type { Lang, PricingTier, ToolItem } from '../types/catalog';

function pricingBadgeClass(tier: PricingTier): string {
  switch (tier) {
    case 'free':
      return 'badge badge-free';
    case 'freemium':
      return 'badge badge-freemium';
    case 'ai_pro_recommended':
      return 'badge badge-ai-pro';
    case 'cloud_free':
      return 'badge badge-cloud';
  }
}

interface ToolCardProps {
  lang: Lang;
  tool: ToolItem;
  isPinned: boolean;
  matchedLegacy?: string;
  matchedReplacement?: string;
  onPinToggle: (toolId: string) => void;
  onInspect: (toolId: string) => void;
}

export function ToolCard({
  lang,
  tool,
  isPinned,
  matchedLegacy,
  matchedReplacement,
  onPinToggle,
  onInspect,
}: ToolCardProps) {
  const copy = UI_COPY[lang];

  return (
    <article className="tool-card">
      <div className="tool-card-top">
        <div className="tool-heading-group">
          <div className="tool-title-line">
            <h3 className="tool-name">{tool.name}</h3>
            {tool.status === 'labs' && <span className="labs-tag">{copy.labsBadge}</span>}
          </div>

          <div className="tool-badge-row">
            <span className={pricingBadgeClass(tool.pricingTier)}>
              {PRICING_SHORT_LABELS[tool.pricingTier][lang]}
            </span>
            <span className="badge badge-neutral">
              {SUFFICIENCY_SHORT_LABELS[tool.sufficiency][lang]}
            </span>
            <span className="badge badge-neutral">
              {tool.cardRequired ? copy.cardNeededBadge : copy.noCardBadge}
            </span>
            {matchedLegacy && (
              <span className="badge badge-match">
                {copy.legacyMatchPrefix} {matchedLegacy} → {tool.name}
              </span>
            )}
            {!matchedLegacy && matchedReplacement && (
              <span className="badge badge-match">
                {copy.replacesPrefix} {matchedReplacement}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          className={`pin-btn ${isPinned ? 'is-pinned' : ''}`}
          aria-pressed={isPinned}
          aria-label={`${tool.name} — ${isPinned ? copy.unpinAction : copy.pinAction}`}
          title={isPinned ? copy.unpinAction : copy.pinAction}
          onClick={() => onPinToggle(tool.id)}
        >
          <Pin size={15} />
        </button>
      </div>

      <p className="tool-summary">{tool.summary[lang]}</p>
      <p className="tool-reality-preview">{tool.freeReality[lang]}</p>

      <div className="tool-card-footer">
        <span className="tool-replaces-mini" title={tool.replaces.join(', ')}>
          {tool.replaces.length > 0 ? `${copy.replacesPrefix} ${tool.replaces[0]}` : ''}
        </span>
        <div className="tool-actions">
          <button type="button" className="btn-ghost" onClick={() => onInspect(tool.id)}>
            {copy.detailsAction}
          </button>
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-open"
          >
            <span>{copy.openAction}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
