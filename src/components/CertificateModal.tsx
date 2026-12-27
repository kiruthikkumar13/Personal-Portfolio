import { Download, ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import { CertificationItem } from '../types/portfolio';
import { StoredMediaRecord } from '../utils/mediaStore';

interface CertificateModalProps {
  cert: CertificationItem | null;
  record?: StoredMediaRecord;
  onClose: () => void;
}

export function CertificateModal({ cert, record, onClose }: CertificateModalProps) {
  useEffect(() => {
    if (!cert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cert, onClose]);

  if (!cert || !record) return null;
  const isPdf = record.mimeType === 'application/pdf';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.name} certificate preview`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-[900px] max-h-[90vh] rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-[17px] font-semibold text-[var(--text-primary)] truncate">
              {cert.name}
            </h3>
            <p className="text-[12.5px] text-[var(--text-secondary)]">
              {cert.issuer}
              {cert.issueDate ? ` · ${cert.issueDate}` : ''}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={record.dataUrl}
              download={record.name}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-strong)] text-[12.5px] font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)]"
            >
              <Download className="w-3.5 h-3.5" />
              Download
            </a>
            {cert.verificationUrl && (
              <a
                href={cert.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[var(--accent-blue)] text-white text-[12.5px] font-medium"
              >
                Verify
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="w-9 h-9 rounded-md hover:bg-[var(--bg-elevated)] flex items-center justify-center text-[var(--text-secondary)] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-[var(--bg-primary)] p-4 flex items-center justify-center min-h-[420px]">
          {isPdf ? (
            <iframe
              src={record.dataUrl}
              title={cert.name}
              className="w-full h-[65vh] rounded-lg border border-[var(--border-subtle)] bg-white"
            />
          ) : (
            <img
              src={record.dataUrl}
              alt={cert.name}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[70vh] object-contain rounded-lg"
            />
          )}
        </div>
      </div>
    </div>
  );
}
