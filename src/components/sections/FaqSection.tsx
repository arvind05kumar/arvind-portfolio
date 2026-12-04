'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { Reveal } from '@/components/ui/MotionPrimitives';

export function FaqSection() {
  const { faq } = PORTFOLIO_CONTENT;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white px-4 py-16 sm:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
            {faq.headingTop}
          </h2>
          <div className="mt-2 inline-block -rotate-2 rounded-full border-2 border-gray-900 bg-brand px-6 py-1.5 font-display text-2xl font-bold text-white shadow-brutal-sm sm:text-3xl">
            {faq.headingHighlight}
          </div>
        </Reveal>

        {/* Reference Folder-Tab Accordion Stack */}
        <div className="mt-14 space-y-7">
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={item.question} delay={Math.min(idx * 0.04, 0.2)}>
                <div className="relative pt-3">
                  {/* Folder Tab Notch */}
                  <div
                    aria-hidden="true"
                    className={`faq-tab-notch transition-colors ${
                      isOpen ? 'bg-brand' : 'bg-surface-muted'
                    }`}
                  />

                  <div
                    className={`relative rounded-[18px] border-2 border-gray-900 transition-colors duration-200 shadow-brutal ${
                      isOpen ? 'bg-brand text-white' : 'bg-white text-gray-900'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      id={`faq-trigger-${idx}`}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-900 rounded-[16px]"
                    >
                      <span className="font-display text-base font-bold sm:text-lg">
                        {item.question}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-gray-900 transition-colors ${
                          isOpen ? 'bg-white text-gray-900' : 'bg-brand text-white'
                        }`}
                      >
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${idx}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${idx}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mx-3 mb-3 rounded-xl border-2 border-gray-900 bg-white px-4 py-3.5 text-sm leading-relaxed text-gray-700 sm:mx-4 sm:mb-4 sm:px-5 sm:text-base">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
