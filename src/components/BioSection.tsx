import React from 'react';
import { academicProfile } from '../data/profile';
import { RichText } from './RichText';

export const BioSection: React.FC = () => {
  return (
    <section id="about" className="border-b border-line/90 py-14 sm:py-20 dark:border-night-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Heading */}
          <div className="lg:col-span-4">
            <h2 className="font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl dark:text-night-ink">
              Biography
            </h2>

            {/* Research Interests */}
            <div className="mt-8">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-ink-muted dark:text-night-muted">
                Core Research Interests
              </h3>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {academicProfile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-sm border border-line/90 bg-paper-deep/60 px-2.5 py-1 text-xs text-ink-soft dark:border-night-line dark:bg-night-card dark:text-night-soft"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bio Narrative */}
          <div className="lg:col-span-8">
            <div className="space-y-4 text-base leading-relaxed text-ink-soft sm:text-[17px] dark:text-night-soft">
              {academicProfile.bio.map((para, idx) => (
                <p key={idx}><RichText text={para} /></p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
