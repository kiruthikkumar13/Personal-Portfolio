import { ArrowUpRight } from 'lucide-react';
import { usePortfolioData } from '../hooks/PortfolioContext';

export function CompetitiveProgrammingPage() {
  const { competitive, profile } = usePortfolioData();

  return (
    <div className="space-y-8">
      <header className="space-y-2.5 max-w-[64ch]">
        <p className="text-[13px] font-semibold text-[var(--accent-green)]">
          Competitive Programming
        </p>
        <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
          Algorithmic problem-solving &amp; contest track record.
        </h1>
        <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
          Consistent CodeChef practice in C++ and Python focused on data structures, analytical reasoning and contest execution. No LeetCode or unverified statistics are displayed.
        </p>
      </header>

      {/* Primary Reported Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="p-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-2">
          <p className="text-[12.5px] font-medium text-[var(--text-tertiary)]">
            {competitive.platform} Problems Solved
          </p>
          <p className="font-mono-num text-[44px] font-medium tracking-tight text-[var(--text-primary)] leading-none">
            {competitive.problemsSolvedLabel}
          </p>
          <p className="text-[13.5px] text-[var(--text-secondary)] pt-1">
            {competitive.problemsSolvedNote}
          </p>
        </div>

        <div className="p-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-2">
          <p className="text-[12.5px] font-medium text-[var(--text-tertiary)]">
            {competitive.latestContest}
          </p>
          <p className="font-mono-num text-[44px] font-medium tracking-tight text-[var(--text-primary)] leading-none">
            {competitive.contestRank}
          </p>
          <p className="text-[13.5px] text-[var(--text-secondary)] pt-1">
            Among {competitive.contestParticipants} participants · {competitive.contestNote}
          </p>
        </div>
      </div>

      {/* Profile Link & Focus */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-6 p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-4">
          <h2 className="font-display text-[17px] font-semibold text-[var(--text-primary)]">
            Profile
          </h2>

          <a
            href={profile.socials.codolio}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--border-strong)] transition-colors flex items-center justify-between gap-2"
          >
            <div>
              <p className="text-[14px] font-semibold text-[var(--text-primary)]">
                Codolio Profile
              </p>
              <p className="text-[12.5px] text-[var(--text-tertiary)]">
                codolio.com/profile/KiruthikkumarS13
              </p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" />
          </a>
        </section>

        <section className="lg:col-span-6 p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-5">
          <div className="space-y-1.5">
            <h2 className="font-display text-[17px] font-semibold text-[var(--text-primary)]">
              Languages
            </h2>
            <p className="text-[14.5px] text-[var(--text-secondary)]">
              {competitive.languages.join(' · ')}
            </p>
          </div>

          <div className="space-y-2 pt-4 border-t border-[var(--border-subtle)]">
            <h2 className="font-display text-[17px] font-semibold text-[var(--text-primary)]">
              Problem-Solving Focus
            </h2>
            <ul className="space-y-1.5">
              {competitive.focusAreas.map((area) => (
                <li key={area} className="text-[14px] text-[var(--text-secondary)]">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Milestones List */}
      <section className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-3">
        <h2 className="font-display text-[17px] font-semibold text-[var(--text-primary)]">
          Reported Milestones
        </h2>
        <ul className="divide-y divide-[var(--border-subtle)]">
          {competitive.milestones.map((m) => (
            <li
              key={m.id}
              className="py-3.5 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
            >
              <div>
                <p className="text-[14.5px] font-semibold text-[var(--text-primary)]">
                  {m.title}
                </p>
                <p className="text-[13.5px] text-[var(--text-secondary)]">{m.detail}</p>
              </div>
              <span className="text-[12px] text-[var(--text-tertiary)] whitespace-nowrap">
                {m.label}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
