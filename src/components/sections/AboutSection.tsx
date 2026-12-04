'use client';

import React from 'react';
import Image from 'next/image';
import { Quote } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { AnimatedCounter, Reveal } from '@/components/ui/MotionPrimitives';

export function AboutSection() {
  const { about } = PORTFOLIO_CONTENT;

  return (
    <section
      id="about"
      className="border-y-2 border-gray-900/10 bg-surface-muted px-4 py-16 sm:px-8 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Photo & Quote Column */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start gap-6">
              <div className="group relative w-full overflow-hidden rounded-3xl border-[3px] border-gray-900 bg-white shadow-brutal-md transition-transform duration-300 hover:-translate-y-0.5">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={about.avatarImage}
                    alt={about.avatarAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <blockquote className="relative w-full rounded-2xl border-2 border-gray-900 bg-white p-5 shadow-brutal-sm">
                <Quote className="mb-2 h-5 w-5 text-brand" aria-hidden="true" />
                <p className="font-display text-base font-semibold leading-snug text-gray-900 sm:text-lg">
                  &ldquo;{about.quote}&rdquo;
                </p>
              </blockquote>
            </div>

            {/* Bio & Animated Stats Column */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center rounded-full border-2 border-gray-900 bg-brand-light px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand">
                Who I Am
              </div>

              <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                {about.heading}
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-gray-700 sm:text-lg">
                {about.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {/* Animated Quick-Stat Chips */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {about.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border-2 border-gray-900 bg-white px-5 py-4 shadow-brutal-sm transition hover:-translate-y-0.5 hover:shadow-brutal"
                  >
                    <p className="font-display text-3xl font-bold text-brand sm:text-4xl">
                      <AnimatedCounter
                        target={stat.value}
                        suffix={stat.suffix}
                        padZero={stat.padZero}
                      />
                    </p>
                    <p className="mt-1 text-sm font-medium text-gray-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
