import { Check, Pencil, Upload } from 'lucide-react';
import { ChangeEvent, useRef, useState } from 'react';
import { usePortfolioData } from '../hooks/PortfolioContext';

export function ExperiencePage() {
  const { experiences, mediaMap, uploadMedia, updateExperienceDate } = usePortfolioData();
  const [filter, setFilter] = useState<'All' | 'Ambassador' | 'Program' | 'Community'>('All');
  const [editingDateId, setEditingDateId] = useState<string | null>(null);
  const [dateDraft, setDateDraft] = useState('');
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const filtered =
    filter === 'All' ? experiences : experiences.filter((e) => e.category === filter);

  const handleUpload = (key: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      void uploadMedia(key, file);
    }
    e.target.value = '';
  };

  const startEditDate = (id: string, current: string) => {
    setEditingDateId(id);
    setDateDraft(current);
  };

  const commitDate = (id: string) => {
    updateExperienceDate(id, dateDraft.trim());
    setEditingDateId(null);
  };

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
            Every role and status is represented accurately without invented dates or responsibilities. Official organization logos can be uploaded locally.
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
          const mediaKey = item.logoMediaKey || `logo-${item.id}`;
          const logo = mediaMap[mediaKey];
          const monogram = item.organization
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((w) => w[0]?.toUpperCase())
            .join('');

          return (
            <article
              key={item.id}
              className={`p-6 rounded-xl border bg-[var(--bg-card)] flex flex-col justify-between gap-5 transition-colors ${
                item.recent
                  ? 'border-[var(--accent-blue)]/40'
                  : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <input
                    ref={(el) => {
                      fileRefs.current[item.id] = el;
                    }}
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleUpload(mediaKey, e)}
                    className="hidden"
                    aria-label={`Upload logo for ${item.organization}`}
                  />

                  <button
                    type="button"
                    onClick={() => fileRefs.current[item.id]?.click()}
                    title="Upload official organization logo"
                    className="w-12 h-12 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-center shrink-0 overflow-hidden hover:border-[var(--accent-blue)] transition-colors cursor-pointer"
                  >
                    {logo ? (
                      <img
                        src={logo.dataUrl}
                        alt={`${item.organization} logo`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain p-1.5"
                      />
                    ) : (
                      <span className="font-display text-[13px] font-semibold text-[var(--text-secondary)]">
                        {monogram}
                      </span>
                    )}
                  </button>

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

                {/* Unboxed metadata line */}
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
              </div>

              {/* Editable Date & Logo Upload Footer */}
              <div className="pt-3.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-[12px]">
                {editingDateId === item.id ? (
                  <div className="flex items-center gap-2 flex-1">
                    <input
                      type="text"
                      value={dateDraft}
                      onChange={(e) => setDateDraft(e.target.value)}
                      placeholder="e.g., 2026 – Present"
                      className="flex-1 min-w-[140px] px-2.5 py-1 rounded border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--text-primary)] text-[12px] focus:border-[var(--accent-blue)] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => commitDate(item.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[var(--accent-blue)] text-white font-medium cursor-pointer"
                    >
                      <Check className="w-3 h-3" />
                      Save
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => startEditDate(item.id, item.dateRange)}
                    className="inline-flex items-center gap-1.5 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    {item.dateRange ? 'Edit dates' : 'Add date range'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => fileRefs.current[item.id]?.click()}
                  className="inline-flex items-center gap-1.5 text-[var(--text-tertiary)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
                >
                  <Upload className="w-3 h-3" />
                  {logo ? 'Replace logo' : 'Upload logo'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
