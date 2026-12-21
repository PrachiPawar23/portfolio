import React, { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE, RESUME_PDF_URL } from '../data/portfolio';

interface ResumeModalProps {
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ onClose }) => {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030508]/85 p-3 sm:p-6 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#243045] bg-[#0c111a]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#192334] px-6 py-4">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-lg font-semibold text-[#eef2f7]"
            >
              {PROFILE.name} — Resume (November 2026)
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#243045] px-3 py-1.5 text-xs font-medium text-[#cbd5e1] whitespace-nowrap hover:border-cyan-400/50 hover:text-cyan-200 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open Tab</span>
            </a>
            <a
              href={RESUME_PDF_URL}
              download="Prachi_Minal_Pawar_Resume_Nov_2026.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-teal-400 px-3 py-1.5 text-xs font-semibold text-[#061214] whitespace-nowrap hover:bg-cyan-300 transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#1f2937] text-[#9fb0c7] hover:border-teal-400/40 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-[#070a0f]">
          <iframe
            src={RESUME_PDF_URL}
            title="Prachi Minal Pawar Resume PDF"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
};
