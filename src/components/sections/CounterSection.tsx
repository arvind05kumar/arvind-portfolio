'use client';

import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { Reveal } from '@/components/ui/MotionPrimitives';

interface TimeParts {
  years: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeElapsed(startIso: string): TimeParts {
  const start = new Date(startIso).getTime();
  const now = Date.now();
  const diffSec = Math.max(0, Math.floor((now - start) / 1000));

  const secInYear = 365 * 24 * 60 * 60;
  const years = Math.floor(diffSec / secInYear);
  const remAfterYears = diffSec % secInYear;
  const days = Math.floor(remAfterYears / (24 * 60 * 60));
  const hours = Math.floor((remAfterYears % (24 * 60 * 60)) / 3600);
  const minutes = Math.floor((remAfterYears % 3600) / 60);
  const seconds = remAfterYears % 60;

  return { years, days, hours, minutes, seconds };
}

function pad2(n: number) {
  return n < 10 ? `0${n}` : String(n);
}

export function CounterSection() {
  const { counterWidget, meta } = PORTFOLIO_CONTENT;
  const [elapsed, setElapsed] = useState<TimeParts | null>(null);
  const [localTime, setLocalTime] = useState<string>('');

  useEffect(() => {
    const startIso = meta.codingStartDate || '2024-06-01T00:00:00+05:30';

    const tick = () => {
      setElapsed(computeElapsed(startIso));
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime('');
      }
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [meta.codingStartDate]);

  const blocks = [
    { label: 'YEARS', value: elapsed ? pad2(elapsed.years) : '--' },
    { label: 'DAYS', value: elapsed ? String(elapsed.days) : '---' },
    { label: 'HOURS', value: elapsed ? pad2(elapsed.hours) : '--' },
    { label: 'MINS', value: elapsed ? pad2(elapsed.minutes) : '--' },
    { label: 'SECS', value: elapsed ? pad2(elapsed.seconds) : '--' },
  ];

  return (
    <section
      aria-label="Coding journey live counter and availability"
      className="border-y-2 border-gray-900/10 bg-surface-muted px-4 py-16 sm:px-8 lg:px-16 lg:py-20"
    >
      <div className="mx-auto max-w-4xl text-center">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gray-500">
            {counterWidget.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            {counterWidget.headingPrefix}{' '}
            <span className="text-brand">{counterWidget.headingHighlight}</span>
          </h2>
          <p className="mt-3 text-base text-gray-600">{counterWidget.subtitle}</p>

          {/* Reference-style Pill Timer Container with soft pulse */}
          <div className="mt-8 inline-block max-w-full timer-pulse">
            <div className="flex items-center justify-center gap-3 rounded-full border-2 border-gray-900 bg-white px-4 py-3.5 shadow-brutal sm:gap-7 sm:px-10 sm:py-5">
              {blocks.map((block) => (
                <div key={block.label} className="min-w-[44px] sm:min-w-[54px] text-center">
                  <div className="tabular-nums font-display text-2xl font-bold text-brand sm:text-4xl">
                    {block.value}
                  </div>
                  <div className="mt-0.5 text-[9px] sm:text-[10px] font-bold tracking-[0.12em] text-gray-500">
                    {block.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Local Time & Freelance Status */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-gray-600">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              Currently available for freelance & internships
            </span>
            {localTime && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-3.5 py-1.5 tabular-nums">
                <Clock className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                Patna, India · {localTime}
              </span>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
