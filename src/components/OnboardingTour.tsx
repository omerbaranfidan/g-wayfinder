import { Compass, Pin, Search, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { UI_COPY } from '../data/i18n';
import type { Lang } from '../types/catalog';

const STEP_ICONS = [Search, SlidersHorizontal, Pin];

interface OnboardingTourProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
}

export function OnboardingTour({ lang, open, onClose }: OnboardingTourProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const copy = UI_COPY[lang];
  const steps = copy.tourSteps;

  useEffect(() => {
    if (!open) return;
    setStepIndex(0);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const current = steps[stepIndex];
  const StepIcon = STEP_ICONS[stepIndex] ?? Compass;
  const isLast = stepIndex === steps.length - 1;

  return (
    <div
      className="tour-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gwf-tour-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="tour-card">
        <div className="tour-top">
          <span className="tour-eyebrow tabular-nums">
            0{stepIndex + 1} / 0{steps.length} · {copy.tourTitle}
          </span>
          <button
            type="button"
            className="tour-close-btn"
            onClick={onClose}
            aria-label={copy.tourSkip}
          >
            <X size={16} />
          </button>
        </div>

        <div className="tour-content">
          <span className="tour-icon-badge" aria-hidden="true">
            <StepIcon size={20} />
          </span>
          <h2 id="gwf-tour-title" className="tour-heading">
            {current.title}
          </h2>
          <p className="tour-body">{current.body}</p>
        </div>

        <div className="tour-dots" aria-hidden="true">
          {steps.map((_, idx) => (
            <span
              key={idx}
              className={`tour-dot ${idx === stepIndex ? 'is-active' : ''}`}
            />
          ))}
        </div>

        <div className="tour-footer">
          <button type="button" className="tour-skip-btn" onClick={onClose}>
            {copy.tourSkip}
          </button>

          <div className="tour-nav">
            {stepIndex > 0 && (
              <button
                type="button"
                className="btn-ghost"
                onClick={() => setStepIndex((prev) => prev - 1)}
              >
                {copy.tourBack}
              </button>
            )}
            <button
              type="button"
              className="btn-open"
              onClick={() => {
                if (isLast) {
                  onClose();
                } else {
                  setStepIndex((prev) => prev + 1);
                }
              }}
            >
              {isLast ? copy.tourFinish : copy.tourNext}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
