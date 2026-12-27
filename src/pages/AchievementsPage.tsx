import { Award, Search } from 'lucide-react';
import { useState } from 'react';
import { usePortfolioData } from '../hooks/PortfolioContext';

const CATEGORIES = [
  'All',
  'Hackathon',
  'Leadership',
  'Competition',
  'Competitive Programming'
] as const;

export function AchievementsPage() {
  const { achievements } = usePortfolioData();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');

  const filtered = achievements.filter((item) => {
    const matchesCat = filter === 'All' || item.category === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      (item.projectRef || '').toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <div className="space-y-8">
      <header className="space-y-2.5 max-w-[62ch]">
        <p className="text-[13px] font-semibold text-[var(--accent-purple)]">
          Achievements
        </p>
        <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
          Competition results, hackathons &amp; milestones.
        </h1>
        <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
          Chronological record of verified contest finishes, hackathon organizing roles and technical milestones.
        </p>
      </header>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search achievements..."
            aria-label="Search achievements"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent-blue)] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-3 py-2 rounded-lg text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                filter === cat
                  ? 'bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline List */}
      {filtered.length === 0 ? (
        <div className="p-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-center space-y-2">
          <p className="font-display text-[16px] font-semibold text-[var(--text-primary)]">
            No matching achievements
          </p>
          <p className="text-[13.5px] text-[var(--text-secondary)]">
            Try clearing your search or selecting another category.
          </p>
        </div>
      ) : (
        <ol className="space-y-4">
          {filtered.map((ach, index) => (
            <li
              key={ach.id}
              className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
            >
              <div className="lg:col-span-3 space-y-1">
                <p className="font-mono-num text-[12px] text-[var(--text-tertiary)]">
                  0{index + 1} · {ach.timelineLabel}
                </p>
                <p className="text-[14.5px] font-semibold text-[var(--accent-green)]">
                  {ach.subtitle}
                </p>
                {ach.role && (
                  <p className="text-[12.5px] text-[var(--text-secondary)]">
                    Role: {ach.role}
                  </p>
                )}
                {ach.team && (
                  <p className="text-[12.5px] text-[var(--text-tertiary)]">
                    Team {ach.team}
                  </p>
                )}
              </div>

              <div className="lg:col-span-9 space-y-2.5">
                <h2 className="font-display text-[20px] font-semibold text-[var(--text-primary)]">
                  {ach.title}
                </h2>
                <p className="text-[13px] text-[var(--text-tertiary)]">
                  {ach.context}
                  {ach.projectRef ? ` · Project: ${ach.projectRef}` : ''}
                </p>
                <p className="text-[14.5px] leading-[1.68] text-[var(--text-secondary)]">
                  {ach.description}
                </p>
                {ach.highlights && ach.highlights.length > 0 && (
                  <ul className="pt-1 space-y-1.5">
                    {ach.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-[13.5px] text-[var(--text-secondary)] flex items-start gap-2"
                      >
                        <Award
                          aria-hidden="true"
                          className="w-3.5 h-3.5 mt-1 shrink-0 text-[var(--accent-purple)]"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
