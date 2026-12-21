import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Film,
  ImagePlus,
  Link2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ProjectItem, ProjectMediaItem } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem;
  mediaItems: ProjectMediaItem[];
  initialShowUpload?: boolean;
  onClose: () => void;
  onUploadFiles: (projectId: string, files: FileList, caption?: string) => Promise<void>;
  onAddExternalUrl: (
    projectId: string,
    url: string,
    title: string,
    caption?: string
  ) => Promise<void>;
  onDeleteMedia: (item: ProjectMediaItem) => Promise<void>;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  mediaItems,
  initialShowUpload = false,
  onClose,
  onUploadFiles,
  onAddExternalUrl,
  onDeleteMedia,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showUploader, setShowUploader] = useState(initialShowUpload);
  const [uploadTab, setUploadTab] = useState<'file' | 'url'>('file');
  const [caption, setCaption] = useState('');
  const [externalUrl, setExternalUrl] = useState('');
  const [externalTitle, setExternalTitle] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Keep activeIndex valid after add/delete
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

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      await onUploadFiles(project.id, files, caption);
      setCaption('');
      setActiveIndex(mediaItems.length);
      setShowUploader(false);
    } catch {
      setErrorMsg('Could not add the selected media file. Please try an image or MP4/WebM video.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExternalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = externalUrl.trim();
    if (!cleaned || !/^https?:\/\//i.test(cleaned)) {
      setErrorMsg('Enter a valid http:// or https:// URL (YouTube, Vimeo, or direct video link).');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);
    try {
      await onAddExternalUrl(
        project.id,
        cleaned,
        externalTitle.trim() || `${project.title} Demo`,
        caption
      );
      setExternalUrl('');
      setExternalTitle('');
      setCaption('');
      setActiveIndex(mediaItems.length);
      setShowUploader(false);
    } catch {
      setErrorMsg('Could not attach that link. Please double-check the URL.');
    } finally {
      setIsSubmitting(false);
    }
  };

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

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowUploader((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#263449] px-3 py-1.5 text-xs font-medium text-[#d7e0ec] whitespace-nowrap transition-colors hover:border-teal-400/60 hover:text-teal-200"
            >
              <ImagePlus className="h-3.5 w-3.5" />
              <span>{showUploader ? 'Hide Upload' : 'Add Media'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1f2937] text-[#9fb0c7] transition-colors hover:border-teal-400/40 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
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

            {/* Active media caption & delete action */}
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
                  <span>Architectural schematic preview · Upload screenshots or demo videos to showcase this project.</span>
                )}
              </div>

              {activeMedia && (
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono tabular-nums text-[#6f7f96]">
                    {activeIndex + 1} / {mediaItems.length}
                  </span>
                  {!activeMedia.isBuiltIn && (
                    <button
                      type="button"
                      onClick={() => onDeleteMedia(activeMedia)}
                      className="inline-flex items-center gap-1 text-[#f87171] hover:text-red-300 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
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

          {/* Built-in Upload & Link Panel */}
          {showUploader && (
            <div className="rounded-xl border border-[#243247] bg-[#0f1623] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-sm font-semibold text-[#eef2f7]">
                  Attach Project Media (Saved Locally in Browser)
                </h3>
                <div className="flex items-center gap-1 rounded-lg bg-[#090d14] p-1">
                  <button
                    type="button"
                    onClick={() => setUploadTab('file')}
                    className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                      uploadTab === 'file'
                        ? 'bg-teal-400/20 text-teal-200'
                        : 'text-[#8b9cb5] hover:text-white'
                    }`}
                  >
                    Upload Files
                  </button>
                  <button
                    type="button"
                    onClick={() => setUploadTab('url')}
                    className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                      uploadTab === 'url'
                        ? 'bg-teal-400/20 text-teal-200'
                        : 'text-[#8b9cb5] hover:text-white'
                    }`}
                  >
                    Video URL
                  </button>
                </div>
              </div>

              {uploadTab === 'file' ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Optional caption (e.g., Live analyst dashboard flow)"
                    className="w-full rounded-lg border border-[#223045] bg-[#090d14] px-3.5 py-2 text-sm text-[#eef2f7] placeholder:text-[#5c6d85] focus:border-teal-400 focus:outline-none"
                  />
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      handleFiles(e.dataTransfer.files);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-6 py-8 text-center transition-colors ${
                      isDragging
                        ? 'border-teal-400 bg-teal-400/10'
                        : 'border-[#2c3c54] bg-[#090d14] hover:border-cyan-400/50'
                    }`}
                  >
                    <Upload className="h-6 w-6 text-teal-300" />
                    <p className="mt-2.5 text-sm font-medium text-[#e2e8f0]">
                      {isSubmitting ? 'Saving media...' : 'Drop images or videos here, or click to browse'}
                    </p>
                    <p className="mt-1 text-xs text-[#7b8ca3]">
                      Supports PNG, JPG, WebP, GIF, MP4, WebM, and MOV
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,video/*"
                      multiple
                      className="hidden"
                      onChange={(e) => handleFiles(e.target.files)}
                    />
                  </div>
                </div>
              ) : (
                <form onSubmit={handleExternalSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={externalTitle}
                      onChange={(e) => setExternalTitle(e.target.value)}
                      placeholder="Media title (e.g., Walkthrough Demo)"
                      className="w-full rounded-lg border border-[#223045] bg-[#090d14] px-3.5 py-2 text-sm text-[#eef2f7] placeholder:text-[#5c6d85] focus:border-teal-400 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={caption}
                      onChange={(e) => setCaption(e.target.value)}
                      placeholder="Optional caption"
                      className="w-full rounded-lg border border-[#223045] bg-[#090d14] px-3.5 py-2 text-sm text-[#eef2f7] placeholder:text-[#5c6d85] focus:border-teal-400 focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      type="url"
                      required
                      value={externalUrl}
                      onChange={(e) => setExternalUrl(e.target.value)}
                      placeholder="https://youtu.be/... or Vimeo or direct .mp4 URL"
                      className="flex-1 rounded-lg border border-[#223045] bg-[#090d14] px-3.5 py-2 text-sm text-[#eef2f7] placeholder:text-[#5c6d85] focus:border-teal-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-teal-400 px-4 py-2 text-xs font-semibold text-[#061214] whitespace-nowrap hover:bg-cyan-300 transition-colors disabled:opacity-60"
                    >
                      <Link2 className="h-3.5 w-3.5" />
                      <span>Attach Link</span>
                    </button>
                  </div>
                </form>
              )}

              {errorMsg && <p className="text-xs text-red-300">{errorMsg}</p>}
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
