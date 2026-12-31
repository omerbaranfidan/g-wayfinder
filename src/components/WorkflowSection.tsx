import { Pin } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import { ROLES } from '../data/meta';
import type { Lang, ToolItem, WorkflowRecipe } from '../types/catalog';

interface WorkflowSectionProps {
  lang: Lang;
  workflows: WorkflowRecipe[];
  tools: ToolItem[];
  onInspectTool: (toolId: string) => void;
  onPinWorkflow: (toolIds: string[]) => void;
}

export function WorkflowSection({
  lang,
  workflows,
  tools,
  onInspectTool,
  onPinWorkflow,
}: WorkflowSectionProps) {
  const copy = UI_COPY[lang];
  const toolMap = new Map(tools.map((t) => [t.id, t]));

  return (
    <section id="workflows" className="workflows-section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-eyebrow">{copy.workflowsEyebrow}</p>
            <h2 className="section-title">{copy.workflowsTitle}</h2>
            <p className="section-desc">{copy.workflowsDescription}</p>
          </div>
        </div>

        <div className="workflows-grid">
          {workflows.map((wf) => {
            const roleMeta = ROLES.find((r) => r.id === wf.role);
            return (
              <article key={wf.id} className="workflow-card">
                <div className="workflow-top">
                  <div>
                    <span className="workflow-role">{roleMeta?.label[lang]}</span>
                    <h3 className="workflow-title">{wf.title[lang]}</h3>
                  </div>
                  <button
                    type="button"
                    className="workflow-pin-btn"
                    onClick={() => onPinWorkflow(wf.steps.map((s) => s.toolId))}
                  >
                    <Pin size={13} aria-hidden="true" />
                    <span>{copy.workflowPinSet}</span>
                  </button>
                </div>

                <p className="workflow-goal">{wf.goal[lang]}</p>

                <ol className="workflow-steps">
                  {wf.steps.map((step, index) => {
                    const tool = toolMap.get(step.toolId);
                    return (
                      <li key={`${wf.id}-${step.toolId}`} className="workflow-step">
                        <span className="step-num tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <div className="step-body">
                          <button
                            type="button"
                            className="step-tool-btn"
                            onClick={() => onInspectTool(step.toolId)}
                            aria-label={`${tool?.name ?? step.toolId} — ${copy.workflowInspectTool}`}
                          >
                            {tool?.name ?? step.toolId}
                          </button>
                          <span>{step.action[lang]}</span>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                {wf.externalTip && (
                  <p className="workflow-external">
                    <strong>{copy.workflowExternalNote}</strong> {wf.externalTip[lang]}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
