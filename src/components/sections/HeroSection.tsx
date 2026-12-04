'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/content';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { hero } = PORTFOLIO_CONTENT;
  const prefersReduced = useReducedMotion();

  const itemVariants = {
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: prefersReduced
        ? { duration: 0 }
        : { duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section
      id="hero"
      className="relative bg-white px-4 pt-28 pb-16 sm:px-8 lg:px-16 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Content */}
        <div className="lg:col-span-6">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="mb-5 flex flex-wrap items-center gap-2.5"
          >
            {hero.badges.map((badge) => (
              <span
                key={badge.text}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
                  badge.variant === 'accent'
                    ? 'bg-brand text-white shadow-brutal-sm border border-gray-900'
                    : 'border border-gray-300 bg-surface-muted text-gray-900'
                }`}
              >
                {badge.variant === 'accent' && (
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" aria-hidden="true" />
                )}
                {badge.text}
              </span>
            ))}
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="font-display text-5xl font-bold leading-[1.08] tracking-tight text-gray-900 sm:text-6xl lg:text-7xl"
          >
            <span className="block">{hero.headingLine1}</span>
            <span className="block text-brand">{hero.headingLine2}</span>
          </motion.h1>

          <motion.div
            custom={2}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="mt-6 space-y-4 text-base leading-relaxed text-gray-700 sm:text-lg max-w-xl"
          >
            {hero.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </motion.div>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href={hero.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-full border-2 border-gray-900 bg-brand px-7 py-3 font-display text-base font-semibold text-white shadow-brutal transition hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-brutal-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:text-lg"
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-full border-2 border-gray-900 bg-white px-7 py-3 font-display text-base font-semibold text-gray-900 shadow-brutal transition hover:-translate-y-0.5 hover:bg-gray-50 hover:shadow-brutal-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 sm:text-lg"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{hero.secondaryCta.label}</span>
            </button>
          </motion.div>
        </div>

        {/* Right Circular Portrait + Floating Location Badge */}
        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={itemVariants}
          className="relative flex justify-center lg:col-span-6"
        >
          <div className="relative w-fit">
            <div className="group relative h-72 w-72 sm:h-80 sm:w-80 lg:h-[410px] lg:w-[410px] overflow-hidden rounded-full border-[3px] border-gray-900 bg-gray-950 shadow-brutal-lg transition-transform duration-300 hover:scale-[1.02]">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 640px) 288px, (max-width: 1024px) 320px, 410px"
                className="object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            {/* Floating Location Tag */}
            <div className="absolute -bottom-2 right-0 sm:bottom-2 sm:-right-2 z-10 flex items-center gap-2.5 rounded-2xl border-2 border-gray-900 bg-white px-4 py-2.5 shadow-brutal -rotate-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-light text-brand">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-sm font-bold leading-tight text-gray-900 sm:text-base">
                  {hero.floatingTagTitle}
                </p>
                <p className="text-xs text-gray-600">{hero.floatingTagSubtitle}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
