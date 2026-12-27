import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortfolioData } from '../hooks/PortfolioContext';
import { SkLogo } from './SkLogo';

export function Footer() {
  const { profile } = usePortfolioData();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 pt-8 pb-24 lg:pb-10 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-[13px] text-[var(--text-tertiary)]">
      <div className="flex items-center gap-3">
        <SkLogo size={28} variant="badge" />
        <div>
          <p className="font-display text-[13.5px] font-semibold text-[var(--text-primary)] leading-tight">
            {profile.fullName}
          </p>
          <p className="text-[12px] text-[var(--text-tertiary)]">
            © {year} SK · {profile.location}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <Link to="/projects" className="hover:text-[var(--text-primary)] transition-colors">
          Projects
        </Link>
        <Link to="/career" className="hover:text-[var(--text-primary)] transition-colors">
          Career
        </Link>
        <Link to="/contact" className="hover:text-[var(--text-primary)] transition-colors">
          Contact
        </Link>
        <span aria-hidden="true" className="text-[var(--border-strong)]">
          ·
        </span>
        <a
          href={profile.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="hover:text-[var(--text-primary)] transition-colors"
        >
          <Github className="w-4 h-4" />
        </a>
        <a
          href={profile.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="hover:text-[var(--text-primary)] transition-colors"
        >
          <Linkedin className="w-4 h-4" />
        </a>
        <a
          href={`mailto:${profile.socials.email}`}
          aria-label="Email"
          className="hover:text-[var(--text-primary)] transition-colors"
        >
          <Mail className="w-4 h-4" />
        </a>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="inline-flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          Top
        </button>
      </div>
    </footer>
  );
}
