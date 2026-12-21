import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import { EXPERIENCES, ExperienceCategory } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

const CATEGORIES: ('All' | ExperienceCategory)[] = [
  'All',
  'Professional',
  'Research',
  'Development',
  'Cybersecurity',
  'Design',
  'Leadership',
];

const CATEGORY_ACCENT: Record<ExperienceCategory, string> = {
  Professional: 'text-violet-300',
  Research: 'text-cyan-300',
  Development: 'text-teal-300',
  Cybersecurity: 'text-cyan-300',
  Design: 'text-violet-300',
  Leadership: 'text-teal-300',
};

export const ExperienceSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ExperienceCategory>('All');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const { ref, inView } = useInView();

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: EXPERIENCES.length };
    for (const exp of EXPERIENCES) {
      map[exp.category] = (map[exp.category] || 0) + 1;
    }
    return map;
  }, []);

  const visibleExperiences = useMemo(() => {
    if (selectedCategory === 'All') return EXPERIENCES;
    return EXPERIENCES.filter((e) => e.category === selectedCategory);
  }, [selectedCategory]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="border-b border-[#161e2b] bg-[#0b0f16] py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 transition-all duration-500 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#eef2f7]">
              Experience
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#94a3b8]">
              Professional engineering, academic research, development projects, cybersecurity labs, design, and campus leadership.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter experience by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#1c2636] bg-[#090d14] p-1 w-fit"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 tabular-nums transition-colors ${
                    isActive
                      ? 'bg-teal-400/15 text-teal-200'
                      : 'text-[#8b9cb5] hover:text-[#eef2f7]'
                  }`}
                >
                  {category} ({counts[category] || 0})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 divide-y divide-[#192334] border-t border-b border-[#192334]">
          {visibleExperiences.map((exp) => {
            const hasHighlights = Boolean(exp.highlights && exp.highlights.length > 0);
            const isExpanded = Boolean(expandedIds[exp.id]);
            return (
              <article
                key={exp.id}
                className="animate-panel-in grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono tabular-nums text-teal-300">{exp.period}</span>
                    <span aria-hidden="true" className="text-[#334155]">·</span>
                    <span className={`font-medium ${CATEGORY_ACCENT[exp.category]}`}>
                      {exp.category}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#eef2f7]">
                    {exp.company}
                  </h3>
                  {exp.location && (
                    <p className="text-xs text-[#7f90a8]">{exp.location}</p>
                  )}
                  {exp.featuredTopic && (
                    <div className="pt-1.5">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-teal-400/30 bg-teal-400/10 px-2 py-0.5 text-[11px] font-medium text-teal-200">
                        <Star className="h-3 w-3 shrink-0" />
                        <span>{exp.featuredTopic}</span>
                      </span>
                    </div>
                  )}
                </div>

                <div className="md:col-span-8 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="font-display text-xl font-medium text-[#e2e8f0]">
                      {exp.role}
                    </h4>
                    {hasHighlights && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(exp.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#8b9cb5] hover:bg-[#141c2a] hover:text-teal-300 transition-colors shrink-0"
                      >
                        <span>{isExpanded ? 'Hide Highlights' : 'Key Highlights'}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    )}
                  </div>

                  {exp.description ? (
                    <p className="text-[15px] leading-[1.7] text-[#a3b1c6]">
                      {exp.description}
                    </p>
                  ) : (
                    <p className="text-sm italic text-[#6f7f96]">
                      Role starting {exp.period.split('–')[0].trim()}.
                    </p>
                  )}

                  {hasHighlights && isExpanded && exp.highlights && (
                    <ul className="pt-2 space-y-2 text-[14.5px] leading-[1.65] text-[#9fb0c7] animate-panel-in border-t border-[#192334]">
                      {exp.highlights.map((bullet, i) => (
                        <li key={i} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400/75"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.techStack && exp.techStack.length > 0 && (
                    <p className="pt-1 font-mono text-xs leading-relaxed text-[#7f90a8]">
                      {exp.techStack.join(' · ')}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
