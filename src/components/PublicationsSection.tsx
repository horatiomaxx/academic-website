import React, { useMemo } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { publications } from '../data/publications';

interface PublicationsSectionProps {
  subsetFilter: { ids: string[]; label: string } | null;
  onClearSubsetFilter: () => void;
}

const isSelfAuthor = (name: string) => /wong/i.test(name);

export const PublicationsSection: React.FC<PublicationsSectionProps> = ({
  subsetFilter,
  onClearSubsetFilter,
}) => {
  const filtered = useMemo(() => {
    if (!subsetFilter) return publications;
    return publications.filter((pub) => subsetFilter.ids.includes(pub.id));
  }, [subsetFilter]);

  return (
    <section
      id="publications"
      className="border-b border-line/90 py-14 sm:py-20 dark:border-night-line"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div>
          <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl dark:text-night-ink">
            Publications
          </h2>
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

        {/* Publications Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.length === 0 ? (
            <div className="rounded-sm border border-line bg-paper-card p-8 text-center text-sm text-ink-muted md:col-span-2 dark:border-night-line dark:bg-night-card dark:text-night-muted">
              No publications match the current selection.
            </div>
          ) : (
            filtered.map((pub) => (
              <article
                key={pub.id}
                className="flex h-full flex-col rounded-sm border border-line bg-paper-card p-5 transition-colors hover:border-ink/40 dark:border-night-line dark:bg-night-card dark:hover:border-paper/30"
              >
                {pub.year && (
                  <p className="font-mono text-xs font-semibold text-ink-muted dark:text-night-muted">
                    {pub.year}
                  </p>
                )}

                <h3
                  className={`${pub.year ? 'mt-2' : ''} font-serif text-lg font-semibold leading-snug text-ink sm:text-xl dark:text-night-ink`}
                >
                  {pub.url ? (
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline text-[#1e436e] decoration-[#1e436e]/40 underline-offset-4 transition-colors hover:text-[#142d4c] hover:underline dark:text-[#7ca7d9] dark:hover:text-[#9ec2eb] dark:hover:decoration-[#7ca7d9]/40"
                    >
                      <span>{pub.title}</span>
                      <ExternalLink className="ml-1.5 inline h-3.5 w-3.5 align-baseline opacity-55 transition-opacity group-hover:opacity-100" />
                    </a>
                  ) : (
                    pub.title
                  )}
                </h3>

                {/* Authors with Horatio highlighted */}
                <p className="mt-2.5 text-sm leading-relaxed text-ink-soft dark:text-night-soft">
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
                <p className="mt-auto pt-3 font-serif text-base italic text-ink-muted dark:text-night-muted">
                  {pub.venue}
                  {pub.volume ? `, Vol. ${pub.volume}` : ''}
                  {pub.number ? ` (${pub.number})` : ''}
                  {pub.pages ? `, pp. ${pub.pages}` : ''}
                  {pub.publisher ? ` · ${pub.publisher}` : ''}
                </p>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
};
