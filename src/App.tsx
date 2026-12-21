/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { AngularBlueprintModal } from './components/AngularBlueprintModal';
import { ContactFooter } from './components/ContactFooter';
import {
  CredentialsSection,
  CredentialTab,
} from './components/CredentialsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { FeaturedSection } from './components/FeaturedSection';
import { HeroSection } from './components/HeroSection';
import { InterestsSection } from './components/InterestsSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import {
  FeaturedSpotlightItem,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  ProjectMediaItem,
} from './data/portfolio';
import {
  deleteMediaItem,
  loadAllMedia,
  saveExternalMedia,
  saveUploadedMedia,
} from './utils/mediaStore';

export default function App() {
  const [mediaList, setMediaList] = useState<ProjectMediaItem[]>([]);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [openProjectUploader, setOpenProjectUploader] = useState(false);
  const [activeProjectCategory, setActiveProjectCategory] =
    useState<ProjectCategory>('All');
  const [activeCredentialTab, setActiveCredentialTab] =
    useState<CredentialTab>('certifications');
  const [showResume, setShowResume] = useState(false);
  const [showAngularGuide, setShowAngularGuide] = useState(false);

  useEffect(() => {
    let active = true;
    loadAllMedia().then((items) => {
      if (active) {
        setMediaList(items);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const mediaByProject = useMemo(() => {
    const map: Record<string, ProjectMediaItem[]> = {};
    for (const item of mediaList) {
      if (!map[item.projectId]) map[item.projectId] = [];
      map[item.projectId].push(item);
    }
    return map;
  }, [mediaList]);

  const handleSelectProject = (project: ProjectItem, startWithUpload = false) => {
    setOpenProjectUploader(startWithUpload);
    setSelectedProject(project);
  };

  const handleJumpToCategory = (category: ProjectCategory) => {
    setActiveProjectCategory(category);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectSpotlight = (item: FeaturedSpotlightItem) => {
    if (item.actionType === 'resume') {
      setShowResume(true);
      return;
    }
    if (item.actionType === 'publication') {
      setActiveCredentialTab('publications');
      document.getElementById('credentials')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (item.actionType === 'project' && item.targetId) {
      const target = PROJECTS.find((p) => p.id === item.targetId);
      if (target) {
        handleSelectProject(target, false);
      }
    }
  };

  const handleUploadFiles = async (
    projectId: string,
    files: FileList,
    caption?: string
  ) => {
    const added: ProjectMediaItem[] = [];
    for (const file of Array.from(files)) {
      if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
        continue;
      }
      const saved = await saveUploadedMedia(projectId, file, undefined, caption);
      added.push(saved);
    }
    if (added.length === 0) {
      throw new Error('No supported image or video files selected.');
    }
    setMediaList((prev) => [...prev, ...added]);
  };

  const handleAddExternalUrl = async (
    projectId: string,
    url: string,
    title: string,
    caption?: string
  ) => {
    const saved = await saveExternalMedia(projectId, url, title, caption);
    setMediaList((prev) => [...prev, saved]);
  };

  const handleDeleteMedia = async (item: ProjectMediaItem) => {
    await deleteMediaItem(item.id);
    if (item.isLocalUpload && item.src.startsWith('blob:')) {
      URL.revokeObjectURL(item.src);
    }
    setMediaList((prev) => prev.filter((m) => m.id !== item.id));
  };

  return (
    <div className="min-h-screen bg-[#07090d] text-[#eef2f7]">
      <Navbar />

      <main>
        <HeroSection
          onOpenResume={() => setShowResume(true)}
          onJumpToCategory={handleJumpToCategory}
        />
        <FeaturedSection onSelectSpotlight={handleSelectSpotlight} />
        <ExperienceSection />
        <ProjectsSection
          activeCategory={activeProjectCategory}
          onCategoryChange={setActiveProjectCategory}
          mediaByProject={mediaByProject}
          onSelectProject={handleSelectProject}
        />
        <SkillsSection />
        <InterestsSection />
        <CredentialsSection
          activeTab={activeCredentialTab}
          onTabChange={setActiveCredentialTab}
        />
      </main>

      <ContactFooter
        onOpenResume={() => setShowResume(true)}
        onOpenAngularGuide={() => setShowAngularGuide(true)}
      />

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          mediaItems={[
            ...(selectedProject.defaultMedia || []),
            ...(mediaByProject[selectedProject.id] || []),
          ]}
          initialShowUpload={openProjectUploader}
          onClose={() => {
            setSelectedProject(null);
            setOpenProjectUploader(false);
          }}
          onUploadFiles={handleUploadFiles}
          onAddExternalUrl={handleAddExternalUrl}
          onDeleteMedia={handleDeleteMedia}
        />
      )}

      {showResume && <ResumeModal onClose={() => setShowResume(false)} />}

      {showAngularGuide && (
        <AngularBlueprintModal onClose={() => setShowAngularGuide(false)} />
      )}
    </div>
  );
}
