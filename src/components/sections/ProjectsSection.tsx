'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ExternalLink, GitFork, Star } from 'lucide-react';
import { PORTFOLIO_CONTENT, ProjectItem } from '@/data/content';
import { GitHubRepo } from '@/lib/github';
import { Reveal } from '@/components/ui/MotionPrimitives';
import { GithubIcon } from '@/components/ui/BrandIcons';

interface ProjectsSectionProps {
  githubRepos: GitHubRepo[];
}

const CATEGORIES = ['All', 'AI & GenAI', 'Full Stack', 'IoT & Mobile', 'Gamification'] as const;

export function ProjectsSection({ githubRepos }: ProjectsSectionProps) {
  const { projectsSection } = PORTFOLIO_CONTENT;
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filteredProjects = useMemo<ProjectItem[]>(() => {
    if (selectedCategory === 'All') return projectsSection.items;
    return projectsSection.items.filter((p) => p.category === selectedCategory);
  }, [projectsSection.items, selectedCategory]);

  return (
    <section id="projects" className="bg-white px-4 py-16 sm:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Centered Header matching reference "Past Speakers" */}
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gray-500">
            {projectsSection.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            {projectsSection.headingPrefix}{' '}
            <span className="inline-block -rotate-2 rounded-full border-2 border-gray-900 bg-brand px-5 py-1 text-white shadow-brutal-sm">
              {projectsSection.headingHighlight}
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-gray-600 sm:text-lg">
            {projectsSection.subtitle}
          </p>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border-2 px-4 py-1.5 font-display text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                    active
                      ? 'border-gray-900 bg-gray-900 text-white shadow-brutal-sm'
                      : 'border-gray-300 bg-surface-muted text-gray-700 hover:border-gray-900 hover:text-gray-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* 4-column Responsive Card Grid + End CTA Card */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={Math.min(idx * 0.04, 0.2)}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-gray-900 bg-white shadow-brutal transition-all duration-200 hover:-translate-y-1 hover:shadow-brutal-md">
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b-2 border-gray-900 bg-surface-muted">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-light to-gray-100 px-4 text-center">
                      <span className="font-display text-lg font-bold text-brand">
                        {project.title}
                      </span>
                    </div>
                  )}
                  {project.date && (
                    <span className="absolute top-2.5 right-2.5 rounded-full border border-gray-900 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-gray-900">
                      {project.date}
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-bold text-gray-900">{project.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-600">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-gray-200 bg-surface-muted px-2.5 py-0.5 text-[11px] font-medium text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-auto flex items-center gap-2 pt-5">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-gray-900 bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-900 transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border-2 border-gray-900 bg-brand px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}

          {/* "And many more!" End Card mirroring reference */}
          <Reveal delay={0.16}>
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl border-2 border-gray-900 bg-brand p-6 text-center text-white shadow-brutal transition-all duration-200 hover:-translate-y-1 hover:shadow-brutal-md">
              <p className="font-display text-2xl font-bold">And many more!</p>
              <p className="mt-2 text-sm text-blue-100">
                Explore experiments, hackathon builds, and open-source repositories on GitHub.
              </p>
              <a
                href={projectsSection.githubAllUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-gray-900 bg-white px-5 py-2.5 font-display text-sm font-semibold text-gray-900 shadow-brutal-sm transition hover:-translate-y-0.5 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>View all on GitHub</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Live GitHub Repos Strip */}
        {githubRepos.length > 0 && (
          <Reveal className="mt-14">
            <div className="rounded-3xl border-2 border-gray-900 bg-surface-muted p-6 sm:p-8 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-gray-900 bg-white text-gray-900">
                    <GithubIcon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-gray-900">
                      Live GitHub Repositories
                    </h3>
                    <p className="text-xs text-gray-600">
                      Synced directly from @{PORTFOLIO_CONTENT.meta.githubUsername}
                    </p>
                  </div>
                </div>
                <a
                  href={projectsSection.githubAllUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-brand hover:underline underline-offset-4"
                >
                  github.com/{PORTFOLIO_CONTENT.meta.githubUsername} →
                </a>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {githubRepos.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-gray-900 hover:shadow-brutal-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-gray-900 group-hover:text-brand truncate">
                          {repo.name}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-gray-400 group-hover:text-brand" />
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-xs text-gray-600">
                        {repo.description || 'Repository on GitHub'}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center gap-4 text-[11px] font-medium text-gray-500">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1">
                          <span className="h-2 w-2 rounded-full bg-brand" aria-hidden="true" />
                          {repo.language}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" aria-hidden="true" />
                        {repo.forks_count}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
