"use client";

import { Star, Download, Tag, RefreshCw } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

interface Stats {
  stars: number;
  downloads: number;
  version: string;
  updatedAt?: string;
  live?: boolean;
}

// A real snapshot rendered immediately, so the row never collapses while the
// live request is in flight. The API route replaces it with current numbers.
const FALLBACK: Stats = {
  stars: 147,
  downloads: 34624,
  version: "v3.3.0",
};

const CACHE_KEY = "auramusic-github-stats";

function isValidStats(value: unknown): value is Stats {
  if (!value || typeof value !== "object") return false;
  const stats = value as Stats;
  return (
    typeof stats.stars === "number" &&
    typeof stats.downloads === "number" &&
    typeof stats.version === "string" &&
    stats.version.length > 0
  );
}

export default function GitHubStats() {
  const [stats, setStats] = useState<Stats>(FALLBACK);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/github-stats", {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("Stats request failed");

      const data: unknown = await response.json();
      if (!isValidStats(data)) throw new Error("Unexpected stats payload");

      setStats(data);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
      } catch {
        // Storage can be unavailable in private browsing; the live data is
        // still displayed.
      }
    } catch {
      // Keep the last known values on screen. The API route already falls
      // back to a real snapshot, so there is nothing to blank out here.
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed: unknown = JSON.parse(cached);
        if (isValidStats(parsed)) setStats(parsed);
      }
    } catch {
      // Ignore unreadable cache entries.
    }

    load();

    const interval = window.setInterval(load, 15 * 60 * 1000);
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") load();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [load]);

  const items = [
    { icon: Star, label: "stars", value: stats.stars.toLocaleString() },
    {
      icon: Download,
      label: "downloads",
      value: stats.downloads.toLocaleString(),
    },
    { icon: Tag, label: "latest", value: stats.version },
  ];

  return (
    <div
      className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted"
      aria-live="polite"
      aria-busy={loading}
      title={
        stats.live
          ? "Live from GitHub"
          : "Last known GitHub snapshot; refreshed automatically"
      }
    >
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <item.icon className="h-3.5 w-3.5 text-ember" aria-hidden="true" />
          <strong className="font-semibold tabular-nums text-foreground">
            {item.value}
          </strong>
          {item.label}
        </span>
      ))}
      <button
        type="button"
        onClick={load}
        aria-label="Refresh GitHub stats"
        title="Refresh GitHub stats"
        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
      >
        <RefreshCw
          className={`h-3 w-3 ${loading ? "animate-spin" : ""}`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
