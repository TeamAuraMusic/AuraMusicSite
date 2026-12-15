"use client";

import Link from "next/link";
import { useState } from "react";
import { Home, Menu, Sparkles, Images, HelpCircle } from "lucide-react";
import Image from "next/image";
import DarkModeToggle from "./DarkModeToggle";
import MobileMenu from "./MobileMenu";

const LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#screenshots", label: "Preview" },
  { href: "/#tech", label: "Tech" },
  { href: "/#faq", label: "FAQ" },
];

const MOBILE_TABS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/#features", label: "Features", icon: Sparkles },
  { href: "/#screenshots", label: "Preview", icon: Images },
  { href: "/#faq", label: "FAQ", icon: HelpCircle },
];

export default function SiteHeader({
  onDonate,
  onDownload,
}: {
  onDonate: () => void;
  onDownload?: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop top header */}
      <header className="sticky top-0 z-50 hidden border-b border-zinc-200/70 bg-white/80 backdrop-blur-md md:block dark:border-zinc-800/70 dark:bg-zinc-950/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <Link
              href="/"
              className="flex items-center gap-2.5"
              aria-label="AuraMusic home"
            >
              <Image
                src="/app-icon.png"
                alt=""
                width={32}
                height={32}
                className="rounded-lg"
              />
              <span className="auramusic-gradient-text bg-clip-text text-xl font-semibold tracking-tight text-transparent">
                AuraMusic
              </span>
            </Link>

            <nav aria-label="Main" className="flex items-center gap-6">
              {LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/changelog"
                className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
              >
                Changelog
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-1.5">
            <DarkModeToggle />
            <button
              type="button"
              onClick={onDonate}
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
            >
              Donate
            </button>
            <Link
              href={onDownload ? "#" : "/"}
              onClick={
                onDownload
                  ? (event) => {
                      event.preventDefault();
                      onDownload();
                    }
                  : undefined
              }
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-85 dark:bg-white dark:text-zinc-900"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="M7 10l5 5 5-5" />
                <path d="M12 15V3" />
              </svg>
              Download
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile bottom bar */}
      <nav
        aria-label="Mobile bottom"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-zinc-200/80 bg-white/95 backdrop-blur-md md:hidden dark:border-zinc-800/80 dark:bg-zinc-950/95"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-center px-1">
          {MOBILE_TABS.map((tab) => (
            <Link
              key={tab.label}
              href={tab.href}
              className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              <tab.icon className="h-5 w-5" aria-hidden="true" />
              {tab.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Menu"
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
            More
          </button>
        </div>
      </nav>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        onDonate={onDonate}
        onDownload={onDownload}
      />
    </>
  );
}