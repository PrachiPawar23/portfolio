import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  X,
} from 'lucide-react';
import { ProjectItem, ProjectMediaItem } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem;
  mediaItems: ProjectMediaItem[];
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  mediaItems,
  onClose,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Keep activeIndex valid if media list changes
  useEffect(() => {
    if (activeIndex >= mediaItems.length && mediaItems.length > 0) {
      setActiveIndex(mediaItems.length - 1);
    }
  }, [mediaItems.length, activeIndex]);

  // Smoothly keep active thumbnail in view during arrow navigation
  useEffect(() => {
    thumbRefs.current[activeIndex]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [activeIndex]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && mediaItems.length > 1) {
        setActiveIndex((prev) => (prev + 1) % mediaItems.length);
      } else if (e.key === 'ArrowLeft' && mediaItems.length > 1) {
        setActiveIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [mediaItems.length, onClose]);

  const activeMedia = mediaItems[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030508]/85 p-3 sm:p-6 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#243045] bg-[#0c111a]"
      >
        {/* Modal header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#192334] px-6 py-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#8b9cb5]">
              <span className="text-teal-300">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.organization}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.period}</span>
            </div>
            <h2
              id="project-modal-title"
              className="mt-1 truncate font-display text-xl sm:text-2xl font-semibold text-[#eef2f7]"
            >
              {project.title} — {project.subtitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1f2937] text-[#9fb0c7] transition-colors hover:border-teal-400/40 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 py-6 space-y-6">
          {/* Lightbox Media Stage */}
          <div className="relative overflow-hidden rounded-xl border border-[#1c2636] bg-[#070a0f]">
            <div className="relative aspect-[16/9] w-full flex items-center justify-center">
              {activeMedia ? (
                activeMedia.type === 'image' ? (
                  <img
                    src={activeMedia.src}
                    alt={activeMedia.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain bg-[#05070b]"
                  />
                ) : activeMedia.type === 'video' ? (
                  <video
                    key={activeMedia.src}
                    src={activeMedia.src}
                    controls
                    playsInline
                    className="h-full w-full bg-black object-contain"
                  />
                ) : (
                  <iframe
                    src={activeMedia.src}
                    title={activeMedia.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                )
              ) : (
                <ProjectArtwork type={project.visualType} />
              )}

              {/* Carousel navigation buttons */}
              {mediaItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous media item"
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + mediaItems.length) % mediaItems.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-sm hover:bg-black/80 transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next media item"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % mediaItems.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-sm hover:bg-black/80 transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Active media caption */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#182130] bg-[#0a0f17] px-4 py-2.5 text-xs text-[#94a3b8]">
              <div className="min-w-0 truncate">
                {activeMedia ? (
                  <>
                    <span className="font-medium text-[#e2e8f0]">{activeMedia.title}</span>
                    {activeMedia.caption && (
                      <span className="ml-2 text-[#8b9cb5]">— {activeMedia.caption}</span>
                    )}
                  </>
                ) : (
                  <span>Architectural schematic preview.</span>
                )}
              </div>

              {activeMedia && (
                <span className="font-mono tabular-nums text-[#6f7f96] shrink-0">
                  {activeIndex + 1} / {mediaItems.length}
                </span>
              )}
            </div>
          </div>

          {/* Thumbnail strip when media exists */}
          {mediaItems.length > 0 && (
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {mediaItems.map((item, idx) => (
                <button
                  key={item.id}
                  ref={(el) => {
                    thumbRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${item.title}`}
                  title={item.title}
                  className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-lg border transition-all ${
                    idx === activeIndex
                      ? 'border-teal-400 opacity-100'
                      : 'border-[#1f2937] opacity-65 hover:opacity-100'
                  }`}
                >
                  {item.type === 'image' ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#121a28] text-[10px] text-cyan-300 gap-1">
                      <Film className="h-4 w-4" />
                      <span className="truncate px-1 max-w-full">
                        {item.type === 'embed' ? 'Embed' : 'Video'}
                      </span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* Project Narrative & Highlights */}
          <div className="grid grid-cols-1 gap-8 border-t border-[#192334] pt-6 md:grid-cols-12">
            <div className="md:col-span-8 space-y-4">
              <p className="text-[15px] leading-[1.7] text-[#b5c2d4]">{project.summary}</p>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#eef2f7]">
                  Key Engineering Highlights
                </h3>
                <ul className="mt-3 space-y-2.5 text-[14px] leading-relaxed text-[#a3b1c6]">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400/80"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-4 space-y-5">
              <div>
                <h3 className="font-display text-sm font-semibold text-[#eef2f7]">
                  Tech Stack
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">
                  {project.stack.join(' · ')}
                </p>
              </div>
              {project.repoUrl && (
                <div>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-teal-200 transition-colors"
                  >
                    <span>Explore on GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
