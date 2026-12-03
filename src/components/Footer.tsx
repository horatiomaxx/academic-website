import React from 'react';
import { ExternalLink, Mail, MapPin } from 'lucide-react';
import { academicProfile } from '../data/profile';

export const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-paper-deep/60 py-14 dark:bg-night-deep">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-line pb-10 md:grid-cols-12 dark:border-night-line">
          <div className="md:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-oxblood dark:text-brass">
              Get in Touch
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-ink dark:text-night-ink">
              Academic Correspondence & Collaborations
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft dark:text-night-soft">
              Open to discussions on Rydberg exciton photonics, microwave-to-optical quantum conversion, cavity nonlinear optics, and postdoctoral or research collaborations.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-ink-soft dark:text-night-soft">
              <a
                href={`mailto:${academicProfile.email}`}
                className="inline-flex items-center gap-2 font-mono text-xs font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-cobalt dark:text-night-ink"
              >
                <Mail className="h-4 w-4 text-cobalt dark:text-brass" />
                <span>{academicProfile.email}</span>
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted dark:text-night-muted">
                <MapPin className="h-4 w-4" />
                <span>{academicProfile.location}</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-end gap-2.5 md:col-span-5 md:items-end">
            <div className="flex flex-wrap gap-2">
              <a
                href={academicProfile.links.scholar}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-paper-card px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-cobalt hover:text-cobalt dark:border-night-line dark:bg-night-card dark:text-night-ink"
              >
                <span>Google Scholar</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={academicProfile.links.orcid}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-paper-card px-3 py-1.5 font-mono text-xs text-ink transition-colors hover:border-moss hover:text-moss dark:border-night-line dark:bg-night-card dark:text-night-ink"
              >
                <span>ORCID 0009-0008-7519-6905</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-2 font-mono text-xs text-ink-muted sm:flex-row dark:text-night-muted">
          <span>© {new Date().getFullYear()} {academicProfile.name}. All rights reserved.</span>
          <span>Built with React, Vite & Tailwind CSS</span>
        </div>
      </div>
    </footer>
  );
};
