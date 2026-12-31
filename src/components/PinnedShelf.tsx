import { ArrowUpRight, Pin, X } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { MAX_PINNED_TOOLS, STARTER_PACKS } from '../data/meta';
import type { Lang, ToolItem } from '../types/catalog';

interface PinnedShelfProps {
  lang: Lang;
  pinnedTools: ToolItem[];
  onUnpin: (toolId: string) => void;
  onApplyStarter: (toolIds: string[]) => void;
}

export function PinnedShelf({
  lang,
  pinnedTools,
  onUnpin,
  onApplyStarter,
}: PinnedShelfProps) {
  const copy = UI_COPY[lang];

  return (
    <section className="pinned-section" aria-label={copy.pinnedTitle}>
      <div className="container">
        <div className="pinned-bar">
          <div className="pinned-head">
            <div className="pinned-title-group">
              <Pin size={15} color="var(--accent-sage)" aria-hidden="true" />
              <h2 className="pinned-title">{copy.pinnedTitle}</h2>
              <span className="pinned-counter tabular-nums">
                {pinnedTools.length}/{MAX_PINNED_TOOLS}
              </span>
            </div>
            <span className="pinned-subtitle">{copy.pinnedSubtitle}</span>
          </div>

          {pinnedTools.length > 0 ? (
            <div className="pinned-list">
              {pinnedTools.map((tool) => (
                <div key={tool.id} className="pinned-chip">
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pinned-chip-open"
                  >
                    <span>{tool.name}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    className="pinned-chip-remove"
                    onClick={() => onUnpin(tool.id)}
                    aria-label={`${tool.name} — ${copy.unpinAction}`}
                    title={copy.unpinAction}
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="pinned-empty-row">
              <p className="pinned-empty-text">{copy.pinnedEmpty}</p>
              <div className="starter-packs">
                <span className="starter-label">{copy.pinnedStarterLabel}</span>
                {STARTER_PACKS.map((pack) => (
                  <button
                    key={pack.id}
                    type="button"
                    className="starter-btn"
                    onClick={() => onApplyStarter(pack.toolIds)}
                  >
                    {pack.label[lang]}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
