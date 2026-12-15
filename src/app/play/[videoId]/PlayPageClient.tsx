"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Download, Play, ArrowLeft, Music2 } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import DonateModal from "@/components/DonateModal";
import BackToTop from "@/components/BackToTop";

const AURAMUSIC_SCHEME = "auramusic://";
const GITHUB_REPO = "https://github.com/TeamAuraMusic/AuraMusic";
const DOWNLOAD_URL = `${GITHUB_REPO}/releases/latest/download/AuraMusic.apk`;

export default function PlayPageClient({ videoId }: { videoId: string }) {
  const [donateOpen, setDonateOpen] = useState(false);
  const [appState, setAppState] = useState<"unknown" | "supported" | "unsupported">(
    "unknown",
  );

  useEffect(() => {
    const timer = setTimeout(() => setAppState("unsupported"), 1800);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenApp = () => {
    window.location.href = `${AURAMUSIC_SCHEME}play/${videoId}`;
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <SiteHeader
        onDonate={() => setDonateOpen(true)}
        onDownload={() => window.location.assign(DOWNLOAD_URL)}
      />

      <main className="flex flex-1 items-center justify-center px-4 py-14 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="relative aspect-[16/9] w-full bg-zinc-100 dark:bg-zinc-950">
              <Image
                src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                alt="Shared song thumbnail"
                width={640}
                height={360}
                unoptimized
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
                Shared song
              </span>
            </div>

            <div className="p-6">
              <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                Play this song in AuraMusic
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Someone shared a link with you. Open it in AuraMusic to listen, or
                install the app first if it is not on this phone yet.
              </p>

              <div className="mt-6 space-y-2">
                <button
                  type="button"
                  onClick={handleOpenApp}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-zinc-900"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  Open in AuraMusic
                </button>
                <a
                  href={DOWNLOAD_URL}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download AuraMusic
                </a>
              </div>

              <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                Android 8.0+ · Free and open source
              </p>

              {appState === "unsupported" ? (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
                  AuraMusic does not look installed on this device. Download it
                  from the button above, then open this link again.
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {["Stream music", "Download for offline", "Live lyrics", "Equalizer"].map(
              (feature) => (
                <span
                  key={feature}
                  className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
                >
                  {feature}
                </span>
              ),
            )}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-orange-500 transition-opacity hover:opacity-80"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to the AuraMusic site
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter onDonate={() => setDonateOpen(true)} />
      <BackToTop />
      <DonateModal isOpen={donateOpen} onClose={() => setDonateOpen(false)} />
    </div>
  );
}
