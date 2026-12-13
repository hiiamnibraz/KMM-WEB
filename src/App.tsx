import { useState } from 'react';
import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  Download,
  Expand,
  ExternalLink,
  Instagram,
  SlidersHorizontal,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { PalmCanopyBackground } from './components/PalmCanopyBackground';
import { ResilientImage } from './components/ResilientImage';
import { ScreenshotLightbox } from './components/ScreenshotLightbox';
import {
  ALL_VERSIONS_URL,
  GAME_FEATURES,
  LATEST_RELEASE,
  SCREENSHOTS,
  type ScreenshotItem,
} from './data/releases';

type GalleryFilter = 'all' | 'jungle' | 'combat' | 'customization';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [downloadedVersion, setDownloadedVersion] = useState<{
    version: string;
    fileName: string;
  } | null>(null);

  const filteredScreenshots: ScreenshotItem[] =
    activeFilter === 'all'
      ? SCREENSHOTS
      : SCREENSHOTS.filter((item) => item.category === activeFilter);

  const handleDownloadTrigger = (version: string, fileName: string) => {
    setDownloadedVersion({ version, fileName });
  };

  const openLightboxForScreenshot = (id: string) => {
    const idx = SCREENSHOTS.findIndex((s) => s.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  return (
    <div id="top" className="relative min-h-screen bg-[#06110B] text-[#F2EFE7]">
      <PalmCanopyBackground />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onDownload={handleDownloadTrigger} />

        <main className="flex-1">
          {/* HERO SECTION */}
          <section className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left / Top Brand + Download Callout */}
              <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
                <div className="mb-6 w-full max-w-[320px] sm:max-w-[380px]">
                  <ResilientImage
                    src="/assets/aistudio/Mini_Militia_Logo_a97020d0.png"
                    alt="Kerala Mini Militia by NIBRAS official logo with dual-wielding soldier"
                    fallbackTitle="Kerala Mini Militia by NIBRAS"
                    className="h-auto w-full object-contain drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)]"
                  />
                </div>

                <h1 className="font-display text-4xl leading-[1.02] font-extrabold tracking-tight text-[#F6F2E6] sm:text-5xl lg:text-[56px]">
                  Kerala Mini Militia
                </h1>

                <p className="mt-2.5 text-base font-semibold tracking-wide text-[#E6B422] sm:text-lg">
                  High Graphics Kerala-Themed Mod of Mini Militia by NIBRAS
                </p>

                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#C9C4B4] sm:text-[17px]">
                  Experience Mini Militia with stunning high graphics, Kerala-themed maps,
                  realistic textures, and full LAN + Bluetooth multiplayer support.
                </p>

                {/* Primary Immediate Download CTA */}
                <div className="mt-7 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row lg:items-start">
                  <a
                    href={LATEST_RELEASE.downloadUrl}
                    download={LATEST_RELEASE.fileName}
                    onClick={() =>
                      handleDownloadTrigger(LATEST_RELEASE.version, LATEST_RELEASE.fileName)
                    }
                    className="coir-cta inline-flex min-h-[52px] w-full items-center justify-center gap-3 rounded-lg px-7 py-3.5 text-base font-bold tracking-wide text-[#FFF9EC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B422] sm:w-auto"
                  >
                    <Download className="h-5 w-5 shrink-0 text-[#FFE28A]" aria-hidden="true" />
                    <span>Download Latest Version</span>
                  </a>

                  <a
                    href="#graphics-guide"
                    className="coir-secondary-btn inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-semibold text-[#EAE3D2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B422] sm:w-auto"
                  >
                    <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#E6B422]" aria-hidden="true" />
                    <span>Graphics Setup Guide</span>
                  </a>
                </div>

                {/* Unboxed clean metadata line (zero pills) */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#A49E8E] lg:justify-start">
                  <span className="font-mono tabular-nums text-[#E6B422]">
                    {LATEST_RELEASE.version} Latest
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{LATEST_RELEASE.size}</span>
                  <span aria-hidden="true">·</span>
                  <span>Android APK</span>
                  <span aria-hidden="true">·</span>
                  <span>LAN &amp; Bluetooth Ready</span>
                </div>

                {/* Live download feedback */}
                {downloadedVersion && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-5 flex w-full max-w-xl items-start gap-3 rounded-lg border border-[#E6B422]/45 bg-[#0D2116] px-4 py-3 text-left text-sm text-[#EDE7D6]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#E6B422]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-semibold text-[#FFF7DF]">
                        Downloading {downloadedVersion.version} ({downloadedVersion.fileName})
                      </p>
                      <p className="mt-0.5 text-xs text-[#BEB8A6]">
                        After installing on Android, follow the 4-step High Graphics setup below.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Right: Framed Widescreen Gameplay Showcase */}
              <div className="lg:col-span-6">
                <div className="coir-frame overflow-hidden rounded-xl bg-[#0B1C13] p-2 sm:p-2.5">
                  <button
                    type="button"
                    onClick={() => openLightboxForScreenshot('jungle-caves')}
                    className="group relative block w-full overflow-hidden rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B422]"
                  >
                    <ResilientImage
                      src="/assets/aistudio/Screenshot_20261213-152900_8bdbbd92.png"
                      alt="Kerala Mini Militia high graphics gameplay in tropical coconut jungle"
                      fallbackTitle="Kerala Jungle Gameplay Preview"
                      className="aspect-[20/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-4">
                      <div>
                        <p className="font-display text-lg font-bold tracking-wide text-[#FFF7E2] sm:text-xl">
                          Kerala Jungle Riverfront
                        </p>
                        <p className="text-xs text-[#D6D0BE]">
                          Coconut grove skyline, HD red-earth terrain &amp; woven coir controls
                        </p>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E6B422]/45 bg-[#07150E]/85 text-[#E6B422] transition-colors group-hover:bg-[#E6B422] group-hover:text-[#07150E]">
                        <Expand className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </button>

                  <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => openLightboxForScreenshot('main-menu')}
                      className="group relative overflow-hidden rounded-lg border border-[#D4AF37]/20 text-left focus-visible:outline-2 focus-visible:outline-[#E6B422]"
                    >
                      <ResilientImage
                        src="/assets/aistudio/Screenshot_20261213-152604_cf179d0f.png"
                        alt="Kerala Mini Militia main menu with coir rope buttons"
                        fallbackTitle="Coir Rope Menu"
                        className="aspect-[20/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2.5 text-xs font-semibold text-[#F4EFE2]">
                        Coir Rope Lobby UI
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openLightboxForScreenshot('move-aakaan')}
                      className="group relative overflow-hidden rounded-lg border border-[#D4AF37]/20 text-left focus-visible:outline-2 focus-visible:outline-[#E6B422]"
                    >
                      <ResilientImage
                        src="/assets/aistudio/Screenshot_20261213-152850_981fd6a8.png"
                        alt="Kerala Mini Militia gameplay with Move Aakaan Malayalam callout"
                        fallbackTitle="Backwater Arena"
                        className="aspect-[20/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2.5 text-xs font-semibold text-[#F4EFE2]">
                        Backwater Jungle Arena
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* IMPORTANT NOTICE BOX: HOW TO ENABLE HIGH GRAPHICS */}
          <section
            id="graphics-guide"
            aria-labelledby="graphics-guide-heading"
            className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8"
          >
            <div className="coir-frame rounded-xl bg-gradient-to-br from-[#17281B] via-[#102016] to-[#1D170E] p-6 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2.5 text-[#E6B422]">
                    <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-wider uppercase">
                      Important Setup Step
                    </span>
                  </div>
                  <h2
                    id="graphics-guide-heading"
                    className="font-display mt-2 text-2xl font-bold tracking-wide text-[#FFF7DF] sm:text-3xl"
                  >
                    How to Enable High Graphics
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#D8D2C0] sm:text-base">
                    After installing the game, if the graphics look disable:
                  </p>
                  <p className="mt-3 text-sm font-semibold text-[#E6B422]">
                    High graphics will then be enabled.
                  </p>
                </div>

                <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:w-[540px]">
                  {[
                    { step: '1', label: 'Go to Settings' },
                    { step: '2', label: 'Tap Configure' },
                    { step: '3', label: 'Tap Graphics' },
                    { step: '4', label: 'Restart the game' },
                  ].map((item) => (
                    <li
                      key={item.step}
                      className="flex items-center gap-3.5 rounded-lg border border-[#D4AF37]/30 bg-[#08160E]/85 px-4 py-3.5"
                    >
                      <span className="font-mono flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#E6B422]/45 bg-[#2A1F12] text-sm font-bold tabular-nums text-[#F5CE5E]">
                        {item.step}
                      </span>
                      <span className="text-sm font-semibold text-[#F4EFE2] sm:text-[15px]">
                        {item.label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* GAME FEATURES SECTION (Asymmetric Editorial Bento Grid) */}
          <section
            id="features"
            aria-labelledby="features-heading"
            className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
          >
            <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#D4AF37]/15 pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#E6B422] uppercase">
                  Built for Tropical Combat
                </p>
                <h2
                  id="features-heading"
                  className="font-display mt-1.5 text-3xl font-bold tracking-wide text-[#F6F2E6] sm:text-4xl"
                >
                  What Makes Kerala Mini Militia Different
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#B8B2A2]">
                Every map tile, character sprite, and menu button has been re-crafted with lush
                Kerala scenery and woven coir textures while preserving classic 2D arena physics.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
              {GAME_FEATURES.map((feature, index) => {
                const spanClasses = [
                  'md:col-span-7',
                  'md:col-span-5',
                  'md:col-span-6',
                  'md:col-span-6',
                  'md:col-span-5',
                  'md:col-span-7',
                ][index] ?? 'md:col-span-6';
                return (
                  <article
                    key={feature.number}
                    className={`rounded-xl border border-[#D4AF37]/20 bg-[#0B1C13] p-6 transition-colors hover:border-[#D4AF37]/45 ${spanClasses}`}
                  >
                    <div className="flex h-full flex-col justify-between gap-5">
                      <div>
                        <span className="font-mono text-xs font-semibold tabular-nums text-[#E6B422]">
                          {feature.number}.
                        </span>
                        <h3 className="font-display mt-1.5 text-2xl font-bold tracking-wide text-[#F6F2E6]">
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#C2BDB0]">
                          {feature.description}
                        </p>
                      </div>

                      {feature.previewImage && (
                        <div className="overflow-hidden rounded-lg border border-[#D4AF37]/20 bg-[#06110B]">
                          <ResilientImage
                            src={feature.previewImage}
                            alt={feature.title}
                            fallbackTitle={feature.title}
                            className="aspect-[20/9] w-full object-cover"
                          />
                        </div>
                      )}

                      <p className="border-t border-[#D4AF37]/15 pt-3 text-xs font-medium text-[#A49E8E]">
                        {feature.detail}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* SCREENSHOTS GALLERY */}
          <section
            id="screenshots"
            aria-labelledby="screenshots-heading"
            className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
          >
            <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#E6B422] uppercase">
                  In-Game Previews
                </p>
                <h2
                  id="screenshots-heading"
                  className="font-display mt-1.5 text-3xl font-bold tracking-wide text-[#F6F2E6] sm:text-4xl"
                >
                  Screenshots Gallery
                </h2>
              </div>

              {/* Interactive filter tabs */}
              <div
                role="tablist"
                aria-label="Filter gameplay screenshots"
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#D4AF37]/25 bg-[#0A1911] p-1"
              >
                {(
                  [
                    { id: 'all', label: 'All Shots' },
                    { id: 'jungle', label: 'Jungle Maps' },
                    { id: 'combat', label: 'Combat' },
                    { id: 'customization', label: 'Avatars & UI' },
                  ] as const
                ).map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#E6B422] sm:text-sm ${
                        isActive
                          ? 'bg-[#865A2B] text-[#FFF8E6] shadow-sm'
                          : 'text-[#BDB7A7] hover:text-[#F4EFE2]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {filteredScreenshots.map((shot) => (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => openLightboxForScreenshot(shot.id)}
                  className="group relative overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#091810] text-left transition-colors hover:border-[#E6B422]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B422]"
                >
                  <ResilientImage
                    src={shot.src}
                    alt={shot.title}
                    fallbackTitle={shot.title}
                    className="aspect-[20/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="border-t border-[#D4AF37]/15 bg-[#0B1B12] px-4 py-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-bold tracking-wide text-[#F6F2E6] sm:text-xl">
                        {shot.title}
                      </h3>
                      <Expand
                        className="h-4 w-4 shrink-0 text-[#D4AF37] opacity-75 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#B2AC9B] sm:text-sm">
                      {shot.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* VERSION HISTORY / OLDER VERSIONS LINK */}
          <section
            id="versions"
            aria-labelledby="versions-heading"
            className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14"
          >
            <div className="coir-frame flex flex-col justify-between gap-6 rounded-xl bg-[#0B1C13] px-5 py-6 sm:flex-row sm:items-center sm:px-7 sm:py-7">
              <div className="flex items-start gap-4 sm:items-center">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#1B2B1E] text-[#E6B422]">
                  <Archive className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="versions-heading"
                    className="font-display text-2xl font-bold tracking-wide text-[#F6F2E6]"
                  >
                    Older Versions
                  </h2>
                  <p className="mt-0.5 text-sm text-[#B8B2A2]">
                    Looking for an earlier release of Kerala Mini Militia? Browse all previous
                    builds on the official releases archive.
                  </p>
                </div>
              </div>

              <a
                href={ALL_VERSIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="coir-secondary-btn inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg px-5 py-3 text-sm font-semibold text-[#F5EFE2] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6B422]"
              >
                <span>Open Older Versions</span>
                <ExternalLink className="h-4 w-4 text-[#E6B422]" aria-hidden="true" />
              </a>
            </div>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="mt-8 border-t border-[#D4AF37]/20 bg-[#040B07]/95">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-8 text-center sm:px-6 md:flex-row md:text-left">
            <div>
              <p className="text-sm font-semibold text-[#F4EFE2]">
                Mod by NIBRAS{' '}
                <span aria-hidden="true" className="mx-1.5 text-[#756E5E]">
                  |
                </span>{' '}
                Instagram:{' '}
                <a
                  href="https://instagram.com/nibrasism.x"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#E6B422] underline decoration-[#E6B422]/40 underline-offset-4 transition-colors hover:text-[#FFE07D] focus-visible:outline-2 focus-visible:outline-[#E6B422]"
                >
                  <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>@NIBRASISM.X</span>
                </a>
              </p>
              <p className="mt-1.5 text-xs text-[#9C9686]">
                This is an unofficial fan mod of Mini Militia. Not affiliated with the original
                developers.
              </p>
            </div>

            <p className="text-xs text-[#8D8778]">
              © 2026 Kerala Mini Militia · Mod by NIBRAS
            </p>
          </div>
        </footer>
      </div>

      <ScreenshotLightbox
        screenshots={SCREENSHOTS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
