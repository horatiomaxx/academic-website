import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Crop, ExternalLink, GraduationCap, Linkedin, Upload, User } from 'lucide-react';
import { academicProfile } from '../data/profile';
import { publications } from '../data/publications';
import { ProfilePhotoCropModal } from './ProfilePhotoCropModal';

interface CropSession {
  src: string;
  mimeType: string;
  isObjectUrl: boolean;
}

export const Hero: React.FC = () => {
  const isDev = import.meta.env.DEV;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imgError, setImgError] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [cacheBust, setCacheBust] = useState<number>(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [cropSession, setCropSession] = useState<CropSession | null>(null);

  const basePhotoUrl = uploadedUrl ?? academicProfile.photoUrl;
  const photoSrc = basePhotoUrl && cacheBust ? `${basePhotoUrl}?v=${cacheBust}` : basePhotoUrl;
  const hasPhoto = Boolean(basePhotoUrl) && !imgError;

  useEffect(() => {
    return () => {
      if (cropSession?.isObjectUrl) {
        URL.revokeObjectURL(cropSession.src);
      }
    };
  }, [cropSession]);

  const openFilePicker = () => {
    setUploadError('');
    fileInputRef.current?.click();
  };

  const openAdjustModal = () => {
    if (!photoSrc) return;
    setUploadError('');
    setCropSession({
      src: photoSrc,
      mimeType: basePhotoUrl.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg',
      isObjectUrl: false,
    });
  };

  const closeCropModal = () => {
    setCropSession((prev) => {
      if (prev?.isObjectUrl) {
        URL.revokeObjectURL(prev.src);
      }
      return null;
    });
    setUploadError('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploadError('');
    const objectUrl = URL.createObjectURL(file);
    setCropSession({
      src: objectUrl,
      mimeType: file.type || 'image/jpeg',
      isObjectUrl: true,
    });
  };

  const handleSaveCropped = async (croppedBlob: Blob, outputMimeType: string) => {
    setIsUploading(true);
    setUploadError('');
    try {
      const res = await fetch('/__upload-profile-photo', {
        method: 'POST',
        headers: {
          'Content-Type': outputMimeType,
        },
        body: croppedBlob,
      });
      const data = (await res.json().catch(() => ({}))) as { photoUrl?: string; error?: string };
      if (!res.ok || !data.photoUrl) {
        throw new Error(data.error || 'Could not save cropped profile photo.');
      }
      setUploadedUrl(data.photoUrl);
      setCacheBust(Date.now());
      setImgError(false);
      closeCropModal();
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Could not save cropped profile photo.');
    } finally {
      setIsUploading(false);
    }
  };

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
              href="#publications"
              className="inline-flex items-center gap-2 border border-line bg-paper-card px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt dark:border-night-line dark:bg-night-card dark:text-night-ink"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Publications ({publications.length})</span>
            </a>
            <a
              href={academicProfile.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-line bg-paper-card px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt dark:border-night-line dark:bg-night-card dark:text-night-ink dark:hover:border-brass dark:hover:text-brass"
            >
              <Linkedin className="h-3.5 w-3.5 text-cobalt dark:text-brass" />
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          </div>
        </div>

        {/* Profile Photo Frame */}
        <div className="lg:col-span-5">
          <div className="mx-auto w-full max-w-sm rounded-sm border border-line bg-paper-card p-3.5 shadow-[0_20px_50px_rgba(32,29,24,0.08)] lg:ml-auto lg:mr-0 dark:border-night-line dark:bg-night-card dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            {isDev && (
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                onChange={handleFileChange}
                className="hidden"
              />
            )}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-line/70 bg-paper/80 dark:border-night-line dark:bg-night/70">
              {hasPhoto ? (
                <>
                  <img
                    src={photoSrc}
                    alt={academicProfile.name}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                  {isDev && (
                    <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={openAdjustModal}
                        disabled={isUploading}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-paper-card/90 px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink shadow-sm backdrop-blur-sm transition-colors hover:border-cobalt hover:text-cobalt disabled:opacity-60 dark:border-night-line dark:bg-night-card/90 dark:text-night-ink dark:hover:border-brass dark:hover:text-brass"
                      >
                        <Crop className="h-3.5 w-3.5" />
                        <span>Adjust</span>
                      </button>
                      <button
                        type="button"
                        onClick={openFilePicker}
                        disabled={isUploading}
                        className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-paper-card/90 px-2.5 py-1.5 font-mono text-[11px] font-medium text-ink shadow-sm backdrop-blur-sm transition-colors hover:border-cobalt hover:text-cobalt disabled:opacity-60 dark:border-night-line dark:bg-night-card/90 dark:text-night-ink dark:hover:border-brass dark:hover:text-brass"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>Change</span>
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-line bg-paper-card text-ink-muted dark:border-night-line dark:bg-night-card dark:text-night-muted">
                    <User className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-serif text-lg font-medium text-ink dark:text-night-ink">
                    Profile Photo
                  </p>
                  {isDev ? (
                    <>
                      <button
                        type="button"
                        onClick={openFilePicker}
                        disabled={isUploading}
                        className="mt-4 inline-flex items-center gap-2 rounded-sm border border-ink bg-ink px-4 py-2 font-mono text-xs font-medium text-paper transition-colors hover:border-cobalt hover:bg-cobalt disabled:opacity-60 dark:border-paper dark:bg-paper dark:text-night dark:hover:border-brass dark:hover:bg-brass"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>{isUploading ? 'Uploading...' : 'Upload Photo'}</span>
                      </button>
                      <p className="mt-2.5 font-mono text-[10px] text-ink-muted dark:text-night-muted">
                        Saves to public/media/ &amp; updates profile.ts
                      </p>
                    </>
                  ) : (
                    <p className="mt-1 font-mono text-[11px] text-ink-muted dark:text-night-muted">
                      Set photoUrl in src/data/profile.ts
                    </p>
                  )}
                </div>
              )}
            </div>
            {isDev && uploadError && !cropSession && (
              <p className="mt-2 font-mono text-[11px] text-oxblood dark:text-brass">
                {uploadError}
              </p>
            )}
          </div>
        </div>
      </div>

      {isDev && cropSession && (
        <ProfilePhotoCropModal
          imageSrc={cropSession.src}
          mimeType={cropSession.mimeType}
          isSaving={isUploading}
          error={uploadError}
          onCancel={closeCropModal}
          onSave={handleSaveCropped}
        />
      )}
    </section>
  );
};
