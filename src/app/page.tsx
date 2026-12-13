"use client";

import {
  Activity,
  BookOpen,
  Download,
  Headphones,
  Mic,
  ListMusic,
  Music,
  Palette,
  Shield,
  SlidersHorizontal,
  Timer,
  Users,
  Volume2,
  Wifi,
    Video, ExternalLink, ChevronRight,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import FaqAccordion from "@/components/FaqAccordion";
import ScrollReveal from "@/components/ScrollReveal";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BackToTop from "@/components/BackToTop";
import GitHubStats from "@/components/GitHubStats";
import DiscordIcon from "@/components/DiscordIcon";
import TelegramIcon from "@/components/TelegramIcon";
import GithubIcon from "@/components/GithubIcon";

const GITHUB_REPO = "https://github.com/TeamAuraMusic/AuraMusic";
const RELEASES_URL = "https://github.com/TeamAuraMusic/AuraMusic/releases";
const TELEGRAM_URL = "https://t.me/AuraMusicUpdates";
const DISCORD_URL = "https://discord.gg/H6Nvy6Fs7Z";

const DONATION_EMAIL = "franklinfinyange@gmail.com";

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
    note: "Quick Picks, a Resume playback card and Trending Now on one screen.",
  },
  {
    src: "/screenshots/2.jpg",
    title: "Player",
    note: "Synced lyrics, auto scroll, and a waveform timeline for the position.",
  },
  {
    src: "/screenshots/3.jpg",
    title: "Videos",
    note: "Continue Watching with progress on every card, plus a Feed to scroll.",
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
    note: "An auto playlist of downloaded songs, with a track list and a Play button.",
  },
];

const FEATURES = [
  {
    icon: Activity,
    title: "Real-time audio visualizer",
    description:
      "Immersive wave animations from the Android Visualizer API. An ocean-wave progress bar and a liquid notification slider add motion to playback.",
  },
  {
    icon: Music,
    title: "YouTube Music integration",
    description:
      "Play any song or video from YouTube Music. Your library, playlists and recommendations stay right where you left them.",
  },
  {
    icon: Video,
    title: "Video mode",
    description:
      "Watch official music videos with swipe gestures for brightness and volume, smart search, 360p–1080p quality, native subtitles and a CC toggle.",
  },
  {
    icon: Headphones,
    title: "Background playback",
    description:
      "Keep listening while you use other apps, or with the screen off. Music never stops.",
  },
  {
    icon: BookOpen,
    title: "Live lyrics",
    description:
      "Time-synced lyrics from Musixmatch, Paxsenix, LRCLib and BetterLyrics, with word-by-word highlighting.",
  },
  {
    icon: Download,
    title: "Offline playback",
    description:
      "Download and cache songs for listening anywhere, with no connection needed.",
  },
  {
    icon: SlidersHorizontal,
    title: "Equalizer and audio controls",
    description:
      "Fine-tune your sound with AutoMix, a built-in equalizer, custom presets, tempo and pitch adjustment, and skip silence.",
  },
  {
    icon: Mic,
    title: "Music recognition",
    description:
      "Identify any song playing around you with built-in Shazam-powered recognition. Instant results.",
  },
  {
    icon: Users,
    title: "Listen together",
    description:
      "Create a room and share the code. Friends hear the same music in real time, perfectly synced.",
  },
  {
    icon: Palette,
    title: "Material 3 design",
    description:
      "A clean interface built on Google's latest Material Design. Light, dark, black and dynamic themes.",
  },
  {
    icon: ListMusic,
    title: "Playlist management",
    description:
      "Import, create and manage playlists, and reorder songs in your playlist or queue without friction.",
  },
  {
    icon: Volume2,
    title: "Audio normalization",
    description:
      "Consistent volume across tracks. No more sudden jumps in volume between songs.",
  },
  {
    icon: Wifi,
    title: "Account sync",
    description:
      "Sign in with your YouTube Music account to sync songs, artists, albums and playlists across devices.",
  },
  {
    icon: Timer,
    title: "Sleep timer",
    description:
      "Set a timer and playback stops on its own. Good for falling asleep to a favorite track.",
  },
];

const TECH_STACK = [
  { name: "Kotlin", description: "Modern, concise language for Android" },
  { name: "Jetpack Compose", description: "Declarative UI toolkit" },
  { name: "Material 3", description: "Latest design system" },
  { name: "Media3 ExoPlayer", description: "Powerful audio engine" },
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
    description: "Includes Google Cast support. Requires Google Mobile Services (GMS).",
  },
  {
    id: "tv",
    title: "Android TV",
    description: "TV-optimized with 10-foot UI and D-pad navigation.",
  },
];

