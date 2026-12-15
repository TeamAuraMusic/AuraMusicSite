"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BackToTop from "@/components/BackToTop";
import DonateModal from "@/components/DonateModal";

const sections = [
  {
    title: "No data collection",
    content:
      "AuraMusic does not collect, store, or transmit any personal data. There are no analytics, trackers, or telemetry of any kind. Your listening habits stay on your device.",
  },
  {
    title: "YouTube Music",
    content:
      "AuraMusic accesses YouTube Music to stream audio content. Your use of YouTube Music through AuraMusic is subject to Google's Terms of Service and YouTube's Terms of Service. AuraMusic does not modify or redistribute any content.",
  },
  {
    title: "Local storage",
    content:
      "All preferences, cached songs, playlists, and listening history are stored locally on your device. This data never leaves your device and is entirely under your control.",
  },
  {
    title: "Account login",
    content:
      "YouTube Music account login is optional. If you choose to log in, your credentials are handled entirely through Google's OAuth system. AuraMusic never sees, stores, or transmits your Google password.",
  },
  {
    title: "Listen Together",
    content:
      "The Listen Together feature uses AuraMusicServer to sync playback between users. Room codes are temporary and expire when the session ends. No messages, user data, or listening history are stored on the server.",
  },
  {
    title: "Third-party services",
    content:
      "AuraMusic integrates with the following third-party services for specific features: Kugou, LRCLib, RushLyrics, and BetterLyrics for synced lyrics; Shazam API for music recognition; and Kizzy for Discord Rich Presence. Each service has its own privacy policy. AuraMusic does not share your personal data with any of these services.",
  },
  {
    title: "Open source",
    content:
      "AuraMusic is fully open source under the GPL-3.0 license. You can audit the entire source code on GitHub to verify these privacy claims for yourself.",
  },
  {
    title: "Contact",
    content:
      "If you have any questions or concerns about privacy, please open an issue on our GitHub repository at github.com/TeamAuraMusic/AuraMusic.",
  },
];

export default function PrivacyPage() {
  const [donateOpen, setDonateOpen] = useState(false);
  return (
    <div className="flex min-h-screen flex-col bg-transparent text-foreground">
      <SiteHeader onDonate={() => setDonateOpen(true)} />

      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ember/10 text-ember">
              <Shield className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Privacy Policy
              </h1>
              <p className="mt-1 text-sm text-muted">
                Last updated: March 2026
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-8">
            {sections.map((section) => (
              <section key={section.title}>
                <h2 className="text-lg font-semibold tracking-tight">{section.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {section.content}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-line bg-surface p-5">
            <h2 className="text-base font-semibold">The short version</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Nothing leaves your device unless you choose to. The app is open
              source, so you can check this yourself in the code.
            </p>
            <Link
              href="/"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ember transition-opacity hover:opacity-80"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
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
