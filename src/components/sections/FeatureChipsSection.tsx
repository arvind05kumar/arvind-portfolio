'use client';

import React from 'react';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { Reveal } from '@/components/ui/MotionPrimitives';

export function FeatureChipsSection() {
  return (
    <section
      aria-label="Core capabilities"
      className="bg-white px-4 pb-16 sm:px-8 lg:px-16 lg:pb-20"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PORTFOLIO_CONTENT.features.map((chip) => (
              <div
                key={chip.title}
                className="flex items-center gap-3 rounded-2xl border-2 border-gray-900 bg-white px-4 py-3.5 shadow-brutal-sm transition hover:-translate-y-0.5 hover:shadow-brutal"
              >
                <span className="text-2xl leading-none" aria-hidden="true">
                  {chip.emoji}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-gray-900">{chip.title}</p>
                  <p className="text-xs text-gray-600">{chip.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
