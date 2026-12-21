import React from 'react';
import { SKILL_GROUPS } from '../data/portfolio';
import { useInView } from '../hooks/useInView';

export const SkillsSection: React.FC = () => {
  const { ref, inView } = useInView();

  return (
    <section id="skills" className="border-b border-[#161e2b] bg-[#0b0f16] py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 transition-all duration-500 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#eef2f7]">
            Technical Skills
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#94a3b8]">
            Core languages, frameworks, cloud tooling, AI platforms, databases, and quality engineering systems used across production and academic work.
          </p>
        </div>

        {/* Clean 2x4 hairline matrix without pill clutter */}
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-0 border-t border-[#1c2636] sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.category}
              className="border-b border-[#1c2636] py-7"
            >
              <h3
                className={`font-display text-sm font-semibold tracking-wide ${
                  idx % 3 === 0
                    ? 'text-teal-300'
                    : idx % 3 === 1
                    ? 'text-cyan-300'
                    : 'text-violet-300'
                }`}
              >
                {group.category}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.85] text-[#cbd5e1]">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
