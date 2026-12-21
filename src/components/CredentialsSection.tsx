import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  Crown,
  ExternalLink,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  AchievementCategory,
  CertificationItem,
  CourseStatus,
  EDUCATION,
  INITIAL_CERTIFICATIONS,
  LANGUAGES,
  LEADERSHIP,
  PUBLICATIONS,
} from '../data/portfolio';
import { useInView } from '../hooks/useInView';

export type CredentialTab =
  | 'certifications'
  | 'publications'
  | 'awards'
  | 'organizations';

interface CredentialsSectionProps {
  activeTab: CredentialTab;
  onTabChange: (tab: CredentialTab) => void;
}

const STORAGE_KEY = 'prachi_cert_progress_v2';

const ACHIEVEMENT_CATEGORIES: ('All' | AchievementCategory)[] = [
  'All',
  'Academic',
  'Career',
  'Project',
  'Achievement',
  'Sports',
  'Creative',
];

const TABS: { id: CredentialTab; label: string }[] = [
  { id: 'certifications', label: 'Licenses & Courses' },
  { id: 'publications', label: 'Publications' },
  { id: 'awards', label: 'Honors & Awards' },
  { id: 'organizations', label: 'Volunteering & Orgs' },
];

const STATUS_META: Record<
  CourseStatus,
  { label: string; next: CourseStatus; textClass: string; borderClass: string }
> = {
  completed: {
    label: 'Completed',
    next: 'in_progress',
    textClass: 'text-teal-300',
    borderClass: 'border-teal-400/35 bg-teal-400/10',
  },
  in_progress: {
    label: 'In Progress',
    next: 'not_started',
    textClass: 'text-cyan-300',
    borderClass: 'border-cyan-400/35 bg-cyan-400/10',
  },
  not_started: {
    label: 'Not Started',
    next: 'completed',
    textClass: 'text-violet-300',
    borderClass: 'border-violet-400/35 bg-violet-400/10',
  },
};

