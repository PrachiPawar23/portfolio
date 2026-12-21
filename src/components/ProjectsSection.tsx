import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Crown, Film, ImagePlus, Sparkles } from 'lucide-react';
import {
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  ProjectMediaItem,
} from '../data/portfolio';
import { useInView } from '../hooks/useInView';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectsSectionProps {
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  mediaByProject: Record<string, ProjectMediaItem[]>;
  onSelectProject: (project: ProjectItem, startWithUpload?: boolean) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Featured',
  'AI & Security',
  'Full-Stack',
  'Mobile',
  'Web & Design',
];

const FEATURED_TOPICS = [
  'Agentic AI',
  'Cybersecurity',
  'Explainable AI',
  'Full-Stack',
  'RBAC',
  'Team Lead',
  'Mobile',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  activeCategory,
  onCategoryChange,
  mediaByProject,
  onSelectProject,
}) => {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const { ref, inView } = useInView();

  const filteredProjects = useMemo(() => {
    let list = PROJECTS;
    if (activeCategory === 'Featured') {
      list = list.filter((p) => p.featured);
    } else if (activeCategory !== 'All') {
      list = list.filter((p) => p.category === activeCategory);
    }
    if (selectedTopic) {
      list = list.filter((p) => p.topics.includes(selectedTopic));
    }
    return list;
  }, [activeCategory, selectedTopic]);

  const handleCategoryClick = (category: ProjectCategory) => {
    onCategoryChange(category);
    setSelectedTopic(null);
  };

  const handleTopicClick = (topic: string) => {
    setSelectedTopic((prev) => (prev === topic ? null : topic));
    if (activeCategory !== 'All') {
      onCategoryChange('All');
    }
  };

  return (
    <section id="projects" className="border-b border-[#161e2b] bg-[#07090d] py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 transition-all duration-500 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#eef2f7]">
              Selected Projects
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#94a3b8]">
              Filter by domain or featured topic tag. Open any project to view highlights or attach screenshots and demo videos.
            </p>
          </div>

          {/* Interactive category filter control */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#1c2636] bg-[#0d121c] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category && !selectedTopic;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleCategoryClick(category)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'bg-teal-400/15 text-teal-200'
                      : 'text-[#8b9cb5] hover:text-[#eef2f7]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive featured topic filter tags */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-[#7b8ca3]">Featured topics:</span>
          {FEATURED_TOPICS.map((topic) => {
            const isActive = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleTopicClick(topic)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                  isActive
                    ? 'border-violet-400/60 bg-violet-400/20 text-violet-100'
                    : 'border-[#1f2937] bg-[#0d121c] text-[#9fb0c7] hover:border-teal-400/40 hover:text-teal-200'
                }`}
              >
                {topic}
              </button>
            );
          })}
          {selectedTopic && (
            <button
              type="button"
              onClick={() => setSelectedTopic(null)}
              className="ml-1 text-xs text-teal-300 hover:text-cyan-200 transition-colors"
            >
              Clear filter
            </button>
          )}
        </div>

        {/* Dynamic Bento Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const mediaItems = [
              ...(project.defaultMedia || []),
              ...(mediaByProject[project.id] || []),
            ];
            const firstImage = mediaItems.find((m) => m.type === 'image');
            const videoCount = mediaItems.filter((m) => m.type !== 'image').length;
            const isOddLast =
              filteredProjects.length % 2 === 1 && idx === filteredProjects.length - 1;

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project, false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project, false);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Open ${project.title} project details and media gallery`}
                className={`animate-panel-in group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#1f2937] bg-[#0e141f] transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-400/40 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                  isOddLast ? 'md:col-span-2 md:flex-row md:items-stretch' : ''
                }`}
              >
                {/* Media / Architectural Cover Frame */}
                <div
                  className={`relative aspect-[16/9] w-full overflow-hidden bg-[#090d14] ${
                    isOddLast
                      ? 'border-b border-[#192334] md:w-1/2 md:border-r md:border-b-0'
                      : 'border-b border-[#192334]'
                  }`}
                >
                  {firstImage ? (
                    <img
                      src={firstImage.src}
                      alt={firstImage.title || `${project.title} screenshot`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]">
                      <ProjectArtwork type={project.visualType} />
                    </div>
                  )}

                  {firstImage && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                    />
                  )}
                </div>

                {/* Card Copy */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#8b9cb5]">
                    <div className="flex flex-wrap items-center gap-2 min-w-0">
                      <span
                        className={
                          project.accent === 'purple'
                            ? 'text-violet-300'
                            : project.accent === 'cyan'
                            ? 'text-cyan-300'
                            : 'text-teal-300'
                        }
                      >
                        {project.category}
                      </span>
                      <span aria-hidden="true" className="text-[#334155]">·</span>
                      <span className="font-mono tabular-nums">{project.period}</span>
                      {project.featuredTag && (
                        <span
                          className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${
                            project.featured
                              ? 'border-amber-400/40 bg-amber-400/10 text-amber-200'
                              : 'border-teal-400/35 bg-teal-400/10 text-teal-200'
                          }`}
                        >
                          {project.featured ? (
                            <Crown className="h-3 w-3 shrink-0 text-amber-400 fill-amber-400/20" />
                          ) : (
                            <Sparkles className="h-3 w-3 shrink-0" />
                          )}
                          <span>{project.featuredTag}</span>
                        </span>
                      )}
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6f7f96] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-300" />
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-[#eef2f7]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#b6c3d5]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-[14px] leading-relaxed text-[#94a3b8]">
                    {project.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#182130] flex flex-wrap items-center justify-between gap-3 text-xs text-[#7f90a8]">
                    <span className="truncate">{project.stack.join(' · ')}</span>

                    <div className="flex items-center gap-3 shrink-0">
                      {mediaItems.length > 0 ? (
                        <span className="inline-flex items-center gap-1.5 text-teal-300 font-medium whitespace-nowrap">
                          {videoCount > 0 ? (
                            <Film className="h-3.5 w-3.5" />
                          ) : (
                            <ImagePlus className="h-3.5 w-3.5" />
                          )}
                          <span className="tabular-nums">
                            {videoCount > 0 && mediaItems.length - videoCount > 0
                              ? `${videoCount} ${videoCount === 1 ? 'video' : 'videos'} · ${mediaItems.length - videoCount} ${mediaItems.length - videoCount === 1 ? 'photo' : 'photos'}`
                              : videoCount > 0
                              ? `${videoCount} ${videoCount === 1 ? 'video' : 'videos'}`
                              : `${mediaItems.length} ${mediaItems.length === 1 ? 'photo' : 'photos'}`}
                          </span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProject(project, true);
                          }}
                          className="inline-flex items-center gap-1.5 text-[#94a3b8] hover:text-cyan-300 transition-colors whitespace-nowrap"
                        >
                          <ImagePlus className="h-3.5 w-3.5" />
                          <span>Add media</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-10 rounded-xl border border-[#1f2937] bg-[#0d121c] p-8 text-center">
            <p className="text-sm text-[#94a3b8]">No projects match the selected filter.</p>
            <button
              type="button"
              onClick={() => handleCategoryClick('All')}
              className="mt-3 text-xs font-medium text-teal-300 hover:text-cyan-200"
            >
              Show all projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
