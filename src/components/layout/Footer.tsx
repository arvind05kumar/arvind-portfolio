'use client';

import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';

export function Footer() {
  const { meta, footer, socials } = PORTFOLIO_CONTENT;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'GitHub':
        return <GithubIcon className="h-4 w-4" />;
      case 'LinkedIn':
        return <LinkedinIcon className="h-4 w-4" />;
      default:
        return <Mail className="h-4 w-4" aria-hidden="true" />;
    }
  };

  return (
    <footer className="bg-[#18181B] px-6 py-16 text-white md:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: About blurb */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/20 bg-brand font-display text-lg font-bold text-white">
                AK
              </span>
              <div>
                <h2 className="font-display text-xl font-bold md:text-2xl">{meta.name}</h2>
                <p className="text-xs text-gray-400">{meta.title}</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-300">{footer.blurb}</p>
            <p className="mt-3 text-sm text-gray-400">
              Reach out at{' '}
              <a
                href={`mailto:${meta.email}`}
                className="text-blue-400 underline underline-offset-4 hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
              >
                {meta.email}
              </a>
            </p>
          </div>

          {/* Column 2: Useful Links */}
          <div className="md:col-span-3">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Useful Links
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              {footer.usefulLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.endsWith('.pdf') ? '_blank' : undefined}
                    rel={item.href.endsWith('.pdf') ? 'noopener noreferrer' : undefined}
                    className="transition hover:text-white hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Socials & Back-to-top */}
          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
                Connect & Socials
              </h3>
              <div className="flex flex-wrap gap-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.name === 'Email' ? undefined : '_blank'}
                    rel={social.name === 'Email' ? undefined : 'noopener noreferrer'}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-gray-200 transition hover:border-white/40 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {getSocialIcon(social.name)}
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-center md:justify-end">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 rounded-full border-2 border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:-translate-y-0.5 hover:bg-brand hover:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                Back to Top
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-xs text-gray-400 sm:flex-row">
          <p>{footer.copyright}</p>
          <p>
            Built with Next.js, Tailwind CSS & Framer Motion · Press{' '}
            <kbd className="rounded border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-gray-200">
              Ctrl/⌘ K
            </kbd>{' '}
            to navigate
          </p>
        </div>
      </div>
    </footer>
  );
}