const StatusIcon: React.FC<{ status: CourseStatus }> = ({ status }) => {
  if (status === 'completed') return <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />;
  if (status === 'in_progress') return <Clock className="h-3.5 w-3.5 shrink-0" />;
  return <Circle className="h-3.5 w-3.5 shrink-0" />;
};

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({
  activeTab,
  onTabChange,
}) => {
  const { ref, inView } = useInView();

  const [courses, setCourses] = useState<CertificationItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CertificationItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial resume list
    }
    return INITIAL_CERTIFICATIONS;
  });

  const [statusFilter, setStatusFilter] = useState<'all' | CourseStatus>('all');
  const [achievementCategory, setAchievementCategory] = useState<'All' | AchievementCategory>('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newIssuer, setNewIssuer] = useState('');
  const [newCategory, setNewCategory] = useState('Cloud');
  const [newStatus, setNewStatus] = useState<CourseStatus>('in_progress');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(courses));
    } catch {
      // Ignore storage quota issues
    }
  }, [courses]);

  const counts = useMemo(() => {
    return {
      all: courses.length,
      completed: courses.filter((c) => c.status === 'completed').length,
      in_progress: courses.filter((c) => c.status === 'in_progress').length,
      not_started: courses.filter((c) => c.status === 'not_started').length,
    };
  }, [courses]);

  const completionPct =
    counts.all > 0 ? Math.round((counts.completed / counts.all) * 100) : 0;

  const filteredCourses = useMemo(() => {
    if (statusFilter === 'all') return courses;
    return courses.filter((c) => c.status === statusFilter);
  }, [courses, statusFilter]);

  const filteredAchievements = useMemo(() => {
    if (achievementCategory === 'All') return ACHIEVEMENTS;
    return ACHIEVEMENTS.filter((a) => a.category === achievementCategory);
  }, [achievementCategory]);

  const cycleStatus = (id: string) => {
    setCourses((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: STATUS_META[item.status].next }
          : item
      )
    );
  };

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const added: CertificationItem = {
      id: `custom_${Date.now()}`,
      title: newTitle.trim(),
      issuer: newIssuer.trim() || 'Self-Paced',
      category: newCategory.trim() || 'Learning',
      status: newStatus,
      isCustom: true,
    };
    setCourses((prev) => [added, ...prev]);
    setNewTitle('');
    setNewIssuer('');
    setNewStatus('in_progress');
    setShowAddForm(false);
    setStatusFilter('all');
  };

  const handleDeleteCourse = (id: string) => {
    setCourses((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section id="credentials" className="border-b border-[#161e2b] bg-[#0b0f16] py-20 sm:py-24">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 transition-all duration-500 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left column: Education + Languages */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#eef2f7]">
              Education
            </h2>

            <div className="mt-8 divide-y divide-[#1a2434] border-t border-b border-[#1a2434]">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="py-6 space-y-1.5">
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="font-mono tabular-nums text-teal-300">{edu.period}</span>
                    <span className="font-mono tabular-nums text-violet-300">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#eef2f7]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-[#94a3b8]">{edu.institution}</p>
                  {edu.note && (
                    <p className="pt-0.5 text-xs font-medium text-teal-300/90">
                      {edu.note}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="font-display text-sm font-semibold text-[#eef2f7]">
                Languages
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">
                {LANGUAGES.join(' · ')}
              </p>
            </div>
          </div>

          {/* Right column: LinkedIn-aligned sections + Certifications Progress Tracker */}
          <div className="lg:col-span-7">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#eef2f7]">
                  Credentials
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Credentials, publications, awards, and volunteering"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-[#1c2636] bg-[#0d121c] p-1 w-fit"
              >
                {TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => onTabChange(tab.id)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        isActive
                          ? 'bg-violet-400/20 text-violet-200'
                          : 'text-[#8b9cb5] hover:text-[#eef2f7]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 border-t border-[#1a2434] animate-panel-in" key={activeTab}>
              {activeTab === 'certifications' && (
                <div className="pt-5 space-y-5">
                  {/* Live Progress Summary Bar */}
                  <div className="rounded-xl border border-[#1f2937] bg-[#0d131e] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="text-xs font-medium text-[#cbd5e1]">
                          Course &amp; Certification Progress
                        </p>
                        <p className="font-mono text-xs tabular-nums text-[#8b9cb5]">
                          {counts.completed} of {counts.all} completed · {completionPct}%
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowAddForm((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#28364d] px-3 py-1.5 text-xs font-medium text-[#e2e8f0] hover:border-teal-400/50 hover:text-teal-200 transition-colors whitespace-nowrap"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>{showAddForm ? 'Close' : 'Add Course'}</span>
                      </button>
                    </div>

                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1a2434]">
                      <div
                        className="h-full origin-left rounded-full bg-gradient-to-r from-teal-400 via-cyan-300 to-violet-400 transition-transform duration-300"
                        style={{ transform: `scaleX(${completionPct / 100})` }}
                      />
                    </div>

                    {/* Filter chips with live counts */}
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      {(
                        [
                          { id: 'all', label: `All (${counts.all})` },
                          { id: 'completed', label: `Completed (${counts.completed})` },
                          { id: 'in_progress', label: `In Progress (${counts.in_progress})` },
                          { id: 'not_started', label: `Not Started (${counts.not_started})` },
                        ] as const
                      ).map((chip) => (
                        <button
                          key={chip.id}
                          type="button"
                          onClick={() => setStatusFilter(chip.id)}
                          className={`rounded-md px-2.5 py-1 font-medium tabular-nums transition-colors ${
                            statusFilter === chip.id
                              ? 'bg-teal-400/15 text-teal-200'
                              : 'text-[#8b9cb5] hover:text-[#eef2f7]'
                          }`}
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Inline Add Course / Certification Form */}
                  {showAddForm && (
                    <form
                      onSubmit={handleAddCourse}
                      className="animate-panel-in rounded-xl border border-[#243247] bg-[#0f1623] p-4 space-y-3"
                    >
                      <p className="text-xs font-medium text-[#e2e8f0]">
                        Track a new certification or course (saved locally)
                      </p>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          type="text"
                          required
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="Course or certification title"
                          className="w-full rounded-lg border border-[#223045] bg-[#090d14] px-3 py-2 text-sm text-[#eef2f7] placeholder:text-[#5c6d85] focus:border-teal-400 focus:outline-none"
                        />
                        <input
                          type="text"
                          value={newIssuer}
                          onChange={(e) => setNewIssuer(e.target.value)}
                          placeholder="Platform / issuer (e.g., AWS, Coursera)"
                          className="w-full rounded-lg border border-[#223045] bg-[#090d14] px-3 py-2 text-sm text-[#eef2f7] placeholder:text-[#5c6d85] focus:border-teal-400 focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <input
                          type="text"
                          value={newCategory}
                          onChange={(e) => setNewCategory(e.target.value)}
                          placeholder="Topic (e.g., Cloud, Security)"
                          className="flex-1 min-w-[140px] rounded-lg border border-[#223045] bg-[#090d14] px-3 py-2 text-sm text-[#eef2f7] placeholder:text-[#5c6d85] focus:border-teal-400 focus:outline-none"
                        />
                        <select
                          value={newStatus}
                          onChange={(e) => setNewStatus(e.target.value as CourseStatus)}
                          aria-label="Course status"
                          className="rounded-lg border border-[#223045] bg-[#090d14] px-3 py-2 text-sm text-[#eef2f7] focus:border-teal-400 focus:outline-none"
                        >
                          <option value="in_progress">In Progress</option>
                          <option value="not_started">Not Started</option>
                          <option value="completed">Completed</option>
                        </select>
                        <button
                          type="submit"
                          className="rounded-lg bg-teal-400 px-4 py-2 text-xs font-semibold text-[#061214] hover:bg-cyan-300 transition-colors whitespace-nowrap"
                        >
                          Save Course
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Course & Certification List */}
                  <ul className="divide-y divide-[#172030]">
                    {filteredCourses.map((cert) => {
                      const meta = STATUS_META[cert.status];
                      return (
                        <li
                          key={cert.id}
                          className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0">
                            <p className="text-[15px] font-medium text-[#e2e8f0]">
                              {cert.title}
                            </p>
                            <p className="mt-0.5 text-xs text-[#7f90a8]">
                              {cert.issuer} · {cert.category}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => cycleStatus(cert.id)}
                              title="Click to cycle status: Completed → In Progress → Not Started"
                              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-opacity hover:opacity-85 ${meta.borderClass} ${meta.textClass}`}
                            >
                              <StatusIcon status={cert.status} />
                              <span>{meta.label}</span>
                            </button>

                            {cert.isCustom && (
                              <button
                                type="button"
                                aria-label={`Remove ${cert.title}`}
                                onClick={() => handleDeleteCourse(cert.id)}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#7f90a8] hover:bg-red-500/10 hover:text-red-300 transition-colors"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {filteredCourses.length === 0 && (
                    <div className="rounded-xl border border-[#1a2434] bg-[#0c111a] p-6 text-center text-sm text-[#8b9cb5]">
                      No courses marked as{' '}
                      <span className="text-[#eef2f7] font-medium">
                        {statusFilter === 'in_progress'
                          ? 'In Progress'
                          : statusFilter === 'not_started'
                          ? 'Not Started'
                          : 'Completed'}
                      </span>{' '}
                      yet. Click any status badge to update it or add a new course above.
                    </div>
                  )}

                  <p className="text-xs text-[#6f7f96]">
                    Tip: Click any status badge to toggle between Completed, In Progress, and Not Started. Changes save automatically in your browser.
                  </p>
                </div>
              )}

              {activeTab === 'publications' && (
                <div className="divide-y divide-[#172030]">
                  {PUBLICATIONS.map((pub) => (
                    <article key={pub.title} className="py-6 space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono tabular-nums text-cyan-300">
                          {pub.date} · {pub.publisher}
                        </span>
                        {pub.featured && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 text-[11px] font-medium text-amber-200">
                            <Crown className="h-3 w-3 shrink-0 text-amber-400 fill-amber-400/20" />
                            <span>Featured</span>
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#eef2f7]">
                        {pub.url ? (
                          <a
                            href={pub.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-teal-300 transition-colors"
                          >
                            {pub.title}
                          </a>
                        ) : (
                          pub.title
                        )}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#94a3b8]">{pub.summary}</p>
                      {pub.url && (
                        <a
                          href={pub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-cyan-300 hover:text-teal-200 transition-colors"
                        >
                          <span>Read on Medium</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </article>
                  ))}
                  <p className="pt-5 text-xs text-[#6f7f96]">
                    Additional publications from LinkedIn can be added here once their titles and links are shared.
                  </p>
                </div>
              )}

              {activeTab === 'awards' && (
                <div className="pt-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {ACHIEVEMENT_CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setAchievementCategory(cat)}
                        className={`rounded-md px-2.5 py-1 font-medium whitespace-nowrap transition-colors ${
                          achievementCategory === cat
                            ? 'bg-teal-400/15 text-teal-200'
                            : 'text-[#8b9cb5] hover:text-[#eef2f7]'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  <ul className="divide-y divide-[#172030]">
                    {filteredAchievements.map((award) => (
                      <li key={award.title} className="py-5 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-medium text-cyan-300">{award.category}</span>
                          <span className="font-mono tabular-nums text-[#7f90a8]">
                            {award.year}
                          </span>
                        </div>
                        <h3 className="flex items-center gap-2 font-display text-[17px] font-semibold text-[#eef2f7]">
                          {award.notable && (
                            <Crown
                              aria-label="Notable achievement"
                              className="h-4 w-4 shrink-0 text-amber-400 fill-amber-400/20"
                            />
                          )}
                          <span>{award.title}</span>
                        </h3>
                        <p className="text-sm leading-relaxed text-[#94a3b8]">
                          {award.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'organizations' && (
                <div className="divide-y divide-[#172030]">
                  {LEADERSHIP.map((item) => (
                    <article key={item.role} className="py-5 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="text-teal-300 font-medium">
                          {item.organization} · {item.kind}
                        </span>
                        <span className="font-mono tabular-nums text-[#7f90a8]">{item.period}</span>
                      </div>
                      <h3 className="font-display text-lg font-medium text-[#eef2f7]">
                        {item.role}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#94a3b8]">{item.description}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
