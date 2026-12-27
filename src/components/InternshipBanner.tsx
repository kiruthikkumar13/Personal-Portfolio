import { Briefcase, Mail } from 'lucide-react';

interface InternshipBannerProps {
  email: string;
  compact?: boolean;
  showCta?: boolean;
  description?: string;
}

/**
 * Consistent internship availability indicator reused across
 * Overview, Sidebar footer, Career Interests, and Contact pages.
 */
export function InternshipBanner({
  email,
  compact = false,
  showCta = false,
  description
}: InternshipBannerProps) {
  if (compact) {
    return (
      <div className="px-3 py-2.5 rounded-lg border border-[var(--accent-green)]/25 bg-[var(--accent-green-soft)]">
        <div className="flex items-center gap-2 text-[11.5px] font-semibold tracking-wide text-[var(--accent-green)]">
          <Briefcase className="w-3.5 h-3.5 shrink-0" />
          <span className="leading-tight">OPEN TO INTERNSHIPS</span>
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 md:p-6 rounded-xl border border-[var(--accent-green)]/25 bg-[var(--accent-green-soft)] flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="space-y-1.5">
        <div className="flex items-center gap-2 text-[12.5px] font-bold tracking-wide text-[var(--accent-green)]">
          <Briefcase className="w-4 h-4 shrink-0" />
          <span>OPEN TO INTERNSHIP OPPORTUNITIES</span>
        </div>
        {description && (
          <p className="text-[14px] leading-relaxed text-[var(--text-secondary)] max-w-[65ch]">
            {description}
          </p>
        )}
      </div>

      {showCta && (
        <a
          href={`mailto:${email}?subject=${encodeURIComponent(
            'Internship Opportunity — Kiruthikkumar S (SK)'
          )}`}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--accent-green)] text-[#04130D] text-[13.5px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          <Mail className="w-4 h-4" />
          Contact Me for Internship Opportunities
        </a>
      )}
    </div>
  );
}
