import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { Publication } from '../types/academic';

interface BibtexModalProps {
  publication: Publication | null;
  onClose: () => void;
}

export const BibtexModal: React.FC<BibtexModalProps> = ({ publication, onClose }) => {
  const [format, setFormat] = useState<'bibtex' | 'apa'>('bibtex');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!publication) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Esc' || e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [publication, onClose]);

  if (!publication) return null;

  const apaCitation = `${publication.authors.join(', ')}${
    publication.year ? ` (${publication.year})` : ''
  }. ${publication.title}. ${publication.venue}${
    publication.volume ? `, ${publication.volume}` : ''
  }${publication.number ? `(${publication.number})` : ''}${
    publication.pages ? `, ${publication.pages}` : ''
  }.`;

  const activeText = format === 'bibtex' ? publication.bibtex : apaCitation;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore
    }
  };

  const handleDownloadBib = () => {
    const blob = new Blob([publication.bibtex + '\n'], { type: 'application/x-bibtex' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${publication.id}.bib`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cite-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-sm border border-line bg-paper-card p-6 shadow-2xl dark:border-night-line dark:bg-night-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4 dark:border-night-line">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-oxblood dark:text-brass">
              Cite Publication
            </p>
            <h3
              id="cite-modal-title"
              className="mt-1 font-serif text-xl font-semibold text-ink dark:text-night-ink"
            >
              {publication.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-sm p-1 text-ink-muted hover:bg-paper-deep hover:text-ink dark:text-night-muted dark:hover:bg-night-deep dark:hover:text-night-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFormat('bibtex')}
            className={`rounded-sm border px-3 py-1 font-mono text-xs transition-colors ${
              format === 'bibtex'
                ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-night'
                : 'border-line text-ink-soft dark:border-night-line dark:text-night-soft'
            }`}
          >
            BibTeX
          </button>
          <button
            type="button"
            onClick={() => setFormat('apa')}
            className={`rounded-sm border px-3 py-1 font-mono text-xs transition-colors ${
              format === 'apa'
                ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-night'
                : 'border-line text-ink-soft dark:border-night-line dark:text-night-soft'
            }`}
          >
            Plain / APA
          </button>
        </div>

        <pre className="mt-3 max-h-64 overflow-x-auto whitespace-pre-wrap rounded-sm border border-line bg-paper p-4 font-mono text-xs leading-relaxed text-ink dark:border-night-line dark:bg-night dark:text-night-ink">
          {activeText}
        </pre>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={handleDownloadBib}
            className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-paper px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt dark:border-night-line dark:bg-night dark:text-night-ink"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download .bib</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-sm border border-ink bg-ink px-4 py-2 text-xs font-medium text-paper transition-colors hover:bg-cobalt hover:border-cobalt dark:border-paper dark:bg-paper dark:text-night"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copied to Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Citation</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
