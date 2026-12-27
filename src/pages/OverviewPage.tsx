import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Code2,
  FolderKanban,
  Github,
  Linkedin,
  Mail,
  Trophy
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { InternshipBanner } from '../components/InternshipBanner';
import { SkLogo } from '../components/SkLogo';
import { usePortfolioData } from '../hooks/PortfolioContext';

export function OverviewPage() {
  const {
    profile,
    projects,
    experiences,
    achievements,
    certifications,
    competitive,
    mediaMap
  } = usePortfolioData();

  const featuredProjects = projects.slice(0, 3);
  const recentRecognition = experiences.filter((e) => e.featuredOnOverview);

  const summaryCards = [
    {
      label: 'Technical Projects',
      value: String(projects.length),
      detail: 'AgriShield AI, ORU KURAL, GreenShield AI',
      to: '/projects',
      icon: FolderKanban,
      accent: 'text-[var(--accent-blue)]'
    },
    {
      label: 'Leadership & Roles',
      value: String(experiences.length),
      detail: 'Ambassadors, developer programs & clubs',
      to: '/experience',
      icon: Briefcase,
      accent: 'text-[var(--accent-purple)]'
    },
    {
      label: 'Achievements',
      value: String(achievements.length),
      detail: 'Hackathons, contests & organizing roles',
      to: '/achievements',
      icon: Trophy,
      accent: 'text-[var(--accent-green)]'
    },
    {
      label: 'Certifications',
      value: String(certifications.length),
      detail: 'Cisco, Google & Infosys Springboard',
      to: '/certifications',
      icon: BadgeCheck,
      accent: 'text-[var(--accent-blue)]'
    },
    {
      label: 'CodeChef Solved',
      value: competitive.problemsSolvedLabel,
      detail: `${competitive.latestContest} · ${competitive.contestRank}`,
      to: '/competitive-programming',
      icon: Code2,
      accent: 'text-[var(--accent-green)]'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Hero Panel (SK Brand — NO profile photo) */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] sk-welcome-gradient p-6 sm:p-8 md:p-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-4 max-w-[64ch]">
            <p className="text-[13px] font-medium text-[var(--accent-blue)]">
              Hello, I&apos;m {profile.fullName}.
            </p>
            <h1 className="font-display text-[clamp(1.9rem,3.6vw,2.85rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[var(--text-primary)]">
              {profile.tagline}
            </h1>
            <p className="text-[15.5px] leading-[1.68] text-[var(--text-secondary)]">
              {profile.overviewLead}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.socials.email}?subject=${encodeURIComponent(
                  'Internship Opportunity — Kiruthikkumar S (SK)'
                )}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent-blue)] text-white text-[13.5px] font-semibold hover:opacity-90 transition-opacity"
              >
                <Mail className="w-4 h-4" />
                Contact Me
              </a>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] text-[13.5px] font-medium hover:border-[var(--accent-blue)] transition-colors"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="px-3 py-2.5 text-[13.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                About Me
              </Link>
            </div>
          </div>

          {/* Geometric SK Monogram Showcase */}
          <div className="hidden md:flex flex-col items-center justify-center shrink-0 pr-2">
            <div className="w-28 h-28 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-primary)]/75 flex items-center justify-center">
              <SkLogo size={76} variant="mark" />
            </div>
            <span className="mt-3 text-[11.5px] font-mono-num tracking-[0.18em] text-[var(--text-tertiary)]">
              SK · KKIT
            </span>
          </div>
        </div>
      </section>

      {/* Internship Availability Status Card */}
      {profile.internshipAvailable && (
        <InternshipBanner
          email={profile.socials.email}
          showCta
          description={profile.internshipDescription}
        />
      )}

      {/* Verified Summary Dashboard Cards */}
      <section aria-label="Portfolio summary metrics" className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {summaryCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.label}
                to={card.to}
                className="group p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <Icon className={`w-4 h-4 ${card.accent}`} />
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] transition-colors" />
                </div>
                <div className="space-y-1">
                  <p className="font-mono-num text-[28px] font-medium tracking-tight text-[var(--text-primary)] leading-none">
                    {card.value}
                  </p>
                  <p className="text-[13px] font-semibold text-[var(--text-primary)] pt-1">
                    {card.label}
                  </p>
                  <p className="text-[11.5px] text-[var(--text-tertiary)] leading-snug">
                    {card.detail}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-[20px] font-semibold tracking-tight text-[var(--text-primary)]">
            Featured Projects
          </h2>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--accent-blue)] hover:opacity-80 transition-opacity"
          >
            View all
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredProjects.map((project) => {
            const customCover = project.coverMediaKey
              ? mediaMap[project.coverMediaKey]?.dataUrl
              : undefined;
            const imgSrc = customCover || project.coverImage;

            return (
              <Link
                key={project.id}
                to={`/projects/${project.slug}`}
                className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden hover:border-[var(--border-strong)] transition-colors flex flex-col"
              >
                <div className="aspect-[16/9] bg-[var(--bg-elevated)] overflow-hidden relative">
                  {imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4">
                      <span className="font-display text-[17px] font-semibold text-[var(--text-secondary)]">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <p className="text-[11.5px] text-[var(--text-tertiary)]">
                      {project.filterGroup}
                    </p>
                    <h3 className="font-display text-[17px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-blue)] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[13px] leading-[1.6] text-[var(--text-secondary)] line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>

                  <p className="text-[12px] text-[var(--text-tertiary)] pt-2 border-t border-[var(--border-subtle)]">
                    {project.techStack.slice(0, 4).join(' · ')}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent Recognition + Quick Links Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <section className="lg:col-span-8 p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-[18px] font-semibold text-[var(--text-primary)]">
              Recent Recognition &amp; Selections
            </h2>
            <Link
              to="/experience"
              className="text-[12.5px] font-medium text-[var(--accent-blue)] hover:opacity-80"
            >
              All roles
            </Link>
          </div>

          <ul className="divide-y divide-[var(--border-subtle)]">
            {recentRecognition.map((role) => (
              <li
                key={role.id}
                className="py-3.5 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-0.5">
                  <p className="text-[14.5px] font-semibold text-[var(--text-primary)]">
                    {role.role}
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    {role.organization} · {role.status}
                    {role.recent ? ' · Recent selection' : ''}
                  </p>
                </div>
                <Link
                  to="/experience"
                  className="text-[12.5px] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
                >
                  View details →
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-4 p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-4">
          <h2 className="font-display text-[18px] font-semibold text-[var(--text-primary)]">
            Quick Links
          </h2>
          <div className="space-y-2">
            {[
              {
                label: 'GitHub',
                sub: 'github.com/kiruthikkumar13',
                href: profile.socials.github,
                icon: Github
              },
              {
                label: 'LinkedIn',
                sub: 'in/kiruthikkumar-s',
                href: profile.socials.linkedin,
                icon: Linkedin
              },
              {
                label: 'Codolio',
                sub: 'KiruthikkumarS13',
                href: profile.socials.codolio,
                icon: Code2
              },
              {
                label: 'Email',
                sub: profile.socials.email,
                href: `mailto:${profile.socials.email}`,
                icon: Mail
              }
            ].map((item) => {
              const Icon = item.icon;
              const external = item.href.startsWith('http');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 text-[var(--accent-blue)] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      <p className="text-[11.5px] text-[var(--text-tertiary)] truncate">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-tertiary)] shrink-0" />
                </a>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
