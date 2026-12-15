"use client";

import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
  Download,
  ExternalLink,
  Headphones,
  ListMusic,
  Mic,
  Music,
  Palette,
  Play,
  SlidersHorizontal,
  Sparkles,
  Timer,
  Users,
  Video,
  Volume2,
  Wifi,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import FaqAccordion from "@/components/FaqAccordion";
import ScrollReveal from "@/components/ScrollReveal";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DonateModal from "@/components/DonateModal";
import BackToTop from "@/components/BackToTop";
import GitHubStats from "@/components/GitHubStats";
import DiscordIcon from "@/components/DiscordIcon";
import TelegramIcon from "@/components/TelegramIcon";
import GithubIcon from "@/components/GithubIcon";
import PhoneFrame from "@/components/PhoneFrame";
import ScreenshotGallery from "@/components/ScreenshotGallery";

const GITHUB_REPO = "https://github.com/TeamAuraMusic/AuraMusic";
const RELEASES_URL = "https://github.com/TeamAuraMusic/AuraMusic/releases";
const TELEGRAM_URL = "https://t.me/AuraMusicUpdates";
const DISCORD_URL = "https://discord.gg/H6Nvy6Fs7Z";

const DOWNLOAD_URLS = {
  standard:
    "https://github.com/TeamAuraMusic/AuraMusic/releases/latest/download/AuraMusic.apk",
  cast:
    "https://github.com/TeamAuraMusic/AuraMusic/releases/latest/download/AuraMusic-with-Google-Cast.apk",
  tv: "https://github.com/TeamAuraMusic/AuraMusic/releases/latest/download/AuraMusic-Tv.apk",
};

const ARCH_DOWNLOADS = [
  {
    id: "arm64",
    name: "ARM64",
    detail: "Most modern phones",
    url: "https://github.com/TeamAuraMusic/AuraMusic/releases/latest/download/AuraMusic-arm64.apk",
  },
  {
    id: "armv7",
    name: "ARMv7 (32-bit)",
    detail: "Older and budget devices",
    url: "https://github.com/TeamAuraMusic/AuraMusic/releases/latest/download/AuraMusic-armeabi.apk",
  },
  {
    id: "x86_64",
    name: "x86-64",
    detail: "Most emulators and Chromebooks",
    url: "https://github.com/TeamAuraMusic/AuraMusic/releases/latest/download/AuraMusic-x86_64.apk",
  },
  {
    id: "x86",
    name: "x86 (32-bit)",
    detail: "Older emulators",
    url: "https://github.com/TeamAuraMusic/AuraMusic/releases/latest/download/AuraMusic-x86.apk",
  },
];

const SCREENSHOTS = [
  {
    src: "/screenshots/1.jpg",
    title: "Home",
    note: "Quick Picks, a resume-playback card and Trending Now — all on one calm screen.",
  },
  {
    src: "/screenshots/2.jpg",
    title: "Player",
    note: "Synced lyrics, auto-scroll, and a waveform timeline that follows the position.",
  },
  {
    src: "/screenshots/3.jpg",
    title: "Videos",
    note: "Continue Watching with progress on every card, plus a feed built to scroll.",
  },
  {
    src: "/screenshots/4.jpg",
    title: "Library",
    note: "Recently watched, subscribed channels and your downloads in one place.",
  },
  {
    src: "/screenshots/5.jpg",
    title: "Artist",
    note: "About the artist, top songs with the current track marked, and albums.",
  },
  {
    src: "/screenshots/6.jpg",
    title: "Channel",
    note: "Subscribers and video count, then a grid of the channel's videos.",
  },
  {
    src: "/screenshots/7.jpg",
    title: "Downloads",
    note: "An auto playlist of downloaded songs, with a track list and one Play button.",
  },
];

