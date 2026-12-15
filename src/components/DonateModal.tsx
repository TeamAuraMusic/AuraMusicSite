"use client";

import { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";

const CO_KI_URL = "https://ko-fi.com/chila254";
const LIBERAPAY_URL = "https://liberapay.com/chila254";
const DONATION_EMAIL = "franklinfinyange@gmail.com";

export default function DonateModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    // Move focus into the dialog and put it back on the trigger when it closes.
    const previousFocus = document.activeElement as HTMLElement | null;
    dialog.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || active === dialog)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="donate-modal-title"
    >
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-zinc-950/50 backdrop-blur-sm"
      />
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl outline-none focus-visible:outline-none dark:border-zinc-800 dark:bg-zinc-900"
      >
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
          A direct Friends &amp; Family transfer keeps the project independent.
          Ko-fi and Liberapay are fine too, if you prefer one of them.
        </p>

        <div className="mt-5 space-y-2">
          <a
            href={CO_KI_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-between rounded-xl border border-zinc-200 px-4 py-3 text-sm font-medium transition-colors hover:border-orange-400 hover:bg-orange-50 dark:border-zinc-800 dark:hover:border-orange-500/40 dark:hover:bg-orange-500/10"
          >
            Ko-fi
            <ExternalLink className="h-4 w-4 opacity-60" aria-hidden="true" />
          </a>
          <a
            href={LIBERAPAY_URL}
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
            Send a Friends &amp; Family payment in any currency to support
            AuraMusic directly.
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
            Choose the Friends &amp; Family or personal option. Goods and Services
            is meant for payments for goods, not for support.
          </p>
        </div>
      </div>
    </div>
  );
}