import React from 'react';
import { ArrowRight, Award, ExternalLink } from 'lucide-react';
import { teachingProfile } from '../data/teaching';

export const TeachingSection: React.FC = () => {
  const {
    credential,
    inquiryCtaLabel,
    inquiryNote,
    overview,
    roles,
    subjects,
    superprofUrl,
  } = teachingProfile;
  const trimmedSuperprofUrl = superprofUrl?.trim() ?? '';
  const hasSuperprof = Boolean(trimmedSuperprofUrl);

  return (
    <section
      id="teaching"
      className="border-b border-line/90 py-14 sm:py-20 dark:border-night-line"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading, Overview, Accreditation & Inquiry */}
          <div className="lg:col-span-4">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl dark:text-night-ink">
              Teaching
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted dark:text-night-muted">
              {overview}
            </p>

            {/* AFHEA Accreditation Card */}
            <div className="mt-6 rounded-sm border border-line bg-paper-card p-5 dark:border-night-line dark:bg-night-card">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-cobalt dark:text-brass">
                <Award className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {credential.issuer} · {credential.year}
                </span>
              </div>
              <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-ink dark:text-night-ink">
                {credential.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft dark:text-night-soft">
                {credential.detail}
              </p>
            </div>

            {/* Contact Inquiry Callout */}
            <div className="mt-6 rounded-sm border border-line/80 bg-paper-deep/40 p-4 dark:border-night-line dark:bg-night-deep/60">
              <p className="text-sm leading-relaxed text-ink-soft dark:text-night-soft">
                {inquiryNote}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cobalt underline underline-offset-4 transition-colors hover:text-oxblood dark:text-brass dark:hover:text-night-ink"
                >
                  <span>{inquiryCtaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                {hasSuperprof && (
                  <a
                    href={trimmedSuperprofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cobalt underline underline-offset-4 transition-colors hover:text-oxblood dark:text-brass dark:hover:text-night-ink"
                  >
                    <span>Superprof Profile</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Experience, Pedagogical Strengths & Subjects */}
          <div className="space-y-8 lg:col-span-8">
            {/* Teaching Experience */}
            <div className="space-y-5">
              {roles.map((item) => (
                <article
                  key={item.id}
                  className="rounded-sm border border-line bg-paper-card p-6 dark:border-night-line dark:bg-night-card"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cobalt dark:text-brass">
                      {item.category}
                    </span>
                    <span className="font-mono text-xs text-ink-muted dark:text-night-muted">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-ink sm:text-2xl dark:text-night-ink">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-ink-muted dark:text-night-muted">
                    {item.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft dark:text-night-soft">
                    {item.summary}
                  </p>

                  {item.category === 'Tutoring' && hasSuperprof && (
                    <a
                      href={trimmedSuperprofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cobalt underline underline-offset-4 transition-colors hover:text-oxblood dark:text-brass dark:hover:text-night-ink"
                    >
                      <span>View Superprof profile</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </article>
              ))}
            </div>

            {/* Subjects & Levels */}
            <div className="border-t border-line/80 pt-5 dark:border-night-line">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-muted dark:text-night-muted">
                Subjects &amp; Levels
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {subjects.map((group) => (
                  <div key={group.level}>
                    <h4 className="font-serif text-base font-semibold text-ink dark:text-night-ink">
                      {group.level}
                    </h4>
                    <ul className="mt-2 space-y-1 text-xs leading-relaxed text-ink-soft dark:text-night-soft">
                      {group.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
