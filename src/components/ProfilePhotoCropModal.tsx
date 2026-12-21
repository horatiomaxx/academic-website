import React, { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';

interface ProfilePhotoCropModalProps {
  imageSrc: string;
  mimeType: string;
  isSaving: boolean;
  error?: string;
  onCancel: () => void;
  onSave: (croppedBlob: Blob, outputMimeType: string) => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.15;
const OUTPUT_WIDTH = 1000;
const OUTPUT_HEIGHT = 1250;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const ProfilePhotoCropModal: React.FC<ProfilePhotoCropModalProps> = ({
  imageSrc,
  mimeType,
  isSaving,
  error,
  onCancel,
  onSave,
}) => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const [frameSize, setFrameSize] = useState<{ w: number; h: number }>({ w: 300, h: 375 });
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number } | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState('');

  // Reset framing whenever imageSrc changes
  useEffect(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setNaturalSize(null);
    setLocalError('');
  }, [imageSrc]);

  // Measure the crop frame accurately across resizes
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setFrameSize({ w: rect.width, h: rect.height });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Capture natural dimensions if image is already cached/loaded
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0 && img.naturalHeight > 0) {
      setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
    }
  }, [imageSrc]);

  // Escape key closes the modal when not saving
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSaving) {
        onCancel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSaving, onCancel]);

  const baseScale = naturalSize
    ? Math.max(frameSize.w / naturalSize.w, frameSize.h / naturalSize.h)
    : 1;
  const totalScale = baseScale * zoom;
  const dispW = naturalSize ? naturalSize.w * totalScale : frameSize.w;
  const dispH = naturalSize ? naturalSize.h * totalScale : frameSize.h;
  const maxOffsetX = Math.max(0, (dispW - frameSize.w) / 2);
  const maxOffsetY = Math.max(0, (dispH - frameSize.h) / 2);

  const clampedOffset = {
    x: clamp(offset.x, -maxOffsetX, maxOffsetX),
    y: clamp(offset.y, -maxOffsetY, maxOffsetY),
  };

  const applyZoom = useCallback(
    (nextZoomRaw: number) => {
      const nextZoom = clamp(nextZoomRaw, MIN_ZOOM, MAX_ZOOM);
      setZoom(nextZoom);
      if (naturalSize) {
        const nextTotal = Math.max(frameSize.w / naturalSize.w, frameSize.h / naturalSize.h) * nextZoom;
        const nextMaxX = Math.max(0, (naturalSize.w * nextTotal - frameSize.w) / 2);
        const nextMaxY = Math.max(0, (naturalSize.h * nextTotal - frameSize.h) / 2);
        setOffset((prev) => ({
          x: clamp(prev.x, -nextMaxX, nextMaxX),
          y: clamp(prev.y, -nextMaxY, nextMaxY),
        }));
      }
    },
    [frameSize.h, frameSize.w, naturalSize]
  );

  // Non-passive wheel listener for smooth zoom without scrolling the page
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = -e.deltaY * 0.002;
      applyZoom(zoom + delta);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [applyZoom, zoom]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!naturalSize || isSaving) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: clampedOffset.x,
      originY: clampedOffset.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    setOffset({
      x: clamp(drag.originX + dx, -maxOffsetX, maxOffsetX),
      y: clamp(drag.originY + dy, -maxOffsetY, maxOffsetY),
    });
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    setIsDragging(false);
  };

  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setLocalError('');
  };

  const handleSave = () => {
    const img = imgRef.current;
    if (!img || !naturalSize) {
      setLocalError('Photo is still loading. Please try again.');
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.width = OUTPUT_WIDTH;
    canvas.height = OUTPUT_HEIGHT;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setLocalError('Could not initialize image canvas.');
      return;
    }

    const imgLeft = (frameSize.w - dispW) / 2 + clampedOffset.x;
    const imgTop = (frameSize.h - dispH) / 2 + clampedOffset.y;

    const sx = clamp(-imgLeft / totalScale, 0, naturalSize.w);
    const sy = clamp(-imgTop / totalScale, 0, naturalSize.h);
    const sw = clamp(frameSize.w / totalScale, 0, naturalSize.w - sx);
    const sh = clamp(frameSize.h / totalScale, 0, naturalSize.h - sy);

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, OUTPUT_WIDTH, OUTPUT_HEIGHT);

    const outputMime = mimeType === 'image/png' ? 'image/png' : 'image/jpeg';
    const quality = outputMime === 'image/jpeg' ? 0.92 : undefined;

    setLocalError('');
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setLocalError('Could not export cropped photo.');
          return;
        }
        onSave(blob, outputMime);
      },
      outputMime,
      quality
    );
  };

  const activeError = error || localError;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Crop and position profile photo"
      onClick={() => {
        if (!isSaving) onCancel();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-sm dark:bg-night/85"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-sm border border-line bg-paper-card p-5 shadow-2xl sm:p-6 dark:border-night-line dark:bg-night-card"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl font-semibold text-ink dark:text-night-ink">
              Crop &amp; Position Photo
            </h3>
            <p className="mt-1 text-xs text-ink-muted dark:text-night-muted">
              Drag to reposition and scroll or slide to zoom.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving}
            aria-label="Close crop dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-line bg-paper text-ink-soft transition-colors hover:border-ink hover:text-ink disabled:opacity-50 dark:border-night-line dark:bg-night dark:text-night-soft dark:hover:border-paper dark:hover:text-night-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 4:5 Crop Viewport */}
        <div className="mt-5 flex justify-center">
          <div
            ref={frameRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className={`relative aspect-[4/5] w-full max-w-[300px] touch-none select-none overflow-hidden rounded-sm border border-line bg-paper-deep/70 dark:border-night-line dark:bg-night ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            <img
              ref={imgRef}
              src={imageSrc}
              alt="Profile photo crop preview"
              draggable={false}
              onLoad={(e) => {
                const img = e.currentTarget;
                if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                  setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
                }
              }}
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: `${dispW}px`,
                height: `${dispH}px`,
                maxWidth: 'none',
                maxHeight: 'none',
                transform: `translate(-50%, -50%) translate(${clampedOffset.x}px, ${clampedOffset.y}px)`,
                opacity: naturalSize ? 1 : 0,
              }}
              className="pointer-events-none select-none"
            />

            {/* Subtle rule-of-thirds overlay */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute inset-y-0 left-1/3 border-l border-paper/35 shadow-[1px_0_0_rgba(32,29,24,0.2)]" />
              <div className="absolute inset-y-0 left-2/3 border-l border-paper/35 shadow-[1px_0_0_rgba(32,29,24,0.2)]" />
              <div className="absolute inset-x-0 top-1/3 border-t border-paper/35 shadow-[0_1px_0_rgba(32,29,24,0.2)]" />
              <div className="absolute inset-x-0 top-2/3 border-t border-paper/35 shadow-[0_1px_0_rgba(32,29,24,0.2)]" />
            </div>
          </div>
        </div>

        {/* Zoom Controls */}
        <div className="mt-4 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => applyZoom(zoom - ZOOM_STEP)}
            disabled={isSaving || zoom <= MIN_ZOOM}
            aria-label="Zoom out"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-line bg-paper text-ink-soft transition-colors hover:border-ink hover:text-ink disabled:opacity-40 dark:border-night-line dark:bg-night dark:text-night-soft dark:hover:border-paper dark:hover:text-night-ink"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <input
            type="range"
            min={MIN_ZOOM}
            max={MAX_ZOOM}
            step={0.01}
            value={zoom}
            aria-label="Zoom level"
            disabled={isSaving}
            onChange={(e) => applyZoom(parseFloat(e.target.value))}
            className="h-1.5 flex-1 cursor-pointer accent-cobalt dark:accent-brass"
          />
          <button
            type="button"
            onClick={() => applyZoom(zoom + ZOOM_STEP)}
            disabled={isSaving || zoom >= MAX_ZOOM}
            aria-label="Zoom in"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-line bg-paper text-ink-soft transition-colors hover:border-ink hover:text-ink disabled:opacity-40 dark:border-night-line dark:bg-night dark:text-night-soft dark:hover:border-paper dark:hover:text-night-ink"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            disabled={isSaving}
            title="Reset crop"
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-sm border border-line bg-paper px-2.5 font-mono text-[11px] font-medium text-ink-soft transition-colors hover:border-ink hover:text-ink disabled:opacity-40 dark:border-night-line dark:bg-night dark:text-night-soft dark:hover:border-paper dark:hover:text-night-ink"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>

        {activeError && (
          <p className="mt-3 font-mono text-[11px] text-oxblood dark:text-brass">{activeError}</p>
        )}

        {/* Footer Actions */}
        <div className="mt-5 flex items-center justify-end gap-2.5 border-t border-line/80 pt-4 dark:border-night-line">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSaving}
            className="rounded-sm border border-line bg-paper px-4 py-2 font-mono text-xs font-medium text-ink-soft transition-colors hover:border-ink hover:text-ink disabled:opacity-50 dark:border-night-line dark:bg-night dark:text-night-soft dark:hover:border-paper dark:hover:text-night-ink"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving || !naturalSize}
            className="rounded-sm border border-ink bg-ink px-4 py-2 font-mono text-xs font-medium text-paper transition-colors hover:border-cobalt hover:bg-cobalt disabled:opacity-60 dark:border-paper dark:bg-paper dark:text-night dark:hover:border-brass dark:hover:bg-brass"
          >
            {isSaving ? 'Saving...' : 'Save Photo'}
          </button>
        </div>
      </div>
    </div>
  );
};
