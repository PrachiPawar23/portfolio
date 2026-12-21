import React, { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { ANGULAR_BLUEPRINT_STEPS } from '../data/angularBlueprint';

interface AngularBlueprintModalProps {
  onClose: () => void;
}

export const AngularBlueprintModal: React.FC<AngularBlueprintModalProps> = ({ onClose }) => {
  const [activeId, setActiveId] = useState(ANGULAR_BLUEPRINT_STEPS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeStep =
    ANGULAR_BLUEPRINT_STEPS.find((s) => s.id === activeId) || ANGULAR_BLUEPRINT_STEPS[0];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeStep.code);
      setCopiedId(activeStep.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="angular-guide-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030508]/85 p-3 sm:p-6 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#243045] bg-[#0c111a]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#192334] px-6 py-4">
          <div>
            <p className="text-xs font-medium text-violet-300">Developer Blueprint</p>
            <h2
              id="angular-guide-title"
              className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#eef2f7]"
            >
              Build This Portfolio with Angular &amp; SCSS
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Angular guide"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1f2937] text-[#9fb0c7] transition-colors hover:border-teal-400/40 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step selector tabs */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-[#192334] bg-[#0a0f17] px-6 py-2.5">
          {ANGULAR_BLUEPRINT_STEPS.map((step) => {
            const isActive = step.id === activeStep.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveId(step.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-teal-400/15 text-teal-200'
                    : 'text-[#8b9cb5] hover:text-[#eef2f7]'
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </div>

        {/* Active step content */}
        <div className="overflow-y-auto px-6 py-6 space-y-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#eef2f7]">
              {activeStep.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#94a3b8]">
              {activeStep.summary}
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#1f2a3c] bg-[#070a0f]">
            <div className="flex items-center justify-between gap-3 border-b border-[#182130] bg-[#0d131d] px-4 py-2">
              <span className="font-mono text-xs text-[#8b9cb5]">
                {activeStep.filename || 'snippet'}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-[#cbd5e1] hover:bg-[#192334] hover:text-teal-200 transition-colors"
              >
                {copiedId === activeStep.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-teal-300" />
                    <span className="text-teal-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-[1.65] text-[#d6e1f0]">
              <code>{activeStep.code}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
