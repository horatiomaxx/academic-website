import React, { useMemo, useState } from 'react';
import { Download, ExternalLink, Quote, Search, X } from 'lucide-react';
import { publications } from '../data/publications';
import { Publication, PublicationType } from '../types/academic';
import { BibtexModal } from './BibtexModal';

interface PublicationsSectionProps {
  subsetFilter: { ids: string[]; label: string } | null;
  onClearSubsetFilter: () => void;
}

const typeOptions: Array<'All' | PublicationType> = [
  'All',
  'Journal',
  'Preprint',
  'Thesis',
  'Modelling',
];

const isSelfAuthor = (name: string) => /wong/i.test(name);

export const PublicationsSection: React.FC<PublicationsSectionProps> = ({
  subsetFilter,
  onClearSubsetFilter,
}) => {
  const [selectedType, setSelectedType] = useState<'All' | PublicationType>('All');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [activeCitePub, setActiveCitePub] = useState<Publication | null>(null);
  const [expandedPubId, setExpandedPubId] = useState<string | null>('wong2026cavity');

  const allTopics = useMemo(() => {
    const s = new Set<string>();
    publications.forEach((p) => p.topics.forEach((t) => s.add(t)));
    return ['All', ...Array.from(s)];
  }, []);

  const filtered = useMemo(() => {
    return publications.filter((pub) => {
      if (subsetFilter && !subsetFilter.ids.includes(pub.id)) return false;
      if (selectedType !== 'All' && pub.type !== selectedType) return false;
      if (selectedTopic !== 'All' && !pub.topics.includes(selectedTopic)) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = [pub.title, pub.venue, pub.summary, ...pub.authors, ...pub.topics]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [subsetFilter, selectedType, selectedTopic, query]);

  const handleExportAllBib = () => {
    const content = publications.map((p) => p.bibtex).join('\n\n') + '\n';
    const blob = new Blob([content], { type: 'application/x-bibtex' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'horatio-wong-publications.bib';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="publications"
      className="border-b border-line/90 py-14 sm:py-20 dark:border-night-line"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-oxblood dark:text-brass">
              Scholarly Record
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl dark:text-night-ink">
              Publications & Thesis
            </h2>
          </div>

          <button
            type="button"
            onClick={handleExportAllBib}
            className="inline-flex items-center gap-1.5 self-start rounded-sm border border-line bg-paper-card px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt sm:self-auto dark:border-night-line dark:bg-night-card dark:text-night-ink dark:hover:border-brass dark:hover:text-brass"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Export All (.bib)</span>
          </button>
        </div>

        {/* Active Research-Pillar Banner */}
        {subsetFilter && (
          <div className="mt-5 flex items-center justify-between rounded-sm border border-cobalt/40 bg-cobalt/10 px-4 py-2.5 text-xs text-cobalt dark:border-brass/40 dark:bg-brass/15 dark:text-brass">
            <span>
              Showing outputs linked to research pillar: <strong>{subsetFilter.label}</strong>
            </span>
            <button
              type="button"
              onClick={onClearSubsetFilter}
              className="inline-flex items-center gap-1 font-mono font-semibold hover:underline"
            >
              <span>Show all</span>
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Search & Filters */}
        <div className="mt-6 space-y-3 rounded-sm border border-line bg-paper-card p-4 dark:border-night-line dark:bg-night-card">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted dark:text-night-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, co-author (e.g. Gallagher, Jones, Kendon), venue, or keyword..."
                className="w-full rounded-sm border border-line bg-paper py-2 pl-9 pr-8 text-sm text-ink placeholder:text-ink-muted focus:border-cobalt focus:outline-none dark:border-night-line dark:bg-night dark:text-night-ink dark:placeholder:text-night-muted dark:focus:border-brass"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-ink-muted hover:text-ink dark:text-night-muted"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {typeOptions.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`rounded-sm border px-2.5 py-1.5 font-mono text-xs transition-colors ${
                    selectedType === type
                      ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-night'
                      : 'border-line bg-paper text-ink-soft hover:border-ink dark:border-night-line dark:bg-night dark:text-night-soft'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-t border-line/60 pt-3 dark:border-night-line">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-ink-muted dark:text-night-muted">
              Topic:
            </span>
            {allTopics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-full px-2.5 py-0.5 text-xs transition-colors ${
                  selectedTopic === topic
                    ? 'bg-oxblood text-paper dark:bg-brass dark:text-night'
                    : 'bg-paper-deep/70 text-ink-soft hover:bg-paper-deep dark:bg-night-deep dark:text-night-soft'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Publications List */}
        <div className="mt-6 space-y-4">
          {filtered.length === 0 ? (
            <div className="rounded-sm border border-line bg-paper-card p-8 text-center text-sm text-ink-muted dark:border-night-line dark:bg-night-card dark:text-night-muted">
              No publications match the current filter criteria.
            </div>
          ) : (
            filtered.map((pub) => {
              const isExpanded = expandedPubId === pub.id;
              return (
                <article
                  key={pub.id}
                  className="rounded-sm border border-line bg-paper-card p-5 transition-colors hover:border-ink/40 sm:p-6 dark:border-night-line dark:bg-night-card dark:hover:border-paper/30"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-sm border border-line bg-paper px-2 py-0.5 font-mono text-[11px] font-medium text-ink-soft dark:border-night-line dark:bg-night dark:text-night-soft">
                        {pub.type}
                      </span>
                      {pub.firstAuthor && (
                        <span className="rounded-sm bg-oxblood/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-oxblood dark:bg-brass/20 dark:text-brass">
                          First / Sole Author
                        </span>
                      )}
                      {pub.arxivId && (
                        <span className="font-mono text-xs text-cobalt dark:text-brass">
                          arXiv:{pub.arxivId}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs font-semibold text-ink-muted dark:text-night-muted">
                      {pub.year ?? 'Research Output'}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-xl font-semibold leading-snug text-ink sm:text-2xl dark:text-night-ink">
                    {pub.url ? (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-cobalt dark:hover:text-brass"
                      >
                        {pub.title}
                      </a>
                    ) : (
                      pub.title
                    )}
                  </h3>

                  {/* Authors with Horatio highlighted */}
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-night-soft">
                    {pub.authors.map((author, idx) => (
                      <React.Fragment key={author}>
                        {idx > 0 && ', '}
                        {isSelfAuthor(author) ? (
                          <strong className="font-semibold text-ink underline decoration-oxblood/70 decoration-2 underline-offset-4 dark:text-night-ink dark:decoration-brass">
                            {author}
                          </strong>
                        ) : (
                          <span>{author}</span>
                        )}
                      </React.Fragment>
                    ))}
                  </p>

                  {/* Venue line */}
                  <p className="mt-1.5 font-serif text-base italic text-ink-muted dark:text-night-muted">
                    {pub.venue}
                    {pub.volume ? `, Vol. ${pub.volume}` : ''}
                    {pub.number ? ` (${pub.number})` : ''}
                    {pub.pages ? `, pp. ${pub.pages}` : ''}
                    {pub.publisher ? ` · ${pub.publisher}` : ''}
                  </p>

                  {isExpanded && (
                    <p className="mt-3.5 rounded-sm border-l-2 border-cobalt bg-paper/70 px-4 py-2.5 text-sm leading-relaxed text-ink-soft dark:border-brass dark:bg-night/70 dark:text-night-soft">
                      {pub.summary}
                    </p>
                  )}

                  {/* Action Row */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line/60 pt-3.5 dark:border-night-line">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveCitePub(pub)}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-paper px-3 py-1 font-mono text-xs font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt dark:border-night-line dark:bg-night dark:text-night-ink dark:hover:border-brass dark:hover:text-brass"
                      >
                        <Quote className="h-3 w-3" />
                        <span>Cite / BibTeX</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpandedPubId(isExpanded ? null : pub.id)}
                        className="rounded-sm border border-transparent px-2.5 py-1 font-mono text-xs text-ink-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
                      >
                        {isExpanded ? 'Hide Overview' : 'Overview'}
                      </button>

                      {pub.url && (
                        <a
                          href={pub.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-sm border border-line bg-paper px-3 py-1 font-mono text-xs font-medium text-cobalt transition-colors hover:bg-cobalt hover:text-paper dark:border-night-line dark:bg-night dark:text-brass dark:hover:bg-brass dark:hover:text-night"
                        >
                          <span>{pub.arxivId ? 'arXiv' : 'Paper'}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {pub.topics.map((topic) => (
                        <span
                          key={topic}
                          onClick={() => setSelectedTopic(topic)}
                          className="cursor-pointer font-mono text-[11px] text-ink-muted hover:text-oxblood dark:text-night-muted dark:hover:text-brass"
                        >
                          #{topic.replace(/\s+/g, '')}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>

      <BibtexModal publication={activeCitePub} onClose={() => setActiveCitePub(null)} />
    </section>
  );
};
