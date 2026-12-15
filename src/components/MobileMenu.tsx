"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Download, X } from "lucide-react";
import DiscordIcon from "@/components/DiscordIcon";
import TelegramIcon from "@/components/TelegramIcon";

const LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#screenshots", label: "Preview" },
  { href: "/#tech", label: "Tech" },
  { href: "/#faq", label: "FAQ" },
  { href: "/changelog", label: "Changelog" },
  { href: "/privacy", label: "Privacy" },
];

export default function MobileMenu({
  open,
  onClose,
  onDonate,
  onDownload,
}: {
  open: boolean;
  onClose: () => void;
  onDonate: () => void;
  onDownload?: () => void;
}) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed inset-x-0 bottom-0 z-[95] flex max-h-[88dvh] flex-col rounded-t-[2rem] border-t border-line bg-surface shadow-2xl"
      >
        <div className="relative flex h-14 shrink-0 items-center justify-center px-5">
          <span className="h-1 w-12 rounded-full bg-line-strong" aria-hidden="true" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="absolute right-4 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="flex-1 overflow-y-auto px-5 pb-6"
        >
          <ul className="flex flex-col">
            {LINKS.map((link, index) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="group flex items-center justify-between border-b border-line py-4"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-ember">
                      0{index + 1}
                    </span>
                    <span className="text-xl font-medium tracking-tight">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid grid-cols-2 gap-2">
            <a
              href="https://t.me/AuraMusicUpdates"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-3 py-3 text-sm font-medium"
            >
              <TelegramIcon className="h-4 w-4" aria-hidden="true" />
              Telegram
            </a>
            <a
              href="https://discord.gg/H6Nvy6Fs7Z"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-3 py-3 text-sm font-medium"
            >
              <DiscordIcon className="h-4 w-4" aria-hidden="true" />
              Discord
            </a>
          </div>

          <div className="mt-2 grid grid-cols-1 gap-2">
            {onDownload ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onDownload();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-aura px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-ember/25"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download APK
              </button>
            ) : (
              <Link
                href="/"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-aura px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-ember/25"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download APK
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                onClose();
                onDonate();
              }}
              className="rounded-xl border border-line px-4 py-3.5 text-sm font-semibold transition-colors hover:bg-surface-2"
            >
              Donate
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
