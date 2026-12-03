import React, { useState } from 'react';
import { BookOpen, ExternalLink, FileText, GraduationCap, User } from 'lucide-react';
import { academicProfile } from '../data/profile';
import { publications } from '../data/publications';

export const Hero: React.FC = () => {
  const [imgError, setImgError] = useState(false);
  const hasPhoto = Boolean(academicProfile.photoUrl) && !imgError;

  return (
    <section className="relative border-b border-line/90 py-12 sm:py-16 lg:py-20 dark:border-night-line">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Editorial Column */}
        <div className="lg:col-span-7">
          <h1 className="font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-ink sm:text-5xl lg:text-6xl dark:text-night-ink">
            {academicProfile.name}
          </h1>
          <p className="mt-3 font-serif text-xl text-ink-soft sm:text-2xl dark:text-night-soft">
            {academicProfile.role}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg dark:text-night-soft">
            {academicProfile.heroTagline}
          </p>

          {/* Resource Links */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <a
              href={academicProfile.links.scholar}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-ink bg-ink px-3.5 py-2 text-xs font-medium text-paper transition-colors hover:bg-cobalt hover:border-cobalt dark:border-paper dark:bg-paper dark:text-night dark:hover:bg-brass dark:hover:border-brass"
            >
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Google Scholar</span>
              <ExternalLink className="h-3 w-3 opacity-75" />
            </a>
            <a
              href={academicProfile.links.orcid}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-line bg-paper-card px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-moss hover:text-moss dark:border-night-line dark:bg-night-card dark:text-night-ink dark:hover:border-brass dark:hover:text-brass"
            >
              <span className="font-mono text-[11px] font-bold text-moss dark:text-brass">iD</span>
              <span>ORCID</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={academicProfile.links.arxiv}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-line bg-paper-card px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-oxblood hover:text-oxblood dark:border-night-line dark:bg-night-card dark:text-night-ink dark:hover:border-brass dark:hover:text-brass"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>arXiv Papers</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            <a
              href="#publications"
              className="inline-flex items-center gap-2 border border-line bg-paper-card px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt dark:border-night-line dark:bg-night-card dark:text-night-ink"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Publications ({publications.length})</span>
            </a>
          </div>
        </div>

        {/* Profile Photo Frame */}
        <div className="lg:col-span-5">
          <div className="mx-auto w-full max-w-sm rounded-sm border border-line bg-paper-card p-3.5 shadow-[0_20px_50px_rgba(32,29,24,0.08)] lg:ml-auto lg:mr-0 dark:border-night-line dark:bg-night-card dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-line/70 bg-paper/80 dark:border-night-line dark:bg-night/70">
              {hasPhoto ? (
                <img
                  src={academicProfile.photoUrl}
                  alt={academicProfile.name}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-line bg-paper-card text-ink-muted dark:border-night-line dark:bg-night-card dark:text-night-muted">
                    <User className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-serif text-lg font-medium text-ink dark:text-night-ink">
                    Profile Photo
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-ink-muted dark:text-night-muted">
                    Set photoUrl in src/data/profile.ts
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
