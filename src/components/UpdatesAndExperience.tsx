import React from 'react';
import { ExternalLink } from 'lucide-react';
import { recentUpdates } from '../data/timeline';
import { RichText } from './RichText';

export const UpdatesAndExperience: React.FC = () => {
  return (
      <section
        id="updates"
        className="border-b border-line/90 py-14 sm:py-20 dark:border-night-line"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl dark:text-night-ink">
                Recent Updates
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted dark:text-night-muted">
                Selected personal milestones, fellowships, and awards.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-line border-y border-line dark:divide-night-line dark:border-night-line">
                {recentUpdates.map((upd) => (
                  <div
                    key={upd.id}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                  >
                    <div className="flex items-center gap-2 sm:col-span-3">
                      <span className="font-mono text-xs font-semibold text-ink dark:text-night-ink">
                        {upd.date}
                      </span>
                      <span className="rounded-sm bg-paper-card px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-muted border border-line/70 dark:border-night-line dark:bg-night-card dark:text-night-muted">
                        {upd.badge}
                      </span>
                    </div>
                    <div className="text-sm leading-relaxed text-ink-soft sm:col-span-9 dark:text-night-soft">
                      <span>
                        <RichText text={upd.text} />
                        {upd.linkUrl && upd.linkLabel ? ' ' : null}
                      </span>
                      {upd.linkUrl && upd.linkLabel && (
                        <a
                          href={upd.linkUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-cobalt underline underline-offset-4 hover:text-oxblood dark:text-brass"
                        >
                          <span>{upd.linkLabel}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
  );
};
