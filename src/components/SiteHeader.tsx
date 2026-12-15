"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Download, Menu } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";
import MobileMenu from "./MobileMenu";

const LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#screenshots", label: "Preview" },
  { href: "/#tech", label: "Tech" },
  { href: "/#faq", label: "FAQ" },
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
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="glass mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full pl-3 pr-2 shadow-[0_18px_50px_-30px_rgb(0_0_0/0.55)] sm:h-16 sm:pl-4 sm:pr-3">
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="AuraMusic home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-aura shadow-lg shadow-ember/20 sm:h-10 sm:w-10">
              <Image
                src="/app-icon.png"
                alt=""
                width={40}
                height={40}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="text-[17px] font-semibold tracking-tight sm:text-lg">
              Aura<span className="text-aura">Music</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2/70 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/changelog"
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2/70 hover:text-foreground"
            >
              Changelog
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-1">
            <DarkModeToggle />
            <button
              type="button"
              onClick={onDonate}
              className="hidden rounded-full px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2/70 hover:text-foreground lg:inline-flex"
            >
              Donate
            </button>
            {onDownload ? (
              <button
                type="button"
                onClick={onDownload}
                aria-label="Download APK"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-aura px-3 text-sm font-semibold text-white shadow-lg shadow-ember/25 transition-transform hover:scale-[1.03] sm:h-10 sm:px-4"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Download</span>
              </button>
            ) : (
              <Link
                href="/"
                aria-label="Download APK"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-aura px-3 text-sm font-semibold text-white shadow-lg shadow-ember/25 transition-transform hover:scale-[1.03] sm:h-10 sm:px-4"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Download</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label="Open menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-surface-2 md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        onDonate={onDonate}
        onDownload={onDownload}
      />
    </>
  );
}
