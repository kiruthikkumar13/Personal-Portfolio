import { InternshipBanner } from '../components/InternshipBanner';
import { usePortfolioData } from '../hooks/PortfolioContext';

export function CareerPage() {
  const { career, profile } = usePortfolioData();

  return (
    <div className="space-y-8">
      <header className="space-y-2.5 max-w-[65ch]">
        <p className="text-[13px] font-semibold text-[var(--accent-blue)]">
          Career Interests
        </p>
        <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
          {career.heading}
        </h1>
        <p className="text-[15.5px] leading-[1.68] text-[var(--text-secondary)]">
          {career.intro}
        </p>
      </header>

      {/* Prominent Internship Availability */}
      {profile.internshipAvailable && (
        <InternshipBanner
          email={profile.socials.email}
          showCta
          description="I'm actively seeking internship opportunities in AI/ML Engineering, Software Development, Quantitative Development and related technology fields."
        />
      )}

      {/* 6 Domain Interest Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {career.domains.map((domain, idx) => (
          <div
            key={domain.title}
            className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-2.5"
          >
            <p className="font-mono-num text-[12px] text-[var(--text-tertiary)]">
              0{idx + 1}
            </p>
            <h2 className="font-display text-[17.5px] font-semibold text-[var(--text-primary)]">
              {domain.title}
            </h2>
            <p className="text-[14px] leading-[1.65] text-[var(--text-secondary)]">
              {domain.description}
            </p>
          </div>
        ))}
      </section>

      {/* Aspirational Organizations Disclaimer */}
      <section className="p-6 md:p-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-4">
        <div className="space-y-1.5">
          <h2 className="font-display text-[18px] font-semibold text-[var(--text-primary)]">
            Aspirational Engineering &amp; Quantitative Environments
          </h2>
          <p className="text-[14px] leading-[1.68] text-[var(--text-secondary)] max-w-[74ch]">
            {career.aspirationStatement}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 pt-2">
          {career.targetEnvironments.map((org) => (
            <div
              key={org}
              className="px-4 py-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[14px] font-medium text-[var(--text-primary)] text-center"
            >
              {org}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