const EXTRA_FEATURES = [
  {
    icon: Music,
    title: "YouTube Music integration",
    description:
      "Play any song or video. Your library, playlists and recommendations stay where you left them.",
  },
  {
    icon: Headphones,
    title: "Background playback",
    description:
      "Keep listening while you use other apps, or with the screen off. Music never stops.",
  },
  {
    icon: Palette,
    title: "Material 3 design",
    description:
      "Light, dark, black and dynamic themes — a clean interface you can actually live in.",
  },
  {
    icon: ListMusic,
    title: "Playlist management",
    description:
      "Import, create and reorder playlists or the queue without friction.",
  },
  {
    icon: Volume2,
    title: "Audio normalization",
    description:
      "Consistent volume across tracks. No more sudden jumps between songs.",
  },
  {
    icon: Wifi,
    title: "Account sync",
    description:
      "Sign in to sync songs, artists, albums and playlists across your devices.",
  },
  {
    icon: Timer,
    title: "Sleep timer",
    description:
      "Set a timer and playback stops on its own — perfect for falling asleep to a favourite track.",
  },
];

const TECH_STACK = [
  { name: "Kotlin", description: "Modern, concise Android language" },
  { name: "Jetpack Compose", description: "Declarative UI toolkit" },
  { name: "Material 3", description: "Google's latest design system" },
  { name: "Media3 ExoPlayer", description: "The audio and video engine" },
  { name: "Hilt", description: "Dependency injection" },
  { name: "Room", description: "Local database" },
  { name: "Ktor", description: "Networking" },
  { name: "Coil", description: "Image loading" },
];

const FAQS = [
  {
    q: "Is AuraMusic free?",
    a: "Yes. AuraMusic is completely free and open source under the GPL-3.0 license.",
  },
  {
    q: "Does it work on iOS?",
    a: "AuraMusic is Android-only (Android 8.0 and newer). There are no plans for an iOS version at this time.",
  },
  {
    q: "Do I need a YouTube Music account?",
    a: "No. You can use AuraMusic without an account. Logging in lets you sync your library and playlists and get personalized recommendations.",
  },
  {
    q: "Is it on the Play Store?",
    a: "AuraMusic is distributed through GitHub releases as a direct APK download. It also works with F-Droid (FOSS variant).",
  },
  {
    q: "How does Listen Together work?",
    a: "Create a room, share the code with friends, and everyone hears the same music in real time, synced through AuraMusicServer.",
  },
  {
    q: "Can I use it without an internet connection?",
    a: "Yes. Download songs for offline playback. Cached songs are available anytime without a connection.",
  },
];

const MARQUEE_ITEMS = [
  "Live lyrics",
  "Real-time visualizer",
  "Offline playback",
  "Equalizer",
  "Listen Together",
  "Music recognition",
  "Video mode",
  "Material 3",
  "Android TV",
  "Sleep timer",
];

const EQ_BARS = [
  34, 62, 48, 86, 55, 92, 70, 44, 78, 58, 96, 66, 40, 74, 52, 88, 46, 64,
  36, 80, 56, 90, 50, 68,
];

type Variant = "standard" | "cast" | "tv";

const VARIANTS: { id: Variant; title: string; description: string }[] = [
  {
    id: "standard",
    title: "Standard",
    description: "No Google Cast support. Works on all Android devices (8.0+).",
  },
  {
    id: "cast",
    title: "With Google Cast",
    description:
      "Includes Google Cast support. Requires Google Mobile Services (GMS).",
  },
  {
    id: "tv",
    title: "Android TV",
    description: "TV-optimized with 10-foot UI and D-pad navigation.",
  },
];

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`font-mono text-[10px] uppercase tracking-[0.26em] sm:text-[11px] ${
        light ? "text-white/55" : "text-ember"
      }`}
    >
      {children}
    </p>
  );
}

function Modal({
  onClose,
  children,
  labelledBy,
}: {
  onClose: () => void;
  children: React.ReactNode;
  labelledBy: string;
}) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
      />
      <div className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-[1.75rem] border border-line bg-surface p-6 text-foreground shadow-2xl">
        {children}
      </div>
    </div>
  );
}

function DownloadModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [variant, setVariant] = useState<Variant>("standard");

  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} labelledBy="download-modal-title">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Eyebrow>Download</Eyebrow>
          <h2
            id="download-modal-title"
            className="mt-2 text-xl font-semibold tracking-tight"
          >
            Choose your build
          </h2>
          <p className="mt-1 text-sm text-muted">
            Pick the version of AuraMusic you want to install.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="rounded-full p-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <fieldset className="mt-5 space-y-2">
        <legend className="sr-only">Build type</legend>
        {VARIANTS.map((v) => (
          <label
            key={v.id}
            className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-3.5 transition-colors ${
              variant === v.id
                ? "border-ember bg-ember/10"
                : "border-line hover:border-line-strong"
            }`}
          >
            <input
              type="radio"
              name="variant"
              value={v.id}
              checked={variant === v.id}
              onChange={() => setVariant(v.id)}
              className="mt-1 h-4 w-4 accent-ember"
            />
            <span>
              <span className="block text-sm font-semibold">{v.title}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                {v.description}
              </span>
            </span>
          </label>
        ))}
      </fieldset>

      <div className="mt-6">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          Or pick your processor for a smaller download
        </p>
        <div className="grid grid-cols-2 gap-2">
          {ARCH_DOWNLOADS.map((arch) => (
            <a
              key={arch.id}
              href={arch.url}
              className="rounded-xl border border-line p-3 text-left transition-colors hover:border-ember hover:bg-ember/5"
            >
              <span className="block text-sm font-semibold">{arch.name}</span>
              <span className="mt-0.5 block text-xs text-muted">
                {arch.detail}
              </span>
            </a>
          ))}
        </div>
        <p className="mt-2 text-xs text-muted">
          Not sure? Standard works on every device and picks the right one
          itself.
        </p>
      </div>

      <a
        href={DOWNLOAD_URLS[variant]}
        onClick={onClose}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-aura px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-ember/25 transition-transform hover:scale-[1.02]"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        Download{" "}
        {variant === "standard"
          ? "Standard"
          : variant === "cast"
            ? "Cast"
            : "Android TV"}
      </a>
    </Modal>
  );
}

export default function Home() {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip text-foreground">
      <div className="noise-layer" aria-hidden="true" />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>

      <SiteHeader
        onDonate={() => setDonateOpen(true)}
        onDownload={() => setDownloadOpen(true)}
      />

      <main id="main" className="flex-grow">
        {/* ---------------- Hero ---------------- */}
        <section className="relative overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36 lg:pb-24 lg:pt-40">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-20 h-[34rem] w-[34rem] rounded-full bg-aura opacity-[0.13] blur-[120px] dark:opacity-[0.18]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-64 h-[26rem] w-[26rem] rounded-full bg-rose opacity-[0.07] blur-[120px]"
          />

          <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid items-center gap-16 lg:grid-cols-[1.06fr_0.94fr] lg:gap-10">
              <div>
                <ScrollReveal>
                  <Link
                    href="/changelog"
                    className="glass group inline-flex items-center gap-2 rounded-full py-1.5 pl-3 pr-2 text-xs font-medium text-muted transition-colors hover:text-foreground sm:gap-2.5"
                  >
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-aura-ping rounded-full bg-ember" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
                    </span>
                    <span className="font-semibold text-foreground">
                      v3.3.0 is out
                    </span>
                    <span className="hidden text-muted sm:inline">
                      Aura Canvas, video downloads
                    </span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-surface-2/80">
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </ScrollReveal>

                <ScrollReveal delay={80}>
                  <h1 className="mt-6 text-balance text-[clamp(2.9rem,7.2vw,5.7rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
                    YouTube Music,
                    <span className="mt-1 block font-display font-normal italic tracking-[-0.02em]">
                      <span className="text-aura">with an aura.</span>
                    </span>
                  </h1>
                </ScrollReveal>

                <ScrollReveal delay={150}>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                    A free, open-source Android player that turns YouTube Music
                    into something you actually want to live in. Live lyrics, a
                    real equalizer, offline everything, and a Material 3
                    interface worth opening.
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={220}>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={() => setDownloadOpen(true)}
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-aura px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-ember/25 transition-transform hover:scale-[1.02]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      Download the APK
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                    <a
                      href={GITHUB_REPO}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-surface-2/60"
                    >
                      <GithubIcon className="h-4 w-4" aria-hidden="true" />
                      View the source
                    </a>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={280}>
                  <p className="mt-5 text-xs text-muted">
                    Android 8.0+ · Direct APK · Free forever · GPL-3.0
                  </p>
                </ScrollReveal>

                <ScrollReveal delay={340}>
                  <div className="mt-7 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <GitHubStats />
                    <div className="flex items-center gap-4 text-xs text-muted">
                      <a
                        href={TELEGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-ember"
                      >
                        <TelegramIcon className="h-3.5 w-3.5" />
                        Telegram
                      </a>
                      <a
                        href={DISCORD_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 transition-colors hover:text-ember"
                      >
                        <DiscordIcon className="h-3.5 w-3.5" />
                        Discord
                      </a>
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              {/* Hero device composition */}
              <div className="relative mx-auto w-full max-w-[500px]">
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aura opacity-25 blur-[80px] sm:h-[500px] sm:w-[500px]"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line sm:h-[430px] sm:w-[430px]"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/60 sm:h-[500px] sm:w-[500px]"
                />

                <div
                  aria-hidden="true"
                  className="animate-spin-slow absolute -right-1 top-4 h-28 w-28 rounded-full border border-white/10 shadow-2xl sm:right-1 sm:h-40 sm:w-40"
                  style={{
                    background:
                      "repeating-radial-gradient(circle at center, #1b1216 0 2px, #0c080a 2px 4px)",
                  }}
                >
                  <span className="absolute inset-[34%] rounded-full bg-aura" />
                  <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/80" />
                </div>

                <div
                  className="animate-float relative z-10 mx-auto w-[248px] sm:w-[300px]"
                  style={{ "--float-rotate": "2.5deg" } as CSSProperties}
                >
                  <PhoneFrame>
                    <Image
                      src="/screenshots/2.jpg"
                      alt="AuraMusic player with synced lyrics and a waveform timeline"
                      width={720}
                      height={1280}
                      priority
                      sizes="(max-width: 640px) 248px, 300px"
                      className="h-auto w-full"
                    />
                  </PhoneFrame>
                </div>

                <div className="glass absolute left-0 top-20 z-20 w-[152px] rounded-2xl p-3.5 shadow-xl sm:-left-4 sm:w-[205px] sm:p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ember">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Live lyrics
                  </div>
                  <div className="mt-2.5 space-y-1">
                    <p className="text-[10px] text-muted">Every note</p>
                    <p className="font-display text-lg italic leading-[1.05] text-aura sm:text-xl">
                      feels like home
                    </p>
                    <p className="text-[10px] text-muted">when the bass comes in</p>
                  </div>
                  <div className="mt-3 h-0.5 overflow-hidden rounded-full bg-line">
                    <div className="h-full w-2/3 rounded-full bg-aura" />
                  </div>
                </div>

                <div className="glass-dark absolute -right-1 bottom-14 z-20 w-[158px] rounded-2xl p-3.5 text-[#fbf2ea] shadow-2xl sm:-right-5 sm:w-[205px] sm:p-4">
                  <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-white/50">
                    <span>Visualizer</span>
                    <span className="flex items-center gap-1">
                      <span className="h-1 w-1 rounded-full bg-[#ff6a3d]" />
                      live
                    </span>
                  </div>
                  <div className="mt-3 flex h-11 items-end gap-[3px]">
                    {EQ_BARS.slice(0, 14).map((height, index) => (
                      <span
                        key={index}
                        className="eq-bar flex-1 rounded-full bg-gradient-to-t from-rose to-gold"
                        style={{
                          height: `${height}%`,
                          animationDelay: `${index * 0.08}s`,
                        }}
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-[11px] font-medium">Aura Wave</p>
                  <p className="text-[9px] text-white/45">Real-time · 60 fps</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Marquee ---------------- */}
        <div className="relative z-10 border-y border-line bg-surface/40 py-4 sm:py-5">
          <div className="marquee">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="flex items-center"
                  aria-hidden={copy === 1}
                >
                  {MARQUEE_ITEMS.map((item) => (
                    <span
                      key={`${copy}-${item}`}
                      className="flex items-center gap-5 px-5 font-display text-2xl italic tracking-tight text-foreground/75 sm:gap-7 sm:px-7 sm:text-3xl"
                    >
                      {item}
                      <Sparkles
                        className="h-3.5 w-3.5 text-ember sm:h-4 sm:w-4"
                        aria-hidden="true"
                      />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ---------------- Features ---------------- */}
        <section id="features" className="relative py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-7 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
              <ScrollReveal>
                <Eyebrow>What&apos;s inside</Eyebrow>
                <h2 className="mt-4 text-balance text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
                  Everything you expect.
                  <span className="block font-display font-normal italic tracking-[-0.01em]">
                    Plus the things you{" "}
                    <span className="text-aura">don&apos;t.</span>
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-base lg:pb-1">
                  AuraMusic is not a skin over a web player. It is a full Android
                  music app, built around the way you actually listen.
                </p>
              </ScrollReveal>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
              {/* Visualizer */}
              <ScrollReveal className="sm:col-span-2 lg:col-span-3">
                <article className="group relative h-full overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#100b0d] p-6 text-[#fbf2ea] sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-aura opacity-25 blur-[70px]"
                  />
                  <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                      <Activity className="h-3 w-3 text-[#ff9a63]" aria-hidden="true" />
                      01 · Real-time
                    </span>
                    <h3 className="mt-8 max-w-xs text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                      A player that moves with the music.
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">
                      Immersive wave animations from the Android Visualizer API,
                      an ocean-wave progress bar and a liquid notification
                      slider. Playback finally looks alive.
                    </p>
                  </div>
                  <div className="relative mt-8 flex h-24 items-end gap-1 sm:h-28">
                    {EQ_BARS.map((height, index) => (
                      <span
                        key={index}
                        className="eq-bar flex-1 rounded-full bg-gradient-to-t from-rose/70 via-ember to-gold"
                        style={{
                          height: `${height}%`,
                          animationDelay: `${index * 0.06}s`,
                          opacity: 0.45 + (height / 100) * 0.55,
                        }}
                      />
                    ))}
                  </div>
                  <div className="relative mt-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                    <span>Aura Wave</span>
                    <span>Live visualizer</span>
                  </div>
                </article>
              </ScrollReveal>

              {/* Lyrics */}
              <ScrollReveal delay={60} className="sm:col-span-2 lg:col-span-3">
                <article className="relative h-full overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold/15 blur-[70px]"
                  />
                  <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                      <BookOpen className="h-3 w-3 text-ember" aria-hidden="true" />
                      02 · Synced
                    </span>
                    <h3 className="mt-8 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                      Lyrics that keep up.
                    </h3>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
                      Time-synced lines from Musixmatch, Paxsenix, LRCLIB and
                      BetterLyrics, with word-by-word highlighting that stays
                      exactly where the song is.
                    </p>
                    <div className="mt-7 space-y-1.5 rounded-2xl border border-line bg-background/60 p-4">
                      <p className="text-xs text-muted">And the room goes quiet</p>
                      <p className="font-display text-2xl italic leading-tight text-aura">
                        then the chorus hits
                      </p>
                      <p className="text-xs text-muted">like it always did</p>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {["Musixmatch", "LRCLIB", "BetterLyrics"].map((provider) => (
                        <span
                          key={provider}
                          className="rounded-full border border-line px-2 py-0.5 text-[10px] text-muted"
                        >
                          {provider}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </ScrollReveal>

              {/* Offline */}
              <ScrollReveal delay={80} className="lg:col-span-2">
                <article className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-surface p-6 transition-colors hover:border-line-strong">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-aura text-white shadow-lg shadow-ember/20">
                    <Download className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">
                    Offline, on purpose.
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    Download and cache songs for listening anywhere — no
                    connection, no buffering, no excuses.
                  </p>
                  <p className="mt-5 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ember">
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Plays with the network off
                  </p>
                </article>
              </ScrollReveal>

              {/* Equalizer */}
              <ScrollReveal delay={120} className="lg:col-span-2">
                <article className="flex h-full flex-col rounded-[1.75rem] border border-line bg-surface p-6">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-2 text-ember">
                    <SlidersHorizontal className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">
                    Your sound, tuned.
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    AutoMix, a built-in EQ, custom presets, tempo, pitch and skip
                    silence. Make it sound like you.
                  </p>
                  <div
                    className="mt-6 flex h-24 items-stretch justify-between gap-3"
                    aria-hidden="true"
                  >
                    {[
                      { height: 42, label: "Bass" },
                      { height: 68, label: "Low" },
                      { height: 34, label: "Mid" },
                      { height: 86, label: "High" },
                      { height: 56, label: "Air" },
                    ].map((band) => (
                      <div
                        key={band.label}
                        className="flex flex-1 flex-col items-center"
                      >
                        <div className="relative w-1.5 flex-1 rounded-full bg-line-strong/60">
                          <span
                            className="absolute inset-x-0 bottom-0 rounded-full bg-aura"
                            style={{ height: `${band.height}%` }}
                          />
                          <span
                            className="absolute left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-surface bg-ember shadow-sm"
                            style={{ bottom: `calc(${band.height}% - 6px)` }}
                          />
                        </div>
                        <span className="mt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                          {band.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              </ScrollReveal>

              {/* Recognition */}
              <ScrollReveal delay={160} className="lg:col-span-2">
                <article className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6">
                  <div className="relative mx-auto mt-2 flex h-24 w-24 items-center justify-center">
                    <span className="absolute inset-0 rounded-full border border-ember/30" />
                    <span className="absolute inset-3 rounded-full border border-ember/40" />
                    <span className="absolute inset-6 rounded-full border border-ember/50" />
                    <span className="animate-aura-ping absolute inset-2 rounded-full border border-ember/40" />
                    <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-aura text-white shadow-lg shadow-ember/25">
                      <Mic className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="mt-5 text-center text-lg font-semibold tracking-tight">
                    What&apos;s this song?
                  </h3>
                  <p className="mt-2 text-center text-sm leading-relaxed text-muted">
                    Shazam-powered recognition. Tap once and get the answer.
                  </p>
                </article>
              </ScrollReveal>

              {/* Listen together */}
              <ScrollReveal delay={100} className="sm:col-span-2 lg:col-span-3">
                <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6 sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-rose/10 blur-[70px]"
                  />
                  <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                      <Users className="h-3 w-3 text-ember" aria-hidden="true" />
                      03 · Together
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                      Same song. Same second.
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                      Create a room, share the code, and everyone hears the same
                      music in perfect sync. Distance stops mattering.
                    </p>
                  </div>
                  <div className="relative mt-8 flex flex-wrap items-center gap-3">
                    <div className="flex -space-x-2" aria-hidden="true">
                      {["from-ember to-rose", "from-rose to-gold", "from-gold to-ember"].map(
                        (gradient, index) => (
                          <span
                            key={index}
                            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-surface bg-gradient-to-br ${gradient} text-[10px] font-bold text-white`}
                          >
                            {["A", "M", "K"][index]}
                          </span>
                        ),
                      )}
                    </div>
                    <span className="rounded-full border border-line bg-background/60 px-3 py-1.5 font-mono text-xs tracking-[0.14em] text-foreground">
                      AURA-042
                    </span>
                    <span className="text-xs text-muted">3 listening</span>
                  </div>
                </article>
              </ScrollReveal>

              {/* Video */}
              <ScrollReveal delay={140} className="sm:col-span-2 lg:col-span-3">
                <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#100b0d] p-6 text-[#fbf2ea] sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-60"
                    style={{
                      background:
                        "radial-gradient(circle at 75% 20%, rgba(255,77,141,0.22), transparent 55%), radial-gradient(circle at 15% 90%, rgba(255,106,61,0.2), transparent 55%)",
                    }}
                  />
                  <div className="relative">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                      <Video className="h-3 w-3 text-[#ff9a63]" aria-hidden="true" />
                      04 · Video mode
                    </span>
                    <h3 className="mt-6 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                      The music video, done right.
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-white/55">
                      Swipe for brightness and volume, pick 360p to 1080p, toggle
                      captions and keep the video in a movable window.
                    </p>
                  </div>
                  <div className="relative mt-8 flex items-center gap-4">
                    <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur">
                      <Play className="h-5 w-5 fill-white text-white" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="h-1 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-2/5 rounded-full bg-aura" />
                      </div>
                      <div className="mt-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                        <span>1:42 / 4:08</span>
                        <span className="rounded-full border border-white/15 px-2 py-0.5">
                          1080p
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            </div>

            {/* The rest of the feature set */}
            <ScrollReveal delay={80}>
              <div className="mt-3 rounded-[1.75rem] border border-line bg-surface/50 p-6 sm:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl italic tracking-tight sm:text-3xl">
                    And the essentials, covered.
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    7 more
                  </span>
                </div>
                <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                  {EXTRA_FEATURES.map((feature) => (
                    <div
                      key={feature.title}
                      className="flex gap-3 border-t border-line pt-4"
                    >
                      <feature.icon
                        className="mt-0.5 h-4 w-4 shrink-0 text-ember"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="text-sm font-semibold">{feature.title}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ---------------- Screenshots ---------------- */}
        <section
          id="screenshots"
          className="relative border-y border-line bg-surface/30 py-20 sm:py-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-aura opacity-[0.07] blur-[120px]"
          />
          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end">
              <ScrollReveal>
                <Eyebrow>A closer look</Eyebrow>
                <h2 className="mt-4 text-balance text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
                  Seven screens.
                  <span className="block font-display font-normal italic tracking-[-0.01em]">
                    One <span className="text-aura">obsession.</span>
                  </span>
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-base lg:pb-1">
                  No mockups, no marketing renders. These are the real screens
                  from the current build, warts and all.
                </p>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={120}>
              <div className="mt-16">
                <ScreenshotGallery shots={SCREENSHOTS} />
              </div>
            </ScrollReveal>

            <div className="mt-14 text-center">
              <a
                href={RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-ember"
              >
                Browse every release
                <ExternalLink
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>

        {/* ---------------- Tech stack ---------------- */}
        <section id="tech" className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <ScrollReveal>
                <Eyebrow>Under the hood</Eyebrow>
                <h2 className="mt-4 text-balance text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
                  Quietly
                  <span className="block font-display font-normal italic tracking-[-0.01em] text-aura">
                    over-engineered.
                  </span>
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
                  AuraMusic uses the standard Android toolkit, used properly.
                  That means fast, stable playback across devices — and a
                  codebase you can actually read.
                </p>
                <a
                  href={`${GITHUB_REPO}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-ember"
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  Read the source
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </ScrollReveal>

              <div className="grid gap-x-8 sm:grid-cols-2">
                {TECH_STACK.map((tech, index) => (
                  <ScrollReveal key={tech.name} delay={index * 40}>
                    <div className="group border-t border-line py-4 transition-colors hover:border-ember/60">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] text-ember">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="text-base font-semibold tracking-tight">
                          {tech.name}
                        </h3>
                      </div>
                      <p className="mt-1 pl-6 text-xs text-muted">
                        {tech.description}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Open source ---------------- */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d080a] px-6 py-12 text-[#fbf2ea] sm:px-10 sm:py-16 lg:px-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-aura opacity-25 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-40 -left-20 h-[24rem] w-[24rem] rounded-full bg-rose opacity-15 blur-[100px]"
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
              <div>
                <Eyebrow light>Open source · GPL-3.0</Eyebrow>
                <h2 className="mt-4 text-balance text-[clamp(2.25rem,4.8vw,4rem)] font-semibold leading-[0.96] tracking-[-0.04em]">
                  Open by default.
                  <span className="block font-display font-normal italic tracking-[-0.01em] text-aura">
                    Yours by design.
                  </span>
                </h2>
                <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/55 sm:text-base">
                  No tracking, no ads, no hidden agenda. Every line of AuraMusic
                  is on GitHub, so you can verify the claims on this page
                  instead of taking our word for it.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["GPL-3.0", "No trackers", "No ads", "Community built"].map(
                    (badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-white/65"
                      >
                        <Check className="h-3 w-3 text-[#ff9a63]" aria-hidden="true" />
                        {badge}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <GithubIcon className="h-8 w-8" aria-hidden="true" />
                </div>
                <a
                  href={GITHUB_REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#17100e] transition-transform hover:scale-[1.02]"
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  Star the repo
                </a>
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  All releases
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- FAQ ---------------- */}
        <section id="faq" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <div className="self-start lg:sticky lg:top-28">
              <ScrollReveal>
                <Eyebrow>Good to know</Eyebrow>
                <h2 className="mt-4 text-balance text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
                  Questions,
                  <span className="block font-display font-normal italic tracking-[-0.01em] text-aura">
                    answered.
                  </span>
                </h2>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
                  Still curious? The community is friendly, and the issue tracker
                  is always open.
                </p>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-ember"
                  >
                    <DiscordIcon className="h-4 w-4" />
                    Discord
                  </a>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-ember"
                  >
                    <TelegramIcon className="h-4 w-4" />
                    Telegram
                  </a>
                  <a
                    href={`${GITHUB_REPO}/issues`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-ember"
                  >
                    GitHub issues
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal delay={100}>
              <FaqAccordion faqs={FAQS} />
            </ScrollReveal>
          </div>
        </section>

        {/* ---------------- Final CTA ---------------- */}
        <section className="relative px-5 pb-20 sm:px-8 sm:pb-28">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#0d080a] px-6 py-20 text-center text-[#fbf2ea] sm:py-28">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/3 rounded-full bg-aura opacity-30 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 60% 50% at 50% 110%, rgba(255,77,141,0.18), transparent 70%)",
              }}
            />
            <div className="relative mx-auto max-w-3xl">
              <Eyebrow light>Ready when you are</Eyebrow>
              <h2 className="mt-5 text-balance font-display text-[clamp(3.2rem,9vw,7.5rem)] italic leading-[0.82] tracking-[-0.02em]">
                Hear the <span className="text-aura">difference.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-white/55 sm:text-base">
                Download AuraMusic and hear YouTube Music the way it was meant to
                sound: beautiful, powerful and free.
              </p>
              <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => setDownloadOpen(true)}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-aura px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-ember/25 transition-transform hover:scale-[1.02]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download APK
                  <ChevronRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  All releases
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-5 text-xs text-white/35">
                Android 8.0+ · Direct APK from GitHub · No account required
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter onDonate={() => setDonateOpen(true)} />

      <BackToTop />

      <DownloadModal isOpen={downloadOpen} onClose={() => setDownloadOpen(false)} />
      <DonateModal isOpen={donateOpen} onClose={() => setDonateOpen(false)} />
    </div>
  );
}
