import { ArrowLeft, CheckCircle2, Clock, ExternalLink, Github } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { NotFoundPage } from '../components/NotFoundPage';
import { usePortfolioData } from '../hooks/PortfolioContext';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = usePortfolioData();

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <div className="space-y-8">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Projects
      </Link>

      {/* Title & Actions */}
      <header className="space-y-4">
        <p className="text-[12.5px] text-[var(--text-tertiary)]">
          {project.category} · {project.developmentStatus}
        </p>
        <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[var(--text-primary)]">
          {project.title}
        </h1>
        <p className="text-[16px] font-medium text-[var(--accent-blue)]">
          {project.tagline}
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-[13.5px] font-semibold hover:opacity-90 transition-opacity"
            >
              <Github className="w-4 h-4" />
              View Repository
            </a>
          )}
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] text-[13.5px] font-medium hover:border-[var(--accent-blue)] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Open Live Demo
            </a>
          )}
        </div>
      </header>

      {/* Primary Visual */}
      {project.coverImage && (
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden aspect-[16/8]">
          <img
            src={project.coverImage}
            alt={`${project.title} showcase visual`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Overview / Problem / Solution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <section className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-2">
          <h2 className="font-display text-[15px] font-semibold text-[var(--text-primary)]">
            Overview
          </h2>
          <p className="text-[14px] leading-[1.68] text-[var(--text-secondary)]">
            {project.overview}
          </p>
        </section>

        <section className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-2">
          <h2 className="font-display text-[15px] font-semibold text-[var(--text-primary)]">
            Problem Statement
          </h2>
          <p className="text-[14px] leading-[1.68] text-[var(--text-secondary)]">
            {project.problemStatement}
          </p>
        </section>

        <section className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-2">
          <h2 className="font-display text-[15px] font-semibold text-[var(--text-primary)]">
            Solution Approach
          </h2>
          <p className="text-[14px] leading-[1.68] text-[var(--text-secondary)]">
            {project.solution}
          </p>
        </section>
      </div>

      {/* Architecture & Contribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-7 p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-2.5">
          <h2 className="font-display text-[17px] font-semibold text-[var(--text-primary)]">
            Architecture
          </h2>
          <p className="text-[14.5px] leading-[1.7] text-[var(--text-secondary)]">
            {project.architectureSummary}
          </p>
        </section>

        <section className="lg:col-span-5 p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-2.5">
          <h2 className="font-display text-[17px] font-semibold text-[var(--text-primary)]">
            My Contribution
          </h2>
          <p className="text-[14.5px] leading-[1.7] text-[var(--text-secondary)]">
            {project.contribution}
          </p>
        </section>
      </div>

      {/* Modules Table */}
      {project.modules && project.modules.length > 0 && (
        <section className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-4">
          <h2 className="font-display text-[18px] font-semibold text-[var(--text-primary)]">
            Ecosystem Modules
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-[var(--text-tertiary)] text-[12.5px]">
                  <th className="py-2.5 pr-4 font-medium">Module</th>
                  <th className="py-2.5 pr-4 font-medium">Description</th>
                  <th className="py-2.5 font-medium whitespace-nowrap">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {project.modules.map((mod) => (
                  <tr key={mod.name}>
                    <td className="py-3.5 pr-4 font-semibold text-[var(--text-primary)] whitespace-nowrap">
                      {mod.name}
                    </td>
                    <td className="py-3.5 pr-4 text-[var(--text-secondary)]">
                      {mod.summary}
                    </td>
                    <td className="py-3.5 text-[var(--text-secondary)] whitespace-nowrap">
                      {mod.stage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Implemented vs Planned */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <section className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-3">
          <h2 className="font-display text-[16px] font-semibold text-[var(--accent-green)] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Implemented / Current
          </h2>
          <ul className="space-y-2.5">
            {project.implementedFeatures.map((feat) => (
              <li
                key={feat}
                className="text-[14px] leading-[1.6] text-[var(--text-secondary)]"
              >
                {feat}
              </li>
            ))}
          </ul>
        </section>

        <section className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-3">
          <h2 className="font-display text-[16px] font-semibold text-[var(--accent-purple)] flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Planned / Roadmap
          </h2>
          <ul className="space-y-2.5">
            {project.plannedFeatures.map((feat) => (
              <li
                key={feat}
                className="text-[14px] leading-[1.6] text-[var(--text-secondary)]"
              >
                {feat}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Technologies & Recognition Context */}
      <section className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-3 text-[14px]">
        <p className="text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">Technologies: </span>
          {project.techStack.join(' · ')}
        </p>
        {project.competitionNote && (
          <p className="text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)]">Competition: </span>
            {project.competitionNote}
          </p>
        )}
        {project.relatedAchievement && (
          <p className="text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)]">Recognition Context: </span>
            {project.relatedAchievement}
          </p>
        )}
      </section>
    </div>
  );
}
