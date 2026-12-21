import React, { useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE, RESUME_PDF_URL } from '../data/portfolio';
import { DuolingoIcon, MediumIcon } from './SocialIcons';

interface ContactFooterProps {
  onOpenResume: () => void;
  onOpenAngularGuide: () => void;
}

export const ContactFooter: React.FC<ContactFooterProps> = ({
  onOpenResume,
  onOpenAngularGuide,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored quietly
    }
  };

  return (
    <>
      <section id="contact" className="bg-[#07090d] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#eef2f7]">
                Let&apos;s connect
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#94a3b8]">
                Open to software engineering, full-stack development, QA automation, and cybersecurity opportunities in Mumbai or remote.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-400 px-5 py-2.5 text-sm font-semibold text-[#061214] whitespace-nowrap transition-colors hover:bg-cyan-300"
                >
                  <Mail className="h-4 w-4" />
                  <span>{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#243045] px-4 py-2.5 text-sm font-medium text-[#cbd5e1] whitespace-nowrap transition-colors hover:border-teal-400/50 hover:text-teal-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-teal-300" />
                      <span className="text-teal-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 lg:justify-self-end space-y-3 text-sm text-[#a3b1c6]">
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 hover:text-teal-300 transition-colors"
              >
                <Phone className="h-4 w-4 text-[#6f7f96]" />
                <span className="font-mono tabular-nums">{PROFILE.phone}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-cyan-300 transition-colors"
              >
                <Linkedin className="h-4 w-4 text-[#6f7f96]" />
                <span>linkedin.com/in/prachi-minal-pawar</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-violet-300 transition-colors"
              >
                <Github className="h-4 w-4 text-[#6f7f96]" />
                <span>github.com/PrachiPawar23</span>
              </a>
              <a
                href={PROFILE.medium}
                target="_blank"
                rel="noopener noreferrer"
                title={`Medium: ${PROFILE.medium}`}
                className="flex items-center gap-2.5 hover:text-teal-200 transition-colors"
              >
                <MediumIcon className="h-4 w-4 text-[#6f7f96]" />
                <span>medium.com/@prachi_pawar0823</span>
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title={`Instagram: ${PROFILE.instagram}`}
                className="flex items-center gap-2.5 hover:text-violet-300 transition-colors"
              >
                <Instagram className="h-4 w-4 text-[#6f7f96]" />
                <span>@the.quietexplorer</span>
              </a>
              <a
                href={PROFILE.duolingo}
                target="_blank"
                rel="noopener noreferrer"
                title={`Duolingo: ${PROFILE.duolingo}`}
                className="flex items-center gap-2.5 hover:text-teal-300 transition-colors"
              >
                <DuolingoIcon className="h-4 w-4 text-[#6f7f96]" />
                <span>duolingo.com/profile/PrachiPawar23</span>
              </a>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 text-teal-300 hover:text-cyan-200 transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  <span>Preview Resume</span>
                </button>
                <span aria-hidden="true" className="text-[#2c394e]">·</span>
                <a
                  href={RESUME_PDF_URL}
                  download="Prachi_Minal_Pawar_Resume_Nov_2026.pdf"
                  className="text-[#94a3b8] hover:text-[#eef2f7] transition-colors"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#161e2b] bg-[#090d14] py-7">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8 text-xs text-[#7b8ca3]">
          <p>© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}</p>

          <button
            type="button"
            onClick={onOpenAngularGuide}
            className="inline-flex items-center gap-1.5 text-[#94a3b8] hover:text-teal-300 transition-colors whitespace-nowrap"
          >
            <Code2 className="h-3.5 w-3.5 text-violet-300" />
            <span>Angular + SCSS Setup Guide</span>
          </button>
        </div>
      </footer>
    </>
  );
};
