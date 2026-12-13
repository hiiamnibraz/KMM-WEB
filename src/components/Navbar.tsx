import { Download } from 'lucide-react';
import { LATEST_RELEASE } from '../data/releases';

interface NavbarProps {
  onDownload: (version: string, fileName: string) => void;
}

export function Navbar({ onDownload }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/20 bg-[#06110B]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-bold tracking-wide text-[#F4EFE2] whitespace-nowrap shrink-0 transition-colors hover:text-[#E6B422] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6B422]"
        >
          Kerala Mini Militia
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#C8C3B4] md:flex"
        >
          <a
            href="#graphics-guide"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#E6B422] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6B422]"
          >
            Graphics Guide
          </a>
          <a
            href="#features"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#E6B422] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6B422]"
          >
            Features
          </a>
          <a
            href="#screenshots"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#E6B422] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6B422]"
          >
            Screenshots
          </a>
          <a
            href="#versions"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#E6B422] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E6B422]"
          >
            Older Versions
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <a
          href={LATEST_RELEASE.downloadUrl}
          download={LATEST_RELEASE.fileName}
          onClick={() => onDownload(LATEST_RELEASE.version, LATEST_RELEASE.fileName)}
          className="coir-cta inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold tracking-wide text-[#FFF9EC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B422] sm:text-sm"
        >
          <Download className="h-4 w-4 shrink-0 text-[#FFE28A]" aria-hidden="true" />
          <span>Download APK</span>
        </a>
      </div>
    </header>
  );
}
