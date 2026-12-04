'use client';

import React from 'react';
import { PORTFOLIO_CONTENT } from '@/data/content';

export function MarqueeBanner() {
  const { skillsSection } = PORTFOLIO_CONTENT;
  const marqueeChunks = Array.from({ length: 6 }, () => skillsSection.marqueeText);

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y-2 border-gray-900 bg-gray-900 py-3.5 text-white"
    >
      <div className="marquee-track">
        <div className="flex items-center whitespace-nowrap font-display text-base font-bold tracking-wide sm:text-lg">
          {marqueeChunks.map((text, idx) => (
            <span key={`a-${idx}`} className="mx-4 text-gray-100">
              {text}
            </span>
          ))}
        </div>
        <div className="flex items-center whitespace-nowrap font-display text-base font-bold tracking-wide sm:text-lg">
          {marqueeChunks.map((text, idx) => (
            <span key={`b-${idx}`} className="mx-4 text-gray-100">
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
