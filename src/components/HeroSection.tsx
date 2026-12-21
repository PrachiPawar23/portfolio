import React from 'react';
import { ArrowDownRight, FileText, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { KEY_METRICS, PROFILE, ProjectCategory } from '../data/portfolio';
import { HeroArchitectureGraphic } from './ProjectArtwork';
import { DuolingoIcon, MediumIcon } from './SocialIcons';

interface HeroSectionProps {
  onOpenResume: () => void;
  onJumpToCategory: (category: ProjectCategory) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenResume,
  onJumpToCategory,
}) => {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-[#161e2b] pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Subtle non-neon atmospheric radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-teal-500/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-0 h-80 w-80 rounded-full bg-violet-500/[0.06] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        {/* Split-screen hero with equal height columns */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="flex items-center gap-4">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-2xl object-cover object-top ring-1 ring-teal-400/35 bg-[#0e141f]"
              />
              <div>
                <p className="font-display text-lg sm:text-xl font-semibold text-[#eef2f7] leading-tight">
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 text-sm font-medium text-teal-300 tracking-wide">
                  {PROFILE.kicker}
                </p>
              </div>
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.35rem,4.5vw,3.9rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#eef2f7]">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-[15px] sm:text-base leading-[1.7] text-[#a3b1c6]">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-teal-400 px-5 py-2.5 text-sm font-semibold text-[#061214] whitespace-nowrap transition-colors duration-200 hover:bg-cyan-300"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-lg border border-[#243045] px-4 py-2.5 text-sm font-medium text-[#d7e0ec] whitespace-nowrap transition-colors duration-200 hover:border-teal-400/50 hover:text-teal-200"
              >
                <FileText className="h-4 w-4 text-violet-300" />
                <span>View Resume</span>
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2.5 text-sm text-[#8b9cb5]">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 hover:text-teal-300 transition-colors whitespace-nowrap"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" className="text-[#2c394e]">·</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 transition-colors whitespace-nowrap"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" className="text-[#2c394e]">·</span>
              <a
                href={PROFILE.medium}
                target="_blank"
                rel="noopener noreferrer"
                title={`Medium: ${PROFILE.medium}`}
                aria-label="Medium profile"
                className="inline-flex items-center gap-1.5 hover:text-teal-200 transition-colors whitespace-nowrap"
              >
                <MediumIcon className="h-4 w-4" />
                <span>Medium</span>
              </a>
              <span aria-hidden="true" className="text-[#2c394e]">·</span>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title={`Instagram: ${PROFILE.instagram}`}
                aria-label="Instagram profile"
                className="inline-flex items-center gap-1.5 hover:text-violet-300 transition-colors whitespace-nowrap"
              >
                <Instagram className="h-4 w-4" />
                <span>Instagram</span>
              </a>
              <span aria-hidden="true" className="text-[#2c394e]">·</span>
              <a
                href={PROFILE.duolingo}
                target="_blank"
                rel="noopener noreferrer"
                title={`Duolingo: ${PROFILE.duolingo}`}
                aria-label="Duolingo profile"
                className="inline-flex items-center gap-1.5 hover:text-teal-300 transition-colors whitespace-nowrap"
              >
                <DuolingoIcon className="h-4 w-4" />
                <span>Duolingo</span>
              </a>
              <span aria-hidden="true" className="text-[#2c394e]">·</span>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="inline-flex items-center gap-1.5 hover:text-violet-300 transition-colors whitespace-nowrap"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroArchitectureGraphic onSelectCategory={onJumpToCategory} />
          </div>
        </div>

        {/* Full-width 4-column key metrics strip directly below hero split */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#192231] pt-8 sm:grid-cols-4 sm:gap-8">
          {KEY_METRICS.map((metric, idx) => (
            <div key={metric.label} className="space-y-1 transition-transform duration-200 hover:-translate-y-0.5">
              <div
                className={`font-display text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums ${
                  idx % 2 === 0 ? 'text-teal-300' : 'text-violet-300'
                }`}
              >
                {metric.value}
              </div>
              <div className="text-sm font-medium text-[#e2e8f0]">{metric.label}</div>
              <div className="text-xs text-[#7b8ca3]">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
