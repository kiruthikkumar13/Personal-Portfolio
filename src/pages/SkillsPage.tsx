import { usePortfolioData } from '../hooks/PortfolioContext';

export function SkillsPage() {
  const { skillGroups } = usePortfolioData();

  return (
    <div className="space-y-8">
      <header className="space-y-2.5 max-w-[64ch]">
        <p className="text-[13px] font-semibold text-[var(--accent-blue)]">
          Technical Skills
        </p>
        <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
          Languages, AI foundations &amp; engineering tools.
        </h1>
        <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
          Categorized cleanly by technical discipline without fabricated proficiency percentages or self-assigned expert ratings.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group) => (
          <section
            key={group.id}
            className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] flex flex-col gap-4"
          >
            <div className="space-y-1.5">
              <h2 className="font-display text-[17.5px] font-semibold text-[var(--text-primary)]">
                {group.category}
              </h2>
              <p className="text-[13px] leading-[1.55] text-[var(--text-tertiary)]">
                {group.description}
              </p>
            </div>

            <ul className="divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
              {group.skills.map((skill) => (
                <li
                  key={`${group.id}-${skill}`}
                  className="py-2.5 text-[14px] text-[var(--text-secondary)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
