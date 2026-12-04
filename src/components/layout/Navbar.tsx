'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Menu, X } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { useActiveSection } from '@/hooks/useActiveSection';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onOpenResume: () => void;
}

export function Navbar({ onOpenCommandPalette, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const sectionIds = PORTFOLIO_CONTENT.nav.links.map((l) => l.sectionId);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled
            ? 'border-b-2 border-gray-900/10 bg-white/95 py-2.5 shadow-sm backdrop-blur-md'
            : 'border-b border-gray-900/10 bg-white/85 py-3.5 backdrop-blur-md'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12"
        >
          {/* Wordmark */}
          <a
            href="#hero"
            className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg px-1"
          >
            <span>
              {PORTFOLIO_CONTENT.meta.wordmark.replace('.', '')}
              <span className="text-brand">.</span>
            </span>
            <span className="hidden sm:inline-flex items-center rounded-full border border-gray-900 bg-gray-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
              2026
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <ul className="flex items-center gap-5 lg:gap-7">
              {PORTFOLIO_CONTENT.nav.links.map((link) => {
                const isActive = activeSection === link.sectionId;
                return (
                  <li key={link.sectionId}>
                    <a
                      href={link.href}
                      className={`relative py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded ${
                        isActive ? 'text-brand font-semibold' : 'text-gray-700 hover:text-gray-900'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-dot"
                          className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-brand"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open command palette (Ctrl+K)"
                title="Command Palette (Ctrl/Cmd + K)"
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-surface-muted px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:border-gray-900 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                <Command className="h-3.5 w-3.5" aria-hidden="true" />
                <span>K</span>
              </button>

              <a
                href={PORTFOLIO_CONTENT.nav.ctaHref}
                className="inline-flex items-center justify-center rounded-full border-2 border-gray-900 bg-brand px-5 py-2 font-display text-sm font-semibold text-white shadow-brutal-sm transition hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-brutal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                {PORTFOLIO_CONTENT.nav.ctaLabel}
              </a>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-surface-muted text-gray-700"
            >
              <Command className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-gray-900 bg-white text-gray-900 shadow-brutal-sm"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen White Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-white px-6 py-6 md:hidden"
          >
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <span className="font-display text-2xl font-bold text-gray-900">
                {PORTFOLIO_CONTENT.meta.wordmark.replace('.', '')}
                <span className="text-brand">.</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-gray-900 bg-white text-gray-900 shadow-brutal-sm"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile links" className="my-auto py-8">
              <ul className="space-y-4">
                {PORTFOLIO_CONTENT.nav.links.map((link, idx) => (
                  <motion.li
                    key={link.sectionId}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-2xl px-4 py-3 font-display text-2xl font-bold transition ${
                        activeSection === link.sectionId
                          ? 'bg-brand-light text-brand'
                          : 'text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-3 border-t border-gray-200 pt-5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="w-full rounded-full border-2 border-gray-900 bg-white py-3 font-display text-base font-semibold text-gray-900 shadow-brutal-sm"
              >
                Preview Resume
              </button>
              <a
                href={PORTFOLIO_CONTENT.nav.ctaHref}
                onClick={() => setMobileOpen(false)}
                className="w-full rounded-full border-2 border-gray-900 bg-brand py-3 text-center font-display text-base font-semibold text-white shadow-brutal-sm"
              >
                {PORTFOLIO_CONTENT.nav.ctaLabel}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
