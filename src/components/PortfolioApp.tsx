'use client';

import React, { useEffect, useState } from 'react';
import { GitHubRepo } from '@/lib/github';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { MarqueeBanner } from '@/components/sections/MarqueeBanner';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { FeatureChipsSection } from '@/components/sections/FeatureChipsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { CounterSection } from '@/components/sections/CounterSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ResumeModal } from '@/components/ui/ResumeModal';
import { CommandPalette } from '@/components/ui/CommandPalette';

interface PortfolioAppProps {
  githubRepos: GitHubRepo[];
}

export function PortfolioApp({ githubRepos }: PortfolioAppProps) {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <ScrollProgress />
      <Navbar
        onOpenCommandPalette={() => setPaletteOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main id="main-content">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <MarqueeBanner />
        <ProjectsSection githubRepos={githubRepos} />
        <FeatureChipsSection />
        <ExperienceSection />
        <CounterSection />
        <ContactSection />
        <FaqSection />
        <SkillsSection />
      </main>

      <Footer />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
      />
    </>
  );
}