function Modal({
  onClose,
  children,
  labelledBy,
}: {
  onClose: () => void;
  children: React.ReactNode;
  labelledBy: string;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-zinc-950/50 backdrop-blur-sm"
      />
      <div className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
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
          <h2 id="download-modal-title" className="text-lg font-semibold">
            Choose your build
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Pick the version of AuraMusic you want to install.
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="rounded-full p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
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
                ? "border-orange-500 bg-orange-50 dark:bg-orange-500/10"
                : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700"
            }`}
          >
            <input
              type="radio"
              name="variant"
              value={v.id}
              checked={variant === v.id}
              onChange={() => setVariant(v.id)}
              className="mt-1 h-4 w-4 accent-orange-500"
            />
            <span>
              <span className="block text-sm font-semibold">{v.title}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                {v.description}
              </span>
            </span>
          </label>
        ))}
      </fieldset>

      <div className="mt-6">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
          Or pick your processor for a smaller download
        </p>
        <div className="grid grid-cols-2 gap-2">
          {ARCH_DOWNLOADS.map((arch) => (
            <a
              key={arch.id}
              href={arch.url}
              className="rounded-lg border border-zinc-200 p-3 text-left transition-colors hover:border-orange-400 hover:bg-orange-50 dark:border-zinc-800 dark:hover:border-orange-500/40 dark:hover:bg-orange-500/10"
            >
              <span className="block text-sm font-semibold">{arch.name}</span>
              <span className="mt-0.5 block text-xs text-zinc-500 dark:text-zinc-400">
                {arch.detail}
              </span>
            </a>
          ))}
        </div>
        <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
          Not sure? Standard works on every device and picks the right one itself.
        </p>
      </div>

      <a
        href={DOWNLOAD_URLS[variant]}
        onClick={onClose}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        Download {variant === "standard" ? "Standard" : variant === "cast" ? "Cast" : "Android TV"}
      </a>
    </Modal>
  );
}

function DonateModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  return (
    <Modal onClose={onClose} labelledBy="donate-modal-title">
      <div className="flex items-start justify-between gap-4">
        <h2 id="donate-modal-title" className="text-lg font-semibold">
          Support AuraMusic
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="rounded-full p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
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

      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        A direct Friends &amp; Family transfer keeps the project independent. Ko-fi
        and Liberapay are fine too, if you prefer one of them.
      </p>

      <div className="mt-5 space-y-2">
        <a
          href="https://ko-fi.com/chila254"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-between rounded-xl border border-zinc-200 px-4 py-3 text-sm font-medium transition-colors hover:border-orange-400 hover:bg-orange-50 dark:border-zinc-800 dark:hover:border-orange-500/40 dark:hover:bg-orange-500/10"
        >
          Ko-fi
          <ExternalLink className="h-4 w-4 opacity-60" aria-hidden="true" />
        </a>
        <a
          href="https://liberapay.com/chila254"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-between rounded-xl border border-zinc-200 px-4 py-3 text-sm font-medium transition-colors hover:border-orange-400 hover:bg-orange-50 dark:border-zinc-800 dark:hover:border-orange-500/40 dark:hover:bg-orange-500/10"
        >
          Liberapay
          <ExternalLink className="h-4 w-4 opacity-60" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
        <p className="text-sm font-semibold">Friends &amp; Family</p>
        <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          Send a Friends &amp; Family payment in any currency to support AuraMusic
          directly.
        </p>
        <div className="mt-3 flex items-center gap-2">
          <code className="min-w-0 flex-1 truncate rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium dark:border-zinc-800 dark:bg-zinc-900">
            {DONATION_EMAIL}
          </code>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(DONATION_EMAIL)}
            className="shrink-0 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-80 dark:bg-white dark:text-zinc-900"
          >
            Copy
          </button>
        </div>
        <p className="mt-3 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-500">
          Choose the Friends &amp; Family or personal option. Goods and Services is
          meant for payments for goods, not for support.
        </p>
      </div>
    </Modal>
  );
}

export default function Home() {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <SiteHeader
        onDonate={() => setDonateOpen(true)}
        onDownload={() => setDownloadOpen(true)}
      />

      <main className="flex-grow">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-40 h-[32rem] bg-[radial-gradient(ellipse_50%_50%_at_50%_0%,rgb(249_115_22/0.18),transparent_70%)] dark:bg-[radial-gradient(ellipse_50%_50%_at_50%_0%,rgb(236_72_153/0.16),transparent_70%)]"
          />
          <div className="mx-auto max-w-3xl px-4 pb-16 pt-14 text-center sm:px-6 sm:pt-20 lg:px-8">
            <ScrollReveal>
              <Link
                href="/changelog"
                className="group inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1.5 text-xs font-medium text-zinc-600 backdrop-blur transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400 dark:hover:text-zinc-50"
              >
                <span className="inline-flex h-1.5 w-1.5 rounded-full bg-orange-500" aria-hidden="true" />
                v3.3.0 out now
                <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <h1 className="mt-5 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                YouTube Music, your way on{" "}
                <span className="auramusic-gradient-text">Android</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={160}>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
                AuraMusic is a free, open-source Android music player. It plays
                YouTube Music, adds live lyrics, a real equalizer and offline
                downloads, with a Material 3 interface you can live in.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={240}>
              <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setDownloadOpen(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 dark:bg-white dark:text-zinc-900"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download the APK
                </button>
                <a
                  href={GITHUB_REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  View on GitHub
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={320}>
              <p className="mt-6 text-xs text-zinc-500 dark:text-zinc-500">
                Android 8.0+ · Direct APK · Free and open source (GPL-3.0)
              </p>
            </ScrollReveal>

            <ScrollReveal delay={380}>
              <div className="mt-10 flex flex-col items-center gap-3">
                <GitHubStats />
                <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
                  >
                    <TelegramIcon className="h-3.5 w-3.5" />
                    Telegram
                  </a>
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
                  >
                    <DiscordIcon className="h-3.5 w-3.5" />
                    Discord
                  </a>
                  <a
                    href={RELEASES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
                  >
                    All releases
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Screenshots */}
        <section id="screenshots" className="border-t border-zinc-200/70 py-16 sm:py-20 dark:border-zinc-800/70">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-semibold uppercase tracking-widest text-orange-500 dark:text-orange-400">
                  Preview
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  See it in action
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Seven screens from the current build. Album art leads, and the
                  text stays out of the way of the picture.
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {SCREENSHOTS.map((shot, i) => (
                <ScrollReveal key={shot.title} delay={Math.min(i * 50, 300)}>
                  <figure className="group h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
                    <div className="relative aspect-[9/16] bg-zinc-100 dark:bg-zinc-950">
                      <Image
                        src={shot.src}
                        alt={`AuraMusic ${shot.title} screen`}
                        width={640}
                        height={1136}
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                        {shot.title}
                      </span>
                    </div>
                    <figcaption className="p-3.5">
                      <p className="text-xs font-semibold">{shot.title}</p>
                      <p className="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {shot.note}
                      </p>
                    </figcaption>
                  </figure>
                </ScrollReveal>
              ))}
            </div>

            <div className="mt-8 text-center">
              <a
                href={RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-orange-500 transition-opacity hover:opacity-80"
              >
                All releases
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="border-y border-zinc-200/70 bg-zinc-50 py-16 sm:py-20 dark:border-zinc-800/70 dark:bg-zinc-900/40"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-semibold uppercase tracking-widest text-orange-500 dark:text-orange-400">
                  Features
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  Packed with features
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Everything you need for the best music experience on Android.
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f, i) => (
                <ScrollReveal key={f.title} delay={Math.min(i * 40, 280)}>
                  <article className="group relative h-full overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-orange-500/40">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br from-orange-500/15 to-pink-500/15 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div className="relative mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
                      <f.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="relative font-semibold">{f.title}</h3>
                    <p className="relative mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {f.description}
                    </p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Tech stack */}
        <section id="tech" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="mx-auto max-w-2xl text-center">
                <p className="text-xs font-semibold uppercase tracking-widest text-orange-500 dark:text-orange-400">
                  Built with
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  Modern tech, used properly
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  AuraMusic uses the standard Android toolkit so it stays fast and
                  stable across devices.
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {TECH_STACK.map((t, i) => (
                <ScrollReveal key={t.name} delay={i * 50}>
                  <div className="h-full rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-orange-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-orange-500/40">
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      {t.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Open source strip */}
        <section className="border-y border-zinc-200/70 bg-zinc-50 py-10 dark:border-zinc-800/70 dark:bg-zinc-900/40">
          <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-orange-500" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wide text-orange-500 dark:text-orange-400">
                  100% open source
                </span>
              </div>
              <h2 className="mt-2 text-lg font-bold sm:text-2xl">
                Transparent and community driven
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                AuraMusic is licensed under GPL-3.0 and the source code is on
                GitHub. No tracking, no ads, no hidden agenda.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 text-white shadow-lg">
                <GithubIcon className="h-7 w-7" aria-hidden="true" />
              </div>
              <Link
                href={GITHUB_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-orange-500 transition-opacity hover:opacity-80"
              >
                Explore on GitHub
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <div className="mb-8 text-center">
                <p className="text-xs font-semibold uppercase tracking-widest text-orange-500 dark:text-orange-400">
                  FAQ
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                  Frequently asked questions
                </h2>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <FaqAccordion faqs={FAQS} />
            </ScrollReveal>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative overflow-hidden bg-zinc-900 py-16 text-white sm:py-20 dark:bg-zinc-900">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgb(249_115_22/0.22),transparent_70%)]"
          />
          <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Ready to change how you listen?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
              Download AuraMusic and try YouTube Music the way it was meant to be:
              beautiful, powerful and free.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setDownloadOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-zinc-900 shadow-lg transition-opacity hover:opacity-90"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download APK
              </button>
              <a
                href={RELEASES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                All releases
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-4 text-xs text-zinc-500">
              Android 8.0+ · Direct APK from GitHub · Free and open source
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />

      <BackToTop />

      <DownloadModal isOpen={downloadOpen} onClose={() => setDownloadOpen(false)} />
      <DonateModal isOpen={donateOpen} onClose={() => setDonateOpen(false)} />
    </div>
  );
}
