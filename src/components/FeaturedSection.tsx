import React from 'react';
import { ArrowUpRight, Crown } from 'lucide-react';
import {
  FEATURED_SPOTLIGHTS,
  FeaturedSpotlightItem,
  PROJECTS,
} from '../data/portfolio';
import { useInView } from '../hooks/useInView';

interface FeaturedSectionProps {
  onSelectSpotlight: (item: FeaturedSpotlightItem) => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({
  onSelectSpotlight,
}) => {
  const { ref, inView } = useInView();

  return (
    <section id="featured" className="border-b border-[#161e2b] bg-[#090d14] py-16 sm:py-20">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 transition-all duration-500 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#eef2f7]">
              Featured Highlights
            </h2>
            <p className="mt-1.5 text-sm text-[#8b9cb5]">
              Pinned projects, technical writing, and current resume — structured like a LinkedIn Featured shelf.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_SPOTLIGHTS.map((item, idx) => {
            const linkedProject =
              item.actionType === 'project' && item.targetId
                ? PROJECTS.find((p) => p.id === item.targetId)
                : undefined;
            const previewImage = linkedProject?.defaultMedia?.find(
              (m) => m.type === 'image'
            );

            const cardClass =
              'group flex flex-col justify-between overflow-hidden rounded-xl border border-[#1f2937] bg-[#0e141f] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-400/45';

            const cardContent = (
              <>
                <div className="w-full">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Crown
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-amber-400 fill-amber-400/20"
                      />
                      <span
                        className={`text-[11px] font-semibold tracking-wide ${
                          idx === 0
                            ? 'text-teal-300'
                            : idx === 1
                            ? 'text-violet-300'
                            : idx === 2
                            ? 'text-cyan-300'
                            : 'text-teal-200'
                        }`}
                      >
                        {item.typeLabel}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6f7f96] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-300" />
                  </div>

                  {previewImage && (
                    <div className="mt-3 overflow-hidden rounded-lg border border-[#1c2636] aspect-[16/9] bg-[#070a0f]">
                      <img
                        src={previewImage.src}
                        alt={previewImage.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                  )}

                  <h3 className="mt-3 font-display text-base font-semibold leading-snug text-[#eef2f7] group-hover:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#94a3b8]">
                    {item.subtitle}
                  </p>
                </div>

                <p className="mt-4 w-full border-t border-[#182232] pt-3 text-xs text-[#7b8ca3]">
                  {item.meta}
                </p>
              </>
            );

            return item.url ? (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
              >
                {cardContent}
              </a>
            ) : (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSpotlight(item)}
                className={cardClass}
              >
                {cardContent}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
