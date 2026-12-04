'use client';

import React from 'react';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { Reveal } from '@/components/ui/MotionPrimitives';

export function SkillsSection() {
  const { skillsSection } = PORTFOLIO_CONTENT;

  return (
    <section
      id="skills"
      className="border-t-2 border-gray-900/10 bg-surface-muted px-4 py-16 sm:px-8 lg:px-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {skillsSection.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-gray-600">
            {skillsSection.subtitle}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {skillsSection.items.map((skill) => (
              <div
                key={skill.name}
                className="inline-flex items-center gap-2.5 rounded-2xl border-2 border-gray-900 bg-white px-4 py-2.5 font-display text-sm font-semibold text-gray-900 shadow-brutal-sm transition hover:-translate-y-0.5 hover:shadow-brutal"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-gray-900/20"
                  style={{ backgroundColor: skill.accentColor ?? '#2563EB' }}
                  aria-hidden="true"
                />
                <span>{skill.name}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
