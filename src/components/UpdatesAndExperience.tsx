import React from 'react';
import { ExternalLink } from 'lucide-react';
import { recentUpdates, skillGroups, timelineItems } from '../data/timeline';

export const UpdatesAndExperience: React.FC = () => {
  return (
    <>
      {/* Recent Updates */}
      <section
        id="updates"
        className="border-b border-line/90 bg-paper-deep/35 py-14 sm:py-20 dark:border-night-line dark:bg-night-deep/45"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-moss dark:text-brass">
                Chronicle
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl dark:text-night-ink">
                Recent Updates
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted dark:text-night-muted">
                Milestones across preprints, journal publications, and doctoral research at Durham University.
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
                      <span>{upd.text} </span>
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

      {/* Experience & Technical Toolkit */}
      <section
        id="experience"
        className="border-b border-line/90 py-14 sm:py-20 dark:border-night-line"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Timeline */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-cobalt dark:text-brass">
                Academic Background
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl dark:text-night-ink">
                Education & Research
              </h2>

              <div className="mt-8 space-y-6 border-l border-line pl-6 dark:border-night-line">
                {timelineItems.map((item) => (
                  <div key={item.id} className="relative">
                    <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-paper bg-oxblood dark:border-night dark:bg-brass" />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl font-semibold text-ink dark:text-night-ink">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs text-brass">{item.period}</span>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-cobalt dark:text-night-soft">
                      {item.institution} · <span className="font-normal text-ink-muted dark:text-night-muted">{item.location}</span>
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-ink-soft dark:text-night-soft">
                      {item.description.map((bullet, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-ink-muted">·</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    {item.highlights && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="rounded-sm border border-line bg-paper-card px-2 py-0.5 font-mono text-[11px] text-ink-muted dark:border-night-line dark:bg-night-card dark:text-night-muted"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Toolkit */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-oxblood dark:text-brass">
                Methods & Instrumentation
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl dark:text-night-ink">
                Technical Toolkit
              </h2>

              <div className="mt-8 space-y-5">
                {skillGroups.map((group) => (
                  <div
                    key={group.category}
                    className="rounded-sm border border-line bg-paper-card p-5 dark:border-night-line dark:bg-night-card"
                  >
                    <h3 className="font-serif text-lg font-semibold text-ink dark:text-night-ink">
                      {group.category}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-sm border border-line/80 bg-paper px-2.5 py-1 text-xs text-ink-soft dark:border-night-line dark:bg-night dark:text-night-soft"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
