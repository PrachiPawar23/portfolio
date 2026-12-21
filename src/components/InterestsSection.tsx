import React, { useMemo, useState } from 'react';
import {
  Camera,
  Feather,
  Languages,
  Music,
  Paintbrush,
  Pencil,
  Rocket,
} from 'lucide-react';
import { HOBBIES, HobbyItem, INTEREST_GROUPS } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

const HOBBY_ICONS: Record<HobbyItem['iconKey'], React.FC<{ className?: string }>> = {
  rocket: Rocket,
  language: Languages,
  camera: Camera,
  brush: Paintbrush,
  feather: Feather,
  pencil: Pencil,
  music: Music,
};

const ACCENT_HEADING: Record<'teal' | 'cyan' | 'purple', string> = {
  teal: 'text-teal-300',
  cyan: 'text-cyan-300',
  purple: 'text-violet-300',
};

export const InterestsSection: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');
  const { ref, inView } = useInView();

  const visibleGroups = useMemo(() => {
    if (selectedGroup === 'all') return INTEREST_GROUPS;
    return INTEREST_GROUPS.filter((g) => g.id === selectedGroup);
  }, [selectedGroup]);

  return (
    <section
      id="interests"
      className="border-b border-[#161e2b] bg-[#07090d] py-20 sm:py-24"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 transition-all duration-500 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#eef2f7]">
              Interests &amp; Hobbies
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#94a3b8]">
              Technical domains I actively explore across cybersecurity, AI, and engineering—alongside the creative pursuits outside the terminal.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter interests by domain"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#1c2636] bg-[#090d14] p-1"
          >
            <button
              role="tab"
              type="button"
              aria-selected={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedGroup === 'all'
                  ? 'bg-teal-400/15 text-teal-200'
                  : 'text-[#8b9cb5] hover:text-[#eef2f7]'
              }`}
            >
              All
            </button>
            {INTEREST_GROUPS.map((group) => (
              <button
                key={group.id}
                role="tab"
                type="button"
                aria-selected={selectedGroup === group.id}
                onClick={() => setSelectedGroup(group.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  selectedGroup === group.id
                    ? 'bg-teal-400/15 text-teal-200'
                    : 'text-[#8b9cb5] hover:text-[#eef2f7]'
                }`}
              >
                {group.category}
              </button>
            ))}
          </div>
        </div>

        {/* Unboxed editorial hairline grid for Interests */}
        <div
          className={`mt-12 grid grid-cols-1 gap-x-10 border-t border-[#1a2434] ${
            visibleGroups.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="animate-panel-in border-b border-[#1a2434] py-7 space-y-3"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3
                  className={`font-display text-sm font-semibold tracking-wide ${ACCENT_HEADING[group.accent]}`}
                >
                  {group.category}
                </h3>
                <span className="font-mono text-xs tabular-nums text-[#6f7f96]">
                  {group.items.length}
                </span>
              </div>
              <p className="text-[14.5px] leading-[1.8] text-[#cbd5e1]">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>

        {/* Hobbies & Creative Pursuits */}
        <div className="mt-16">
          <h3 className="font-display text-xl font-semibold tracking-tight text-[#eef2f7]">
            Hobbies
          </h3>

          <div className="mt-6 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#1a2434]">
            {HOBBIES.map((hobby, index) => {
              const Icon = HOBBY_ICONS[hobby.iconKey];
              const iconTone =
                index % 3 === 0
                  ? 'text-teal-300'
                  : index % 3 === 1
                  ? 'text-cyan-300'
                  : 'text-violet-300';
              return (
                <div
                  key={hobby.name}
                  className="border-b border-[#1a2434] py-6 space-y-2 transition-colors hover:border-teal-400/40"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Icon className={`h-4 w-4 shrink-0 ${iconTone}`} />
                    <span className="font-mono text-[11px] text-[#6f7f96]">
                      {hobby.category}
                    </span>
                  </div>
                  <h4 className="font-display text-base font-medium text-[#eef2f7]">
                    {hobby.name}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#94a3b8]">
                    {hobby.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
