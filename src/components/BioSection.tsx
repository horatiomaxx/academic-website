import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { academicProfile } from '../data/profile';

export const BioSection: React.FC = () => {
  const [mode, setMode] = useState<'short' | 'long'>('long');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text =
      mode === 'short' ? academicProfile.shortBio : academicProfile.longBio.join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  return (
    <section id="about" className="border-b border-line/90 py-14 sm:py-20 dark:border-night-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Heading + Bio Switcher */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-brass">
              Biography
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl dark:text-night-ink">
              Solid-state Rydberg optics & quantum algorithms.
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Biography length"
                className="inline-flex rounded-sm border border-line bg-paper-card p-0.5 dark:border-night-line dark:bg-night-card"
              >
                <button
                  type="button"
                  onClick={() => setMode('short')}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    mode === 'short'
                      ? 'bg-ink text-paper dark:bg-paper dark:text-night'
                      : 'text-ink-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink'
                  }`}
                >
                  Short Bio
                </button>
                <button
                  type="button"
                  onClick={() => setMode('long')}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                    mode === 'long'
                      ? 'bg-ink text-paper dark:bg-paper dark:text-night'
                      : 'text-ink-muted hover:text-ink dark:text-night-muted dark:hover:text-night-ink'
                  }`}
                >
                  Full Bio
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-paper-card px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-cobalt hover:text-cobalt dark:border-night-line dark:bg-night-card dark:text-night-soft dark:hover:border-brass dark:hover:text-brass"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-moss dark:text-brass" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Bio</span>
                  </>
                )}
              </button>
            </div>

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

          {/* Bio Narrative + Affiliations Strip */}
          <div className="lg:col-span-8">
            <div className="space-y-4 text-base leading-relaxed text-ink-soft sm:text-[17px] dark:text-night-soft">
              {mode === 'short' ? (
                <p className="rounded-sm border-l-2 border-oxblood bg-paper-card/70 p-5 font-serif text-xl leading-relaxed text-ink dark:border-brass dark:bg-night-card dark:text-night-ink">
                  {academicProfile.shortBio}
                </p>
              ) : (
                academicProfile.longBio.map((para, idx) => <p key={idx}>{para}</p>)
              )}
            </div>

            {/* Horizontal Affiliation Strip (inspired by Shayne Longpre) */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-3 dark:border-night-line">
              {academicProfile.affiliations.map((aff) => (
                <div
                  key={aff.name}
                  className="rounded-sm border border-line/80 bg-paper-card px-4 py-3 dark:border-night-line dark:bg-night-card"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-serif text-base font-semibold text-ink dark:text-night-ink">
                      {aff.name}
                    </span>
                    <span className="font-mono text-[11px] text-brass">{aff.period}</span>
                  </div>
                  <p className="mt-1 text-xs text-ink-muted dark:text-night-muted">{aff.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
