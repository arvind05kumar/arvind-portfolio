'use client';

import React, { useState } from 'react';
import { Calendar, Check, Copy, Mail, Send } from 'lucide-react';
import { PORTFOLIO_CONTENT } from '@/data/content';
import { Reveal } from '@/components/ui/MotionPrimitives';
import { useToast } from '@/components/ui/ToastProvider';

export function ContactSection() {
  const { contact, meta } = PORTFOLIO_CONTENT;
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: 'success' | 'info' | 'error';
    text: string;
  } | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(meta.email);
      setCopied(true);
      showToast(`Copied ${meta.email}`);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(meta.email, 'info');
    }
  };

  const handleBookCall = () => {
    if (meta.calComUrl) {
      window.open(meta.calComUrl, '_blank', 'noopener,noreferrer');
    } else {
      if (!message.trim()) {
        setMessage("Hi Arvind, I'd like to schedule a call to discuss ");
      }
      const nameInput = document.getElementById('contact-name');
      nameInput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => nameInput?.focus(), 350);
    }
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

    setSubmitting(true);
    setStatusBanner(null);
    try {
      const formspreeUrl =
        process.env.NEXT_PUBLIC_FORMSPREE_URL || meta.formspreeEndpoint || '';

      if (formspreeUrl) {
        const res = await fetch(formspreeUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        });
        if (!res.ok) throw new Error('Formspree failed');
        const msg = `Message sent! Delivered to ${meta.email}.`;
        showToast(msg);
        setStatusBanner({ type: 'success', text: msg });
        resetForm();
        return;
      }

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send');

      const targetEmail: string = data.toEmail || meta.email;

      if (data.mode === 'formsubmit') {
        const fsRes = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name: trimmedName,
              email: trimmedEmail,
              message: trimmedMessage,
              _subject: `Portfolio Inquiry from ${trimmedName}`,
              _replyto: trimmedEmail,
              _template: 'table',
              _captcha: 'false',
            }),
          }
        );

        const fsData = await fsRes.json().catch(() => ({}));
        const fsMsg = typeof fsData?.message === 'string' ? fsData.message : '';

        if (fsMsg.toLowerCase().includes('activat')) {
          const infoText = `One-time setup: FormSubmit sent an activation link to ${targetEmail}. Click "Activate Form" in your inbox once and all future messages will arrive automatically.`;
          showToast(infoText, 'info');
          setStatusBanner({ type: 'info', text: infoText });
          resetForm();
          return;
        }

        if (!fsRes.ok || fsData?.success === 'false' || fsData?.success === false) {
          throw new Error(fsMsg || 'Could not deliver message via FormSubmit');
        }
      }

      const successText = `Message sent! Delivered directly to ${targetEmail}.`;
      showToast(successText);
      setStatusBanner({ type: 'success', text: successText });
      resetForm();
    } catch (err) {
      const errorText =
        err instanceof Error && err.message
          ? `${err.message}. You can also email ${meta.email} directly.`
          : `Could not send message automatically. Please email ${meta.email} directly.`;
      showToast(errorText, 'info');
      setStatusBanner({ type: 'error', text: errorText });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t-2 border-gray-900/10 bg-white px-4 py-16 sm:px-8 lg:px-16 lg:py-24"
    >
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
            {contact.heading}
          </h2>
          <p className="mt-3 text-base text-gray-600 sm:text-lg">{contact.subtitle}</p>

          {/* Reference-style Pill Banner */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-gray-900 bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-brutal-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-brand" aria-hidden="true" />
            <span>{contact.badgeText}</span>
          </div>

          {/* Quick Action Row: Copy Email + Book a Call */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border-2 border-gray-900 bg-surface-muted px-4 py-2 text-xs font-semibold text-gray-900 transition hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-sm"
            >
              <Mail className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>{meta.email}</span>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-gray-500" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleBookCall}
              className="inline-flex items-center gap-2 rounded-full border-2 border-gray-900 bg-white px-4 py-2 text-xs font-semibold text-gray-900 shadow-brutal-sm transition hover:-translate-y-0.5 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-sm"
            >
              <Calendar className="h-4 w-4 text-brand" aria-hidden="true" />
              <span>{contact.bookCallLabel}</span>
            </button>
          </div>
        </Reveal>

        {/* Framed Contact Form Card matching reference Ticket Box */}
        <Reveal delay={0.08}>
          <form
            onSubmit={handleSubmit}
            className="mt-10 rounded-3xl border-[3px] border-gray-900 bg-white p-6 text-left shadow-brutal-lg sm:p-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="mt-1.5 w-full rounded-xl border-2 border-gray-300 bg-surface-muted px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-gray-900 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="mt-1.5 w-full rounded-xl border-2 border-gray-300 bg-surface-muted px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-gray-900 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project, timeline, or role..."
                className="mt-1.5 w-full rounded-xl border-2 border-gray-300 bg-surface-muted px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-gray-900 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-gray-500">
                Or reach out directly at{' '}
                <a href={`mailto:${meta.email}`} className="font-medium text-brand underline">
                  {meta.email}
                </a>
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full border-2 border-gray-900 bg-brand px-7 py-3 font-display text-sm font-semibold text-white shadow-brutal transition hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-brutal-md disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:text-base"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>

            {statusBanner && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-4 rounded-xl border-2 px-4 py-3 text-xs font-medium sm:text-sm ${
                  statusBanner.type === 'success'
                    ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                    : statusBanner.type === 'info'
                    ? 'border-blue-700 bg-blue-50 text-blue-900'
                    : 'border-red-700 bg-red-50 text-red-900'
                }`}
              >
                {statusBanner.text}
              </div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
