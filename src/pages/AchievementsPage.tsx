import { Award, Plus, Search, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { usePortfolioData } from '../hooks/PortfolioContext';
import { AchievementItem } from '../types/portfolio';

const CATEGORIES = [
  'All',
  'Hackathon',
  'Leadership',
  'Competition',
  'Competitive Programming'
] as const;

export function AchievementsPage() {
  const { achievements, addAchievement } = usePortfolioData();
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');
  const [adding, setAdding] = useState(false);

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState<AchievementItem['category']>('Hackathon');
  const [context, setContext] = useState('');
  const [timelineLabel, setTimelineLabel] = useState('');
  const [description, setDescription] = useState('');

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !subtitle.trim()) return;
    addAchievement({
      id: `ach-local-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim(),
      category,
      context: context.trim() || category,
      timelineLabel: timelineLabel.trim() || new Date().getFullYear().toString(),
      description: description.trim() || subtitle.trim()
    });
    setTitle('');
    setSubtitle('');
    setContext('');
    setTimelineLabel('');
    setDescription('');
    setAdding(false);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-2.5 max-w-[62ch]">
          <p className="text-[13px] font-semibold text-[var(--accent-purple)]">
            Achievements
          </p>
          <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
            Competition results, hackathons &amp; milestones.
          </h1>
          <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
            Chronological record of verified contest finishes, hackathon organizing roles and technical milestones.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAdding(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-[13px] font-semibold hover:opacity-90 transition-opacity self-start md:self-auto whitespace-nowrap cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Achievement
        </button>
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

      {/* Add Achievement Inline Form */}
      {adding && (
        <form
          onSubmit={handleSubmit}
          className="p-6 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[17px] font-semibold text-[var(--text-primary)]">
              Add New Achievement (Local)
            </h2>
            <button
              type="button"
              onClick={() => setAdding(false)}
              aria-label="Cancel"
              className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              required
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Event or platform name"
              className="px-3.5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[13.5px] text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
            />
            <input
              required
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Result / Role (e.g., Finalist, Organizer)"
              className="px-3.5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[13.5px] text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as AchievementItem['category'])}
              className="px-3.5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[13.5px] text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
            >
              <option value="Hackathon">Hackathon</option>
              <option value="Leadership">Leadership</option>
              <option value="Competition">Competition</option>
              <option value="Competitive Programming">Competitive Programming</option>
            </select>
            <input
              type="text"
              value={timelineLabel}
              onChange={(e) => setTimelineLabel(e.target.value)}
              placeholder="Year / label (e.g., 2027 · Hackathon)"
              className="px-3.5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[13.5px] text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
            />
          </div>

          <input
            type="text"
            value={context}
            onChange={(e) => setContext(e.target.value)}
            placeholder="Context (e.g., team size, participants, project name)"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[13.5px] text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
          />

          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short accurate description..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[13.5px] text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="px-4 py-2 rounded-lg text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[var(--accent-blue)] text-white text-[13px] font-semibold cursor-pointer"
            >
              Save Achievement
            </button>
          </div>
        </form>
      )}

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
