'use client';

import React, { useState } from 'react';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { PORTFOLIO_CONTENT, TimelineItem } from '@/data/content';
import { Reveal } from '@/components/ui/MotionPrimitives';

interface TimelineColumnProps {
  title: string;
  type: 'experience' | 'education';
  items: TimelineItem[];
}

function TimelineColumn({ title, type, items }: TimelineColumnProps) {
  const isExperience = type === 'experience';

  return (
    <div>
      <div className="mb-6 flex items-center gap-3">
        <span
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-gray-900 shadow-brutal-sm ${
            isExperience ? 'bg-brand text-white' : 'bg-surface-muted text-gray-900'
          }`}
        >
          {isExperience ? (
            <Briefcase className="h-4 w-4" aria-hidden="true" />
          ) : (
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
        <h3 className="font-display text-2xl font-bold text-gray-900">{title}</h3>
      </div>

      <div className="relative pl-6 sm:pl-8">
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2.5 sm:left-3 w-0.5 bg-gray-900/20"
        />

        <div className="space-y-5">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={Math.min(idx * 0.05, 0.2)}>
              <div className="relative">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] sm:-left-[28px] top-5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gray-900 ${
                    isExperience ? 'bg-brand text-white' : 'bg-white text-gray-900'
                  }`}
                >
                  {isExperience ? (
                    <Briefcase className="h-2.5 w-2.5" />
                  ) : (
                    <GraduationCap className="h-2.5 w-2.5" />
                  )}
                </span>

                <div className="rounded-2xl border-2 border-gray-900 bg-white p-5 shadow-brutal-sm transition hover:-translate-y-0.5 hover:shadow-brutal">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                          isExperience
                            ? 'bg-brand-light text-brand'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {isExperience ? 'Experience' : 'Education'}
                      </span>
                      <h4 className="mt-2 font-display text-lg font-bold text-gray-900 sm:text-xl">
                        {item.organization}
                      </h4>
                      <p className="text-sm font-medium text-gray-700">{item.roleOrDegree}</p>
                    </div>

                    <div className="flex flex-col items-start sm:items-end gap-1">
                      <span className="rounded-full border border-gray-300 bg-surface-muted px-3 py-1 text-xs font-semibold text-gray-800">
                        {item.period}
                      </span>
                      {item.metric && (
                        <span className="text-xs font-bold text-brand">{item.metric}</span>
                      )}
                    </div>
                  </div>

                  {item.highlights.length > 0 && (
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-gray-600 list-disc pl-4">
                      {item.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const { timeline } = PORTFOLIO_CONTENT;
  const [filter, setFilter] = useState<'all' | 'experience' | 'education'>('all');

  const experienceItems = timeline.items.filter((i) => i.type === 'experience');
  const educationItems = timeline.items.filter((i) => i.type === 'education');

  return (
    <section id="experience" className="bg-white px-4 py-16 sm:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gray-500">
            Journey & Credentials
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            {timeline.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 sm:text-lg">
            {timeline.subtitle}
          </p>

          {/* Filter pills */}
          <div className="mt-7 inline-flex rounded-full border-2 border-gray-900 bg-surface-muted p-1">
            {(
              [
                { id: 'all', label: 'Side by Side' },
                { id: 'experience', label: 'Experience' },
                { id: 'education', label: 'Education' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 font-display text-xs font-semibold transition sm:text-sm ${
                  filter === tab.id
                    ? 'bg-brand text-white shadow-sm'
                    : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Parallel Experience & Education Columns */}
        {filter === 'all' ? (
          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
            <TimelineColumn title="Experience" type="experience" items={experienceItems} />
            <TimelineColumn title="Education" type="education" items={educationItems} />
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-3xl">
            <TimelineColumn
              title={filter === 'experience' ? 'Experience' : 'Education'}
              type={filter}
              items={filter === 'experience' ? experienceItems : educationItems}
            />
          </div>
        )}

        {/* Achievements & Certifications */}
        <Reveal className="mt-16">
          <div className="rounded-3xl border-2 border-gray-900 bg-surface-muted p-6 sm:p-8 shadow-brutal">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-gray-900 bg-brand text-white">
                <Award className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl font-bold text-gray-900">
                Achievements & Certifications
              </h3>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {timeline.achievements.map((ach) => (
                <div
                  key={ach.title}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-gray-200 bg-white px-4 py-3.5 shadow-sm"
                >
                  <div>
                    <p className="font-display text-sm font-bold text-gray-900">{ach.title}</p>
                    <p className="mt-0.5 text-xs text-gray-600">{ach.issuer}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-brand-light px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand">
                    {ach.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
