import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Briefcase,
  Code2,
  Compass,
  FolderKanban,
  Github,
  Layers,
  LayoutDashboard,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  Trophy,
  User,
  X
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { InternshipBanner } from '../components/InternshipBanner';
import { SkLogo } from '../components/SkLogo';
import { usePortfolioData } from '../hooks/PortfolioContext';
import { useTheme } from '../hooks/useTheme';

const NAV_ITEMS = [
  { to: '/overview', label: 'Overview', icon: LayoutDashboard },
  { to: '/about', label: 'About Me', icon: User },
  { to: '/experience', label: 'Experience & Leadership', icon: Briefcase },
  { to: '/achievements', label: 'Achievements', icon: Trophy },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/skills', label: 'Technical Skills', icon: Layers },
  { to: '/certifications', label: 'Certifications', icon: BadgeCheck },
  { to: '/competitive-programming', label: 'Competitive Programming', icon: Code2 },
  { to: '/career', label: 'Career Interests', icon: Compass },
  { to: '/contact', label: 'Contact', icon: Mail }
];

const ROUTE_TITLES: Record<string, string> = {
  '/overview': 'Overview',
  '/about': 'About Me',
  '/experience': 'Experience & Leadership',
  '/achievements': 'Achievements',
  '/projects': 'Projects',
  '/skills': 'Technical Skills',
  '/certifications': 'Certifications',
  '/competitive-programming': 'Competitive Programming',
  '/career': 'Career Interests',
  '/contact': 'Contact'
};

export function DashboardLayout() {
  const { profile, projects } = usePortfolioData();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Scroll to top smoothly when switching routes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setDrawerOpen(false);
  }, [location.pathname]);

  // Compute breadcrumb title
  const isProjectDetail = location.pathname.startsWith('/projects/');
  const currentProjectSlug = isProjectDetail
    ? location.pathname.replace('/projects/', '')
    : null;
  const activeProject = currentProjectSlug
    ? projects.find((p) => p.slug === currentProjectSlug)
    : undefined;
  const pageTitle = activeProject
    ? activeProject.title
    : ROUTE_TITLES[location.pathname] || 'Portfolio';

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[var(--bg-sidebar)] text-[var(--text-primary)]">
      {/* Brand Lockup */}
      <div className="px-5 h-16 flex items-center justify-between border-b border-[var(--border-subtle)] shrink-0">
        <Link
          to="/overview"
          onClick={() => setDrawerOpen(false)}
          className="flex items-center gap-3 min-w-0 group"
        >
          <SkLogo size={34} variant="badge" className="shrink-0" />
          <div className="min-w-0">
            <p className="font-display text-[13.5px] font-bold tracking-[0.08em] text-[var(--text-primary)] whitespace-nowrap leading-none">
              SK <span className="text-[var(--text-tertiary)] font-normal">|</span>{' '}
              <span className="text-[var(--text-secondary)] font-medium tracking-[0.1em] text-[12px]">
                PORTFOLIO
              </span>
            </p>
            <p className="text-[11px] text-[var(--text-tertiary)] truncate mt-1">
              {profile.fullName}
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close navigation"
          className="lg:hidden w-9 h-9 rounded-lg hover:bg-[var(--bg-hover)] flex items-center justify-center text-[var(--text-secondary)] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Links */}
      <nav
        aria-label="Sidebar navigation"
        className="flex-1 overflow-y-auto px-3 py-4 space-y-1"
      >
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          return (
            <NavLink
              key={to}
              to={to}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                `relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13.5px] font-medium transition-colors duration-150 ${
                  isActive
                    ? 'bg-[var(--accent-blue-soft)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-[var(--accent-blue)]' : 'text-[var(--text-tertiary)]'
                    }`}
                  />
                  <span className="truncate">{label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Status & Utilities */}
      <div className="p-4 border-t border-[var(--border-subtle)] space-y-3 shrink-0">
        {profile.internshipAvailable && (
          <Link to="/career" onClick={() => setDrawerOpen(false)} className="block">
            <InternshipBanner email={profile.socials.email} compact />
          </Link>
        )}

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1">
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profile.socials.email}`}
              aria-label="Email"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="w-9 h-9 rounded-lg border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex">
      {/* Persistent Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[264px] lg:fixed lg:inset-y-0 lg:left-0 border-r border-[var(--border-subtle)] z-30">
        {SidebarContent}
      </aside>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="w-[272px] max-w-[82vw] h-full border-r border-[var(--border-subtle)]"
              onClick={(e) => e.stopPropagation()}
            >
              {SidebarContent}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col lg:pl-[264px] min-w-0">
        {/* Top Workspace Header (Breadcrumbs + 1 Primary Action) */}
        <header className="sticky top-0 z-20 h-16 px-4 md:px-8 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 backdrop-blur-md flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-10 h-10 rounded-lg hover:bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link to="/overview" className="lg:hidden shrink-0" aria-label="SK Home">
              <SkLogo size={30} variant="badge" />
            </Link>

            <div className="flex items-center gap-2 text-[13.5px] min-w-0">
              <Link
                to="/overview"
                className="hidden sm:inline text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
              >
                SK
              </Link>
              <span aria-hidden="true" className="hidden sm:inline text-[var(--border-strong)]">
                /
              </span>
              {activeProject && (
                <>
                  <Link
                    to="/projects"
                    className="hidden sm:inline text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap"
                  >
                    Projects
                  </Link>
                  <span aria-hidden="true" className="hidden sm:inline text-[var(--border-strong)]">
                    /
                  </span>
                </>
              )}
              <span className="font-display font-semibold text-[var(--text-primary)] truncate">
                {pageTitle}
              </span>
            </div>
          </div>

          <a
            href={`mailto:${profile.socials.email}?subject=${encodeURIComponent(
              'Internship Opportunity — Kiruthikkumar S (SK)'
            )}`}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--accent-blue)] text-white text-[13px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact Me</span>
          </a>
        </header>

        {/* Active Page Viewport */}
        <main className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 md:px-10 pt-8 pb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>

          <Footer />
        </main>
      </div>

      {/* Responsive Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[var(--border-subtle)] bg-[var(--bg-sidebar)]/95 backdrop-blur-md grid grid-cols-5 h-16 px-1"
      >
        {[
          { to: '/overview', label: 'Overview', icon: LayoutDashboard },
          { to: '/projects', label: 'Projects', icon: FolderKanban },
          { to: '/experience', label: 'Roles', icon: Award },
          { to: '/contact', label: 'Contact', icon: Mail }
        ].map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 text-[10.5px] font-medium transition-colors ${
                isActive ? 'text-[var(--accent-blue)]' : 'text-[var(--text-tertiary)]'
              }`
            }
          >
            <Icon className="w-4 h-4" />
            <span>{label}</span>
          </NavLink>
        ))}

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex flex-col items-center justify-center gap-1 text-[10.5px] font-medium text-[var(--text-tertiary)] cursor-pointer"
        >
          <Menu className="w-4 h-4" />
          <span>More</span>
        </button>
      </nav>
    </div>
  );
}
