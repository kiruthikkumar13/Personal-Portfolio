import { ArrowUpRight, Check, Code2, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { InternshipBanner } from '../components/InternshipBanner';
import { usePortfolioData } from '../hooks/PortfolioContext';

export function ContactPage() {
  const { profile } = usePortfolioData();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Internship Opportunity');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.socials.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // ignore clipboard errors gracefully
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and a message to open a pre-filled email draft.');
      return;
    }
    setError('');
    const body = [
      `Hi ${profile.fullName},`,
      '',
      message.trim(),
      '',
      `From: ${name.trim()}`,
      senderEmail.trim() ? `Reply-to: ${senderEmail.trim()}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    window.location.href = `mailto:${profile.socials.email}?subject=${encodeURIComponent(
      `${subject} — ${name.trim()}`
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${profile.socials.email}\nSubject: ${subject} — ${name.trim() || 'SK Portfolio Inquiry'}\n\n${message.trim()}\n\n${name.trim()}${senderEmail.trim() ? ` (${senderEmail.trim()})` : ''}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2.5 max-w-[64ch]">
        <p className="text-[13px] font-semibold text-[var(--accent-green)]">Contact</p>
        <h1 className="font-display text-[clamp(1.9rem,3.6vw,2.75rem)] font-bold tracking-[-0.03em] leading-[1.1] text-[var(--text-primary)]">
          Let&apos;s Build Something Meaningful.
        </h1>
        <p className="text-[15.5px] leading-[1.68] text-[var(--text-secondary)]">
          I&apos;m always interested in connecting with developers, engineers, founders, recruiters and technology communities. I&apos;m also open to internship opportunities, technical collaborations and meaningful engineering projects.
        </p>
      </header>

      {profile.internshipAvailable && (
        <InternshipBanner
          email={profile.socials.email}
          showCta
          description="Reach out directly by email for AI/ML, Software Development or Quantitative Development internships."
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Direct Email & Social Links */}
        <section className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-4">
            <h2 className="font-display text-[17px] font-semibold text-[var(--text-primary)]">
              Direct Email
            </h2>
            <a
              href={`mailto:${profile.socials.email}`}
              className="block font-mono-num text-[14px] text-[var(--accent-blue)] hover:opacity-80 break-all"
            >
              {profile.socials.email}
            </a>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={`mailto:${profile.socials.email}?subject=${encodeURIComponent(
                  'Connecting via SK Portfolio'
                )}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] text-[13px] font-semibold hover:opacity-90"
              >
                <Mail className="w-4 h-4" />
                Send Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border-strong)] text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--accent-green)]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {[
              {
                label: 'LinkedIn',
                sub: 'linkedin.com/in/kiruthikkumar-s',
                href: profile.socials.linkedin,
                icon: Linkedin,
                color: 'text-[var(--accent-blue)]'
              },
              {
                label: 'GitHub',
                sub: 'github.com/kiruthikkumar13',
                href: profile.socials.github,
                icon: Github,
                color: 'text-[var(--accent-purple)]'
              },
              {
                label: 'Codolio',
                sub: 'codolio.com/profile/KiruthikkumarS13',
                href: profile.socials.codolio,
                icon: Code2,
                color: 'text-[var(--accent-green)]'
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] transition-colors flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${item.color}`} />
                    <div className="min-w-0">
                      <p className="text-[14px] font-semibold text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      <p className="text-[12px] text-[var(--text-tertiary)] truncate">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" />
                </a>
              );
            })}
          </div>
        </section>

        {/* Honest Email Draft Composer */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 p-6 md:p-7 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-4"
        >
          <div className="space-y-1">
            <h2 className="font-display text-[18px] font-semibold text-[var(--text-primary)]">
              Prepare an Email Draft
            </h2>
            <p className="text-[13px] text-[var(--text-tertiary)]">
              No external mail backend is configured. Submitting opens your default email client pre-addressed to {profile.socials.email}.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1">
              <span className="text-[12.5px] font-medium text-[var(--text-secondary)]">
                Name
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[13.5px] text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[12.5px] font-medium text-[var(--text-secondary)]">
                Email (optional)
              </span>
              <input
                type="email"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                placeholder="you@organization.com"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[13.5px] text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-[12.5px] font-medium text-[var(--text-secondary)]">
              Subject
            </span>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[13.5px] text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none"
            >
              <option value="Internship Opportunity">Internship Opportunity</option>
              <option value="Technical Collaboration">Technical Collaboration</option>
              <option value="AI/ML or Software Engineering">AI/ML or Software Engineering</option>
              <option value="Quantitative Development">Quantitative Development</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-[12.5px] font-medium text-[var(--text-secondary)]">
              Message
            </span>
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a brief note..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[13.5px] text-[var(--text-primary)] focus:border-[var(--accent-blue)] focus:outline-none resize-y"
            />
          </label>

          {error && (
            <p className="text-[13px] text-amber-400" role="alert">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent-blue)] text-white text-[13.5px] font-semibold hover:opacity-90 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Open in Email App
            </button>
            <button
              type="button"
              onClick={handleCopyDraft}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[var(--border-strong)] text-[13.5px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {copiedDraft ? (
                <>
                  <Check className="w-4 h-4 text-[var(--accent-green)]" />
                  Draft Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Draft
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
