import { BadgeCheck, ExternalLink } from 'lucide-react';
import { usePortfolioData } from '../hooks/PortfolioContext';

export function CertificationsPage() {
  const { certifications } = usePortfolioData();

  return (
    <div className="space-y-8">
      <header className="space-y-2.5 max-w-[64ch]">
        <p className="text-[13px] font-semibold text-[var(--accent-purple)]">
          Certifications
        </p>
        <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
          Completed courses &amp; technical credentials.
        </h1>
        <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
          Verified list of completed coursework and certifications across Cisco, Google, Anthropic and Infosys Springboard.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert, index) => (
          <article
            key={cert.id}
            className="p-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="w-10 h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-center shrink-0">
                  <BadgeCheck className="w-4.5 h-4.5 text-[var(--accent-blue)]" />
                </div>
                <span className="font-mono-num text-[11.5px] text-[var(--text-tertiary)]">
                  0{index + 1}
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-[12.5px] font-medium text-[var(--accent-purple)]">
                  {cert.issuer}
                </p>
                <h2 className="font-display text-[17px] font-semibold text-[var(--text-primary)] leading-snug">
                  {cert.name}
                </h2>
                {cert.issueDate && (
                  <p className="text-[12.5px] text-[var(--text-tertiary)]">
                    Issued: {cert.issueDate}
                  </p>
                )}
                {cert.credentialId && (
                  <p className="font-mono-num text-[12px] text-[var(--text-tertiary)]">
                    ID: {cert.credentialId}
                  </p>
                )}
              </div>
            </div>

            {cert.verificationUrl && (
              <div className="pt-3.5 border-t border-[var(--border-subtle)] flex items-center justify-end text-[12px]">
                <a
                  href={cert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[var(--accent-blue)] hover:opacity-80"
                >
                  Verify
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
