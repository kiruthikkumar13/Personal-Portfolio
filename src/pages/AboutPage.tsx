import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortfolioData } from '../hooks/PortfolioContext';

export function AboutPage() {
  const { profile } = usePortfolioData();

  return (
    <div className="space-y-10">
      {/* Header */}
      <header className="space-y-3 max-w-[68ch]">
        <p className="text-[13px] font-semibold text-[var(--accent-blue)]">About Me</p>
        <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
          Building strong engineering and mathematical foundations.
        </h1>
        <p className="text-[15.5px] leading-[1.7] text-[var(--text-secondary)]">
          {profile.subtitle}
        </p>
      </header>

      {/* Biography & Education Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 md:p-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-4">
          <h2 className="font-display text-[19px] font-semibold text-[var(--text-primary)]">
            Biography
          </h2>
          {profile.introParagraphs.map((para, i) => (
            <p key={i} className="text-[15px] leading-[1.72] text-[var(--text-secondary)]">
              {para}
            </p>
          ))}
          <p className="text-[15px] leading-[1.72] text-[var(--text-secondary)]">
            My long-term ambition is to develop rigorous engineering and mathematical depth—contributing to real-world systems, competitive technical communities and engineering teams spanning AI/ML, software engineering and quantitative development.
          </p>
        </div>

        <div className="lg:col-span-5 p-6 md:p-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--accent-blue-soft)] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-[var(--accent-blue)]" />
              </div>
              <h2 className="font-display text-[19px] font-semibold text-[var(--text-primary)]">
                Education
              </h2>
            </div>

            <div className="space-y-1.5">
              <p className="font-display text-[16px] font-semibold text-[var(--text-primary)] leading-snug">
                {profile.education.degree}
              </p>
              <p className="text-[14px] text-[var(--text-secondary)]">
                {profile.education.institution}
              </p>
              <p className="text-[13px] text-[var(--text-tertiary)]">
                {profile.education.academicLevel}
              </p>
              <p className="text-[13px] text-[var(--text-tertiary)]">
                {profile.education.location}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-3 text-[13px]">
            <Link to="/experience" className="font-medium text-[var(--accent-blue)] hover:opacity-80">
              Experience &amp; Leadership →
            </Link>
            <Link to="/career" className="font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
              Career Interests →
            </Link>
          </div>
        </div>
      </div>

      {/* Professional Timeline */}
      <section className="space-y-5">
        <h2 className="font-display text-[20px] font-semibold text-[var(--text-primary)]">
          Journey &amp; Focus Timeline
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {profile.aboutTimeline.map((item, idx) => (
            <div
              key={item.phase}
              className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-2"
            >
              <p className="font-mono-num text-[12px] text-[var(--accent-purple)]">
                0{idx + 1} · {item.phase}
              </p>
              <h3 className="font-display text-[17px] font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[1.65] text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interest Cards */}
      <section className="space-y-5">
        <h2 className="font-display text-[20px] font-semibold text-[var(--text-primary)]">
          Technical &amp; Research Interests
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {profile.interests.map((interest) => (
            <div
              key={interest}
              className="px-4 py-3.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[14px] font-medium text-[var(--text-secondary)]"
            >
              {interest}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
