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
    <footer className="border-t border-zinc-200/70 bg-white dark:border-zinc-800/70 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="flex items-center gap-2.5"
              aria-label="AuraMusic home"
            >
              <Image
                src="/app-icon.png"
                alt=""
                width={28}
                height={28}
                className="rounded-lg"
              />
              <span className="auramusic-gradient-text bg-clip-text text-lg font-semibold text-transparent">
                AuraMusic
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
              A free, open-source Android client for YouTube Music.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-10 gap-y-6 text-sm sm:grid-cols-3">
            <nav aria-label="Product">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                Product
              </h2>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/#features"
                    className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#screenshots"
                    className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                  >
                    Preview
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#tech"
                    className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                  >
                    Tech stack
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Project">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                Project
              </h2>
              <ul className="space-y-2">
                <li>
                  <a
                    href={GITHUB_REPO}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={RELEASES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                  >
                    Releases
                  </a>
                </li>
                <li>
                  <Link
                    href="/changelog"
                    className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                  >
                    Changelog
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Community">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                Community
              </h2>
              <ul className="space-y-2">
                <li>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                  >
                    <TelegramIcon className="h-4 w-4" />
                    Telegram
                  </a>
                </li>
                <li>
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                  >
                    <DiscordIcon className="h-4 w-4" />
                    Discord
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onDonate}
                    className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                  >
                    Donate
                  </button>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
                  >
                    Privacy
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-zinc-200/70 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800/70 dark:text-zinc-500">
          <p>
            © {new Date().getFullYear()} AuraMusic Project. Not affiliated with
            YouTube or Google LLC. Licensed under GPL-3.0.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart className="h-3.5 w-3.5 text-pink-500" aria-hidden="true" /> by{" "}
            <a
              href="https://github.com/chila254"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-600 underline-offset-4 hover:underline dark:text-zinc-400"
            >
              chila254
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}