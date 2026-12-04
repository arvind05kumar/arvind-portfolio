'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Copy,
  FileText,
  FolderGit2,
  Hash,
  Mail,
  Search,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { useToast } from './ToastProvider';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

interface PaletteCommand {
  id: string;
  label: string;
  group: 'Navigate' | 'Projects' | 'Actions';
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({ open, onClose, onOpenResume }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const { showToast } = useToast();

  const commands = useMemo<PaletteCommand[]>(() => {
    const navCmds: PaletteCommand[] = PORTFOLIO_CONTENT.nav.links.map((link) => ({
      id: `nav-${link.sectionId}`,
      label: `Go to ${link.label}`,
      group: 'Navigate',
      hint: link.href,
      icon: <Hash className="h-4 w-4 text-brand" />,
      run: () => {
        onClose();
        const target = document.getElementById(link.sectionId);
        target?.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const projectCmds: PaletteCommand[] = PORTFOLIO_CONTENT.projectsSection.items.map((proj) => ({
      id: `proj-${proj.id}`,
      label: proj.title,
      group: 'Projects',
      hint: proj.tech.slice(0, 2).join(' · '),
      icon: <FolderGit2 className="h-4 w-4 text-gray-700" />,
      run: () => {
        onClose();
        if (proj.liveUrl || proj.githubUrl) {
          window.open(proj.liveUrl || proj.githubUrl, '_blank', 'noopener,noreferrer');
        } else {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
    }));

    const actionCmds: PaletteCommand[] = [
      {
        id: 'action-resume',
        label: 'Preview & Download Resume',
        group: 'Actions',
        hint: 'PDF',
        icon: <FileText className="h-4 w-4 text-brand" />,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: 'action-copy-email',
        label: `Copy Email (${PORTFOLIO_CONTENT.meta.email})`,
        group: 'Actions',
        hint: 'Clipboard',
        icon: <Copy className="h-4 w-4 text-gray-700" />,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PORTFOLIO_CONTENT.meta.email);
            showToast('Email copied to clipboard');
          } catch {
            showToast(PORTFOLIO_CONTENT.meta.email, 'info');
          }
          onClose();
        },
      },
      {
        id: 'action-github',
        label: 'Open GitHub Profile',
        group: 'Actions',
        hint: '@arvind05kumar',
        icon: <ArrowUpRight className="h-4 w-4 text-gray-700" />,
        run: () => {
          onClose();
          window.open(PORTFOLIO_CONTENT.projectsSection.githubAllUrl, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'action-contact',
        label: 'Send a Message',
        group: 'Actions',
        hint: '#contact',
        icon: <Mail className="h-4 w-4 text-brand" />,
        run: () => {
          onClose();
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
    ];

    return [...actionCmds, ...navCmds, ...projectCmds];
  }, [onClose, onOpenResume, showToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.hint && c.hint.toLowerCase().includes(q))
    );
  }, [commands, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose, filtered, activeIndex]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[85] flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-gray-900/45 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border-2 border-gray-900 bg-white shadow-brutal-lg"
          >
            <div className="flex items-center gap-3 border-b-2 border-gray-200 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-gray-500" aria-hidden="true" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, project, or action..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-8 text-center text-sm text-gray-500">
                  No matching commands for &ldquo;{query}&rdquo;
                </p>
              ) : (
                filtered.map((cmd, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={cmd.run}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                        isActive
                          ? 'bg-brand-light text-gray-900 font-medium'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {cmd.icon}
                        <span>{cmd.label}</span>
                      </span>
                      <span className="text-xs text-gray-400">{cmd.hint ?? cmd.group}</span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-gray-200 bg-surface-muted px-4 py-2 text-[11px] text-gray-500">
              <span>Use ↑↓ to navigate, Enter to select</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
