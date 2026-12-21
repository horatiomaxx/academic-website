import React, { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { publications } from '../data/publications';
import { researchThemes } from '../data/research';
import { Publication, ResearchTheme } from '../types/academic';
import { RichText } from './RichText';

const categories: Array<'All' | ResearchTheme['category']> = [
  'All',
  'Quantum Optics',
  'Nonlinear Optics',
  'Quantum Algorithm',
  'Others',
];

const isSelfAuthor = (name: string) => /wong/i.test(name);

const PublicationCard: React.FC<{ pub: Publication }> = ({ pub }) => (
  <article className="flex h-full flex-col rounded-sm border border-line bg-paper-card p-5 transition-colors hover:border-ink/40 dark:border-night-line dark:bg-night-card dark:hover:border-paper/30">
    {pub.year && (
      <p className="font-mono text-xs font-semibold text-ink-muted dark:text-night-muted">
        {pub.year}
      </p>
    )}

    <h4
      className={`${pub.year ? 'mt-2' : ''} font-serif text-lg font-semibold leading-snug text-ink sm:text-xl dark:text-night-ink`}
    >
      {pub.url ? (
        <a
          href={pub.url}
          target="_blank"
          rel="noreferrer"
          className="group inline text-[#1e436e] decoration-[#1e436e]/40 underline-offset-4 transition-colors hover:text-[#142d4c] hover:underline dark:text-[#7ca7d9] dark:hover:text-[#9ec2eb] dark:hover:decoration-[#7ca7d9]/40"
        >
          <span><RichText text={pub.title} /></span>
          <ExternalLink className="ml-1.5 inline h-3.5 w-3.5 align-baseline opacity-55 transition-opacity group-hover:opacity-100" />
        </a>
      ) : (
        <RichText text={pub.title} />
      )}
    </h4>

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
);

export const ResearchAndPublicationsSection: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<'All' | ResearchTheme['category']>('All');

  const visibleThemes =
    selectedCat === 'All'
      ? researchThemes
      : researchThemes.filter((t) => t.category === selectedCat);

  const unassignedPublications = useMemo(() => {
    const assignedIds = new Set(researchThemes.flatMap((t) => t.relatedPubIds));
    return publications.filter((pub) => !assignedIds.has(pub.id));
  }, []);

  return (
    <section
      id="research"
      className="relative border-b border-line/90 py-14 sm:py-20 dark:border-night-line"
    >
      <span id="publications" className="sr-only scroll-mt-24" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl dark:text-night-ink">
              Research &amp; Publications
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedCat === cat
                    ? 'border-ink bg-ink text-paper dark:border-paper dark:bg-paper dark:text-night'
                    : 'border-line bg-paper-card text-ink-soft hover:border-ink dark:border-night-line dark:bg-night-card dark:text-night-soft'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Research Pillars with Grouped Publications */}
        <div className="mt-8 space-y-8">
          {visibleThemes.map((theme) => {
            const pillarPubs = publications.filter((pub) =>
              theme.relatedPubIds.includes(pub.id)
            );

            return (
              <article
                key={theme.id}
                className="rounded-sm border border-line bg-paper-deep/40 p-6 sm:p-7 dark:border-night-line dark:bg-night-deep/65"
              >
                <div>
                  <h3 className="font-serif text-2xl font-semibold leading-snug text-ink dark:text-night-ink">
                    <RichText text={theme.title} />
                  </h3>
                  <p className="mt-3 max-w-4xl text-sm leading-relaxed text-ink-soft dark:text-night-soft">
                    <RichText text={theme.summary} />
                  </p>
                </div>

                {pillarPubs.length > 0 && (
                  <div className="mt-6 border-t border-line/70 pt-5 dark:border-night-line">
                    <p className="mb-3.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted dark:text-night-muted">
                      {pillarPubs.length === 1 ? 'Publication' : 'Publications'} ({pillarPubs.length})
                    </p>
                    <div
                      className={`grid gap-4 ${
                        pillarPubs.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'
                      }`}
                    >
                      {pillarPubs.map((pub) => (
                        <PublicationCard key={pub.id} pub={pub} />
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}

          {(selectedCat === 'All' || selectedCat === 'Others') &&
            unassignedPublications.length > 0 && (
              <article className="rounded-sm border border-line bg-paper-deep/40 p-6 sm:p-7 dark:border-night-line dark:bg-night-deep/65">
                <p className="mb-3.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-muted dark:text-night-muted">
                  Additional Publications ({unassignedPublications.length})
                </p>
                <div
                  className={`grid gap-4 ${
                    unassignedPublications.length === 1
                      ? 'grid-cols-1'
                      : 'grid-cols-1 md:grid-cols-2'
                  }`}
                >
                  {unassignedPublications.map((pub) => (
                    <PublicationCard key={pub.id} pub={pub} />
                  ))}
                </div>
              </article>
            )}

          {visibleThemes.length === 0 &&
            !(
              (selectedCat === 'All' || selectedCat === 'Others') &&
              unassignedPublications.length > 0
            ) && (
              <div className="rounded-sm border border-line bg-paper-deep/40 p-8 text-center text-sm text-ink-muted dark:border-night-line dark:bg-night-deep/65 dark:text-night-muted">
                No research projects or publications listed under this category yet.
              </div>
            )}
        </div>
      </div>
    </section>
  );
};
