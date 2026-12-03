import React, { useState } from 'react';
import { ArrowDownRight, ChevronDown, ChevronUp } from 'lucide-react';
import { researchThemes } from '../data/research';
import { ResearchTheme } from '../types/academic';

interface ResearchSectionProps {
  onSelectTopicFilter: (pubIds: string[], label: string) => void;
}

const categories: Array<'All' | ResearchTheme['category']> = [
  'All',
  'Quantum Optics',
  'Nonlinear Photonics',
  'Theory & Modelling',
  'Quantum Computing',
];

export const ResearchSection: React.FC<ResearchSectionProps> = ({ onSelectTopicFilter }) => {
  const [selectedCat, setSelectedCat] = useState<'All' | ResearchTheme['category']>('All');
  const [expandedId, setExpandedId] = useState<string | null>('mw-optical-transduction');

  const visible =
    selectedCat === 'All'
      ? researchThemes
      : researchThemes.filter((t) => t.category === selectedCat);

  return (
    <section
      id="research"
      className="border-b border-line/90 bg-paper-deep/45 py-14 sm:py-20 dark:border-night-line dark:bg-night-deep/60"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cobalt dark:text-brass">
              Research Programme
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl dark:text-night-ink">
              Research Pillars & Projects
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

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((theme) => {
            const isExpanded = expandedId === theme.id;
            return (
              <article
                key={theme.id}
                className="flex flex-col justify-between rounded-sm border border-line bg-paper-card p-6 transition-shadow hover:shadow-md dark:border-night-line dark:bg-night-card"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-oxblood dark:text-brass">
                    {theme.eyebrow}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-ink dark:text-night-ink">
                    {theme.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-night-soft">
                    {theme.summary}
                  </p>

                  {/* Key Physics Metrics */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {theme.keyMetrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-sm bg-cobalt/10 px-2.5 py-0.5 font-mono text-[11px] text-cobalt dark:bg-brass/15 dark:text-brass"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  {isExpanded && (
                    <div className="mt-4 border-t border-line/70 pt-3.5 text-sm leading-relaxed text-ink-soft dark:border-night-line dark:text-night-soft">
                      {theme.details}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-4 dark:border-night-line">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : theme.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-ink-soft hover:text-ink dark:text-night-soft dark:hover:text-night-ink"
                  >
                    {isExpanded ? (
                      <>
                        <span>Hide technical note</span>
                        <ChevronUp className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        <span>Read technical note</span>
                        <ChevronDown className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>

                  <a
                    href="#publications"
                    onClick={() => onSelectTopicFilter(theme.relatedPubIds, theme.title)}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-cobalt hover:underline dark:text-brass"
                  >
                    <span>
                      Related outputs ({theme.relatedPubIds.length})
                    </span>
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
