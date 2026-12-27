import { useState } from 'react';
import { usePortfolioData } from '../hooks/PortfolioContext';

export function ExperiencePage() {
  const { experiences } = usePortfolioData();
  const [filter, setFilter] = useState<'All' | 'Ambassador' | 'Program' | 'Community'>('All');

  const filtered =
    filter === 'All' ? experiences : experiences.filter((e) => e.category === filter);

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2.5 max-w-[64ch]">
          <p className="text-[13px] font-semibold text-[var(--accent-blue)]">
            Experience &amp; Leadership
          </p>
          <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
            Ambassador roles, developer programs &amp; community work.
          </h1>
          <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
            Every role and status is represented accurately without invented dates or responsibilities.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter experience"
          className="inline-flex items-center gap-1 p-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] self-start md:self-auto"
        >
          {(['All', 'Ambassador', 'Program', 'Community'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={filter === tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-md text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                filter === tab
                  ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((item) => {
          const monogram = item.organization
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((w) => w[0]?.toUpperCase())
            .join('');

          return (
            <article
              key={item.id}
              className={`p-6 rounded-xl border bg-[var(--bg-card)] flex flex-col gap-4 transition-colors ${
                item.recent
                  ? 'border-[var(--accent-blue)]/40'
                  : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-center shrink-0">
                  <span className="font-display text-[13px] font-semibold text-[var(--text-secondary)]">
                    {monogram}
                  </span>
                </div>

                <div className="min-w-0 space-y-0.5">
                  <h2 className="font-display text-[17.5px] font-semibold text-[var(--text-primary)] leading-snug">
                    {item.role}
                  </h2>
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    {item.organization}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>
                </div>
              </div>

              <p className="text-[12.5px] text-[var(--text-tertiary)]">
                <span className="font-medium text-[var(--accent-blue)]">{item.status}</span>
                <span aria-hidden="true"> · </span>
                <span>{item.category}</span>
                {item.recent && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span className="font-medium text-[var(--accent-green)]">
                      Recent Selection
                    </span>
                  </>
                )}
                {item.dateRange && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span className="tabular-nums">{item.dateRange}</span>
                  </>
                )}
              </p>

              <p className="text-[14.5px] leading-[1.68] text-[var(--text-secondary)]">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
