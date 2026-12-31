import {
  Activity,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Bot,
  Camera,
  CheckCircle2,
  Clapperboard,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  FileCode2,
  FileSearch,
  Flame,
  Gauge,
  Globe,
  GraduationCap,
  Headphones,
  ImageDown,
  LayoutGrid,
  LineChart,
  Megaphone,
  Music,
  Palette,
  PenTool,
  Pin,
  Scale,
  Search,
  Sparkles,
  Terminal,
  TrendingUp,
  Type,
  Video,
  Workflow,
} from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { PRICING_SHORT_LABELS, SUFFICIENCY_SHORT_LABELS } from '../data/meta';
import type { CategoryId, Lang, PricingTier, ToolItem } from '../types/catalog';

const TOOL_ICON_MAP: Record<string, typeof BookOpen> = {
  notebooklm: BookOpen,
  'gemini-deep-research': Search,
  'google-scholar': GraduationCap,
  'google-pinpoint': FileSearch,
  'gemini-gems': Bot,
  'google-antigravity': Terminal,
  'google-ai-studio': Sparkles,
  firebase: Flame,
  'google-colab': Cpu,
  'google-apps-script': Workflow,
  'cloud-run': Cloud,
  'bigquery-sandbox': Database,
  'looker-studio': BarChart3,
  kaggle: Activity,
  appsheet: LayoutGrid,
  'google-flow': Clapperboard,
  'google-flow-music': Music,
  'google-vids': Video,
  'google-earth-studio': Globe,
  'google-stitch': PenTool,
  'gemini-canvas': Sparkles,
  'google-fonts': Type,
  'google-sites': Globe,
  'google-trends': TrendingUp,
  'search-console': Search,
  'google-analytics-4': BarChart3,
  'pagespeed-insights': Gauge,
  'google-illuminate': Headphones,
  'google-learn-about': Compass,
  'google-patents': Scale,
  'fact-check-explorer': CheckCircle2,
  'google-cloud-shell': Terminal,
  'gemini-cli': Code2,
  'mediapipe-studio': Camera,
  'google-dataset-search': Database,
  'teachable-machine': Cpu,
  'google-earth-engine': Globe,
  squoosh: ImageDown,
  'google-pomelli': Megaphone,
  'material-theme-builder': Palette,
  'google-ngram-viewer': LineChart,
  'rich-results-test': FileCode2,
};

const CATEGORY_FALLBACK_ICON: Record<CategoryId, typeof BookOpen> = {
  research: BookOpen,
  dev: Code2,
  data: Database,
  media: Clapperboard,
  design: PenTool,
  growth: TrendingUp,
};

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
  const Icon = TOOL_ICON_MAP[tool.id] ?? CATEGORY_FALLBACK_ICON[tool.category];

  return (
    <article className="tool-card">
      <div className="tool-card-top">
        <div className="tool-identity">
          <span className="tool-icon-box" aria-hidden="true">
            <Icon size={18} />
          </span>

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
              {tool.hiddenGem && (
                <span className="badge badge-gem">{copy.hiddenGemBadge}</span>
              )}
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

      <div className="tool-reality-box">
        <p className="tool-reality-text">
          <span className="reality-prefix">{copy.freeRealityPrefix}</span>
          <span>{tool.freeReality[lang]}</span>
        </p>
      </div>

      <div className="tool-card-footer">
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
    </article>
  );
}
