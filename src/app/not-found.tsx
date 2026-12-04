import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
      <div className="max-w-md rounded-3xl border-[3px] border-gray-900 bg-surface-muted p-8 shadow-brutal-lg">
        <span className="inline-block rounded-full border-2 border-gray-900 bg-brand px-4 py-1 font-display text-xs font-bold uppercase tracking-wider text-white">
          404 Error
        </span>
        <h1 className="mt-4 font-display text-5xl font-bold text-gray-900">Page Not Found</h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back
          to the portfolio.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-gray-900 bg-brand px-6 py-2.5 font-display text-sm font-semibold text-white shadow-brutal-sm transition hover:-translate-y-0.5 hover:bg-brand-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
