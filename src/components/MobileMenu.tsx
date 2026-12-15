"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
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
        className="fixed inset-0 z-[90] bg-zinc-950/50 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className="fixed inset-x-0 bottom-0 z-[95] flex max-h-[85dvh] flex-col rounded-t-2xl border-t border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-zinc-200/70 px-4 dark:border-zinc-800/70">
          <span className="auramusic-gradient-text bg-clip-text text-lg font-semibold text-transparent">
            AuraMusic
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-full p-2 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav id="mobile-nav" aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-2 border-t border-zinc-200/70 pt-4 dark:border-zinc-800/70">
            <a
              href="https://t.me/AuraMusicUpdates"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <TelegramIcon className="h-4 w-4" aria-hidden="true" />
              Telegram
            </a>
            <a
              href="https://discord.gg/H6Nvy6Fs7Z"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <DiscordIcon className="h-4 w-4" aria-hidden="true" />
              Discord
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                onDonate();
              }}
              className="flex w-full items-center justify-center rounded-xl border border-zinc-200 px-3 py-2.5 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-900"
            >
              Donate
            </button>
            {onDownload ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onDownload();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-3 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-zinc-900"
              >
                Download APK
              </button>
            ) : (
              <Link
                href="/"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-3 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-zinc-900"
              >
                Download APK
              </Link>
            )}
          </div>
        </nav>
      </div>
    </div>
  );
}