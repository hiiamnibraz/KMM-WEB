import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ScreenshotItem } from '../data/releases';

interface ScreenshotLightboxProps {
  screenshots: ScreenshotItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function ScreenshotLightbox({
  screenshots,
  activeIndex,
  onClose,
  onChangeIndex,
}: ScreenshotLightboxProps) {
  const isOpen = activeIndex !== null && screenshots[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % screenshots.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + screenshots.length) % screenshots.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, screenshots.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) {
    return null;
  }

  const current = screenshots[activeIndex];
  const prevIndex = (activeIndex - 1 + screenshots.length) % screenshots.length;
  const nextIndex = (activeIndex + 1) % screenshots.length;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-xl border border-[#D4AF37]/35 bg-[#091810] p-3 shadow-2xl sm:p-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-4 px-1">
          <div className="min-w-0">
            <h3 className="font-display truncate text-xl font-bold tracking-wide text-[#F4EFE2] sm:text-2xl">
              {current.title}
            </h3>
            <p className="text-xs text-[#A9A494] sm:text-sm">{current.caption}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshot preview"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#102619] text-[#F4EFE2] transition-colors hover:border-[#E6B422] hover:text-[#E6B422] focus-visible:outline-2 focus-visible:outline-[#E6B422]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative overflow-hidden rounded-lg border border-[#D4AF37]/20 bg-[#050E09]">
          <img
            src={current.src}
            alt={current.title}
            referrerPolicy="no-referrer"
            className="aspect-[20/9] w-full object-contain"
          />

          <button
            type="button"
            onClick={() => onChangeIndex(prevIndex)}
            aria-label="Previous screenshot"
            className="absolute top-1/2 left-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#06110B]/80 text-[#F4EFE2] transition-colors hover:border-[#E6B422] hover:text-[#E6B422] focus-visible:outline-2 focus-visible:outline-[#E6B422] sm:left-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex(nextIndex)}
            aria-label="Next screenshot"
            className="absolute top-1/2 right-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#06110B]/80 text-[#F4EFE2] transition-colors hover:border-[#E6B422] hover:text-[#E6B422] focus-visible:outline-2 focus-visible:outline-[#E6B422] sm:right-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#9C9788]">
          <span className="font-mono tabular-nums">
            {activeIndex + 1} / {screenshots.length}
          </span>
          <span>Use arrow keys or tap arrows to browse</span>
        </div>
      </div>
    </div>
  );
}
