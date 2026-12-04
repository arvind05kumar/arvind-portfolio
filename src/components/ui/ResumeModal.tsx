'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { useToast } from './ToastProvider';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const { showToast } = useToast();
  const { resumeUrl, resumeFileName, name } = PORTFOLIO_CONTENT.meta;

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-2 border-gray-900 bg-white shadow-brutal-lg"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-gray-900 bg-surface-muted px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-gray-900 bg-brand text-white">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 id="resume-modal-title" className="font-display text-lg font-bold text-gray-900">
                    {name} — Resume
                  </h3>
                  <p className="text-xs text-gray-600">Preview & PDF download</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-gray-900 bg-white px-3.5 py-1.5 font-display text-xs font-semibold text-gray-900 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Open Tab
                </a>
                <a
                  href={resumeUrl}
                  download={resumeFileName}
                  onClick={() => showToast('Downloading resume PDF...')}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-gray-900 bg-brand px-4 py-1.5 font-display text-xs font-semibold text-white shadow-brutal-sm transition hover:-translate-y-0.5 hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-gray-900 bg-white text-gray-900 transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-gray-100">
              <iframe
                src={`${resumeUrl}#view=FitH`}
                title={`${name} Resume PDF`}
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
