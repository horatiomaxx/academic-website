import React, { useEffect, useState } from 'react';
import { Camera, ExternalLink, X } from 'lucide-react';
import { conferences } from '../data/conferences';
import { ConferenceItem } from '../types/academic';
import { RichText } from './RichText';

export const ConferencesSection: React.FC = () => {
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const [lightboxItem, setLightboxItem] = useState<ConferenceItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  return (
    <section
      id="conferences"
      className="border-b border-line/90 bg-paper-deep/35 py-14 sm:py-20 dark:border-night-line dark:bg-night-deep/45"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-ink sm:text-4xl dark:text-night-ink">
            Conferences & Talks
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {conferences.map((item) => {
            const hasPhoto = Boolean(item.photoUrl?.trim()) && !failedPhotos[item.id];
            const isTalk = item.presentationType === 'Talk';

            return (
              <article
                key={item.id}
                className="flex h-full flex-col overflow-hidden rounded-sm border border-line bg-paper-card transition-colors hover:border-ink/40 dark:border-night-line dark:bg-night-card dark:hover:border-paper/30"
              >
                {/* Photo Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line/80 bg-paper/80 dark:border-night-line dark:bg-night/70">
                  {hasPhoto ? (
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      aria-label={`Enlarge photo from ${item.conference}`}
                      className="group block h-full w-full cursor-zoom-in focus:outline-none"
                    >
                      <img
                        src={item.photoUrl}
                        alt={item.photoAlt ?? `${item.conference} (${item.presentationType})`}
                        onError={() =>
                          setFailedPhotos((prev) => ({
                            ...prev,
                            [item.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-paper-card text-ink-muted dark:border-night-line dark:bg-night-card dark:text-night-muted">
                        <Camera className="h-5 w-5" />
                      </div>
                      <p className="mt-3 font-serif text-base font-medium text-ink dark:text-night-ink">
                        Conference Photo
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-ink-muted dark:text-night-muted">
                        Add photo in public/media/conferences/
                      </p>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-sm px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        isTalk
                          ? 'bg-cobalt/15 text-cobalt dark:bg-brass/20 dark:text-brass'
                          : 'bg-oxblood/15 text-oxblood dark:bg-moss/25 dark:text-paper'
                      }`}
                    >
                      {item.presentationType}
                    </span>
                    <span className="font-mono text-xs text-ink-muted dark:text-night-muted">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-lg font-semibold leading-snug text-ink sm:text-xl dark:text-night-ink">
                    {item.url?.trim() ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline text-[#1e436e] decoration-[#1e436e]/40 underline-offset-4 transition-colors hover:text-[#142d4c] hover:underline dark:text-[#7ca7d9] dark:hover:text-[#9ec2eb] dark:hover:decoration-[#7ca7d9]/40"
                      >
                        <span><RichText text={item.title} /></span>
                        <ExternalLink className="ml-1.5 inline h-3.5 w-3.5 align-baseline opacity-55 transition-opacity group-hover:opacity-100" />
                      </a>
                    ) : (
                      <RichText text={item.title} />
                    )}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-ink-soft dark:text-night-soft">
                    {item.conference}
                    {item.location?.trim() && (
                      <>
                        {' · '}
                        <span className="font-normal text-ink-muted dark:text-night-muted">
                          {item.location}
                        </span>
                      </>
                    )}
                  </p>

                  {item.description?.trim() && (
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted dark:text-night-muted">
                      <RichText text={item.description} />
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Photo Lightbox */}
      {lightboxItem && lightboxItem.photoUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.conference}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm dark:bg-night/90"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-sm border border-line bg-paper-card shadow-2xl dark:border-night-line dark:bg-night-card"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper-card/90 text-ink transition-colors hover:border-ink dark:border-night-line dark:bg-night-card/90 dark:text-night-ink"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="max-h-[75vh] overflow-hidden bg-paper dark:bg-night">
              <img
                src={lightboxItem.photoUrl}
                alt={
                  lightboxItem.photoAlt ??
                  `${lightboxItem.conference} (${lightboxItem.presentationType})`
                }
                className="mx-auto max-h-[75vh] w-full object-contain"
              />
            </div>

            <div className="border-t border-line px-5 py-3.5 dark:border-night-line">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-serif text-base font-semibold text-ink dark:text-night-ink">
                  {lightboxItem.conference} · {lightboxItem.presentationType}
                </p>
                <span className="font-mono text-xs text-ink-muted dark:text-night-muted">
                  {lightboxItem.date}
                  {lightboxItem.location?.trim() ? ` · ${lightboxItem.location}` : ''}
                </span>
              </div>
              {lightboxItem.photoCaption?.trim() && (
                <p className="mt-1 text-sm text-ink-soft dark:text-night-soft">
                  {lightboxItem.photoCaption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
