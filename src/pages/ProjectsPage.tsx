import { ArrowUpRight, ExternalLink, Github, Search } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePortfolioData } from '../hooks/PortfolioContext';

const GROUPS = ['All', 'AI/ML', 'Voice AI', 'AgriTech', 'Software'] as const;

export function ProjectsPage() {
  const { projects } = usePortfolioData();
  const [filter, setFilter] = useState<(typeof GROUPS)[number]>('All');
  const [query, setQuery] = useState('');

  const availableGroups = GROUPS.filter(
    (g) => g === 'All' || projects.some((p) => p.filterGroup === g)
  );

  const filtered = projects.filter((p) => {
    const matchesGroup = filter === 'All' || p.filterGroup === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.techStack.some((t) => t.toLowerCase().includes(q));
    return matchesGroup && matchesQuery;
  });

  return (
    <div className="space-y-8">
      <header className="space-y-2.5 max-w-[64ch]">
        <p className="text-[13px] font-semibold text-[var(--accent-blue)]">Projects</p>
        <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
          Technical systems &amp; applied AI projects.
        </h1>
        <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
          Every project links to a dedicated detail page separating implemented functionality from planned roadmap items.
        </p>
      </header>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or stack..."
            aria-label="Search projects"
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent-blue)] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
          {availableGroups.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setFilter(g)}
              className={`px-3 py-2 rounded-lg text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                filter === g
                  ? 'bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--text-primary)]'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      {filtered.length === 0 ? (
        <div className="p-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-center space-y-2">
          <p className="font-display text-[16px] font-semibold text-[var(--text-primary)]">
            No matching projects
          </p>
          <p className="text-[13.5px] text-[var(--text-secondary)]">
            Try clearing your search or selecting All categories.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project, idx) => {
            const imgSrc = project.coverImage;
            const isLead = idx === 0 && filtered.length >= 2;

            return (
              <article
                key={project.id}
                className={`group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden flex flex-col hover:border-[var(--border-strong)] transition-colors ${
                  isLead ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
                }`}
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className={`block relative overflow-hidden bg-[var(--bg-elevated)] ${
                    isLead
                      ? 'md:col-span-6 aspect-[16/10] md:aspect-auto md:min-h-[300px]'
                      : 'aspect-[16/9]'
                  }`}
                >
                  {imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full min-h-[200px] flex items-center justify-center p-6">
                      <span className="font-display text-[22px] font-semibold text-[var(--text-secondary)]">
                        {project.title}
                      </span>
                    </div>
                  )}
                </Link>

                <div
                  className={`p-6 flex flex-col justify-between gap-5 ${
                    isLead ? 'md:col-span-6 md:p-8' : ''
                  }`}
                >
                  <div className="space-y-3">
                    <p className="text-[12px] text-[var(--text-tertiary)]">
                      {project.category}
                    </p>
                    <div className="space-y-1">
                      <h2 className="font-display text-[22px] md:text-[24px] font-bold tracking-tight text-[var(--text-primary)]">
                        {project.title}
                      </h2>
                      <p className="text-[13.5px] font-medium text-[var(--accent-blue)]">
                        {project.tagline}
                      </p>
                    </div>
                    <p className="text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                      {project.shortDescription}
                    </p>
                    <p className="text-[12.5px] text-[var(--text-tertiary)] leading-relaxed">
                      <span className="font-semibold text-[var(--text-secondary)]">Stack: </span>
                      {project.techStack.join(' · ')}
                    </p>
                    <p className="text-[12.5px] text-[var(--text-tertiary)]">
                      <span className="font-semibold text-[var(--text-secondary)]">Status: </span>
                      {project.developmentStatus}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--text-primary)] hover:text-[var(--accent-blue)] transition-colors"
                    >
                      View Details
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>

                    <div className="flex items-center gap-4 text-[13px] text-[var(--text-secondary)]">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          GitHub
                        </a>
                      )}
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)] transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
