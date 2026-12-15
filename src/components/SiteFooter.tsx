import Link from "next/link";
import Image from "next/image";
import { Heart } from "lucide-react";
import DiscordIcon from "./DiscordIcon";
import TelegramIcon from "./TelegramIcon";

const GITHUB_REPO = "https://github.com/TeamAuraMusic/AuraMusic";
const RELEASES_URL = "https://github.com/TeamAuraMusic/AuraMusic/releases";
const TELEGRAM_URL = "https://t.me/AuraMusicUpdates";
const DISCORD_URL = "https://discord.gg/H6Nvy6Fs7Z";

export default function SiteFooter({
  onDonate,
}: {
  onDonate: () => void;
}) {
  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[420px] w-[420px] rounded-full bg-aura opacity-[0.09] blur-[100px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 pb-8 pt-14 sm:px-8 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.15fr_1.85fr] md:gap-16">
          <div className="max-w-sm">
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
                className="h-9 w-9 rounded-xl"
              />
              <span className="text-lg font-semibold tracking-tight">
                Aura<span className="text-aura">Music</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              A free, open-source Android client for YouTube Music. Built for
              people who care how their music sounds, looks and feels.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AuraMusic on Telegram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-foreground"
              >
                <TelegramIcon className="h-4 w-4" />
              </a>
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AuraMusic on Discord"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-foreground"
              >
                <DiscordIcon className="h-4 w-4" />
              </a>
              <a
                href={GITHUB_REPO}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="AuraMusic on GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-foreground"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.41-2.69 5.39-5.25 5.67.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-9 text-sm sm:grid-cols-3">
            <nav aria-label="Product">
              <h2 className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Product
              </h2>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    href="/#features"
                    className="text-foreground/80 transition-colors hover:text-ember"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#screenshots"
                    className="text-foreground/80 transition-colors hover:text-ember"
                  >
                    Preview
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#tech"
                    className="text-foreground/80 transition-colors hover:text-ember"
                  >
                    Tech stack
                  </Link>
                </li>
                <li>
                  <Link
                    href="/changelog"
                    className="text-foreground/80 transition-colors hover:text-ember"
                  >
                    Changelog
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Project">
              <h2 className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Project
              </h2>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={GITHUB_REPO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/80 transition-colors hover:text-ember"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={RELEASES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/80 transition-colors hover:text-ember"
                  >
                    Releases
                  </a>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="text-foreground/80 transition-colors hover:text-ember"
                  >
                    Privacy
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onDonate}
                    className="text-foreground/80 transition-colors hover:text-ember"
                  >
                    Donate
                  </button>
                </li>
              </ul>
            </nav>

            <nav aria-label="Community">
              <h2 className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Community
              </h2>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-foreground/80 transition-colors hover:text-ember"
                  >
                    <TelegramIcon className="h-3.5 w-3.5" />
                    Telegram
                  </a>
                </li>
                <li>
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-foreground/80 transition-colors hover:text-ember"
                  >
                    <DiscordIcon className="h-3.5 w-3.5" />
                    Discord
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/TeamAuraMusic/AuraMusic/issues"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/80 transition-colors hover:text-ember"
                  >
                    Issue tracker
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="mt-14 select-none overflow-hidden border-t border-line pt-6"
        >
          <p className="text-aura bg-clip-text text-[clamp(3.5rem,15vw,12rem)] font-display italic leading-[0.8] tracking-tight opacity-80">
            AuraMusic
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} AuraMusic Project. Not affiliated with
            YouTube or Google LLC. GPL-3.0.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Made with{" "}
            <Heart className="h-3.5 w-3.5 text-rose" aria-hidden="true" /> by{" "}
            <a
              href="https://github.com/chila254"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground/80 underline-offset-4 hover:underline"
            >
              chila254
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
