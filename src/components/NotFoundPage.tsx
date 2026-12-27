import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SkLogo } from './SkLogo';

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-16 space-y-5">
      <SkLogo size={52} variant="badge" />
      <p className="font-mono-num text-[13px] text-[var(--accent-blue)]">404</p>
      <h1 className="font-display text-[30px] font-bold tracking-tight text-[var(--text-primary)]">
        Page not found
      </h1>
      <p className="text-[14.5px] leading-[1.65] text-[var(--text-secondary)] max-w-[42ch]">
        The page you requested could not be found in the SK portfolio. Return to the Overview dashboard to continue exploring.
      </p>
      <Link
        to="/overview"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-[13.5px] font-semibold hover:opacity-90 transition-opacity"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Overview
      </Link>
    </div>
  );
}
