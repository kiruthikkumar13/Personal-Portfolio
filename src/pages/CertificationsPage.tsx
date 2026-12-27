import { Check, ExternalLink, Eye, FileText, Pencil, Upload } from 'lucide-react';
import { ChangeEvent, useRef, useState } from 'react';
import { CertificateModal } from '../components/CertificateModal';
import { usePortfolioData } from '../hooks/PortfolioContext';
import { CertificationItem } from '../types/portfolio';

export function CertificationsPage() {
  const { certifications, mediaMap, uploadMedia, updateCertMeta } = usePortfolioData();
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [issueDate, setIssueDate] = useState('');
  const [credentialId, setCredentialId] = useState('');
  const [verificationUrl, setVerificationUrl] = useState('');
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const handleUpload = (key: string, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void uploadMedia(key, file);
    }
    e.target.value = '';
  };

  const openEdit = (cert: CertificationItem) => {
    setEditingId(cert.id);
    setIssueDate(cert.issueDate);
    setCredentialId(cert.credentialId);
    setVerificationUrl(cert.verificationUrl);
  };

  const saveEdit = (id: string) => {
    updateCertMeta(id, {
      issueDate: issueDate.trim(),
      credentialId: credentialId.trim(),
      verificationUrl: verificationUrl.trim()
    });
    setEditingId(null);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2.5 max-w-[64ch]">
        <p className="text-[13px] font-semibold text-[var(--accent-purple)]">
          Certifications
        </p>
        <h1 className="font-display text-[clamp(1.9rem,3.4vw,2.65rem)] font-bold tracking-[-0.03em] leading-[1.12] text-[var(--text-primary)]">
          Verified courses &amp; technical credentials.
        </h1>
        <p className="text-[15px] leading-[1.65] text-[var(--text-secondary)]">
          No certificate IDs, dates or verification URLs are fabricated. Add official files or verification links directly when available.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert) => {
          const mediaKey = cert.mediaKey || `cert-${cert.id}`;
          const record = mediaMap[mediaKey];
          const isPdf = record?.mimeType === 'application/pdf';

          return (
            <article
              key={cert.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-hidden flex flex-col justify-between hover:border-[var(--border-strong)] transition-colors"
            >
              <div className="aspect-[16/10] bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] flex items-center justify-center overflow-hidden">
                {record && !isPdf ? (
                  <img
                    src={record.dataUrl}
                    alt={`${cert.name} certificate`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : record && isPdf ? (
                  <div className="flex flex-col items-center gap-2 px-4 text-center text-[var(--text-secondary)]">
                    <FileText className="w-8 h-8 text-[var(--accent-blue)]" />
                    <span className="text-[12px] font-medium truncate max-w-full">
                      {record.name}
                    </span>
                  </div>
                ) : (
                  <div className="px-6 text-center space-y-1">
                    <p className="font-display text-[15px] font-semibold text-[var(--text-secondary)]">
                      {cert.issuer}
                    </p>
                    <p className="text-[12px] text-[var(--text-tertiary)]">
                      {cert.name}
                    </p>
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="font-display text-[16px] font-semibold text-[var(--text-primary)] leading-snug">
                    {cert.name}
                  </h2>
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    {cert.issuer}
                    {cert.issueDate ? ` · ${cert.issueDate}` : ''}
                  </p>
                  {cert.credentialId && (
                    <p className="font-mono-num text-[12px] text-[var(--text-tertiary)]">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                {editingId === cert.id ? (
                  <div className="space-y-2 pt-3 border-t border-[var(--border-subtle)]">
                    <input
                      type="text"
                      value={issueDate}
                      onChange={(e) => setIssueDate(e.target.value)}
                      placeholder="Issue date (optional)"
                      className="w-full px-2.5 py-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[12px] text-[var(--text-primary)]"
                    />
                    <input
                      type="text"
                      value={credentialId}
                      onChange={(e) => setCredentialId(e.target.value)}
                      placeholder="Credential ID (optional)"
                      className="w-full px-2.5 py-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[12px] text-[var(--text-primary)]"
                    />
                    <input
                      type="url"
                      value={verificationUrl}
                      onChange={(e) => setVerificationUrl(e.target.value)}
                      placeholder="Verification URL (optional)"
                      className="w-full px-2.5 py-1.5 rounded border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[12px] text-[var(--text-primary)]"
                    />
                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="text-[12px] text-[var(--text-tertiary)] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => saveEdit(cert.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[var(--accent-blue)] text-white text-[12px] font-medium cursor-pointer"
                      >
                        <Check className="w-3 h-3" />
                        Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <div className="flex items-center gap-3">
                      <input
                        ref={(el) => {
                          fileRefs.current[cert.id] = el;
                        }}
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={(e) => handleUpload(mediaKey, e)}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileRefs.current[cert.id]?.click()}
                        className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        {record ? 'Replace' : 'Upload'}
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(cert)}
                        className="inline-flex items-center gap-1 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        Details
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      {record && (
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] hover:text-[var(--accent-blue)] cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          View
                        </button>
                      )}
                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[var(--accent-blue)] hover:opacity-80"
                        >
                          Verify
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <CertificateModal
        cert={selectedCert}
        record={
          selectedCert
            ? mediaMap[selectedCert.mediaKey || `cert-${selectedCert.id}`]
            : undefined
        }
        onClose={() => setSelectedCert(null)}
      />
    </div>
  );
}
