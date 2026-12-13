"use client";

import { Star, Download, Tag } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

interface Stats {
  stars: number;
  downloads: number;
  version: string;
}

// Fallback shown while the GitHub API request runs and when it fails.
const FALLBACK: Stats = { stars: 0, downloads: 0, version: "—" };

async function fetchStats(): Promise<Stats> {
  try {
    const [repoRes, releasesRes] = await Promise.all([
      fetch("https://api.github.com/repos/TeamAuraMusic/AuraMusic"),
      fetch("https://api.github.com/repos/TeamAuraMusic/AuraMusic/releases"),
    ]);

    if (!repoRes.ok) throw new Error("GitHub API request failed");

    const repo = await repoRes.json();
    const releases = await releasesRes.json();

    let totalDownloads = 0;
    let latestVersion = "";

    if (Array.isArray(releases) && releases.length > 0) {
      latestVersion = releases[0].tag_name || "";
      for (const release of releases) {
        for (const asset of release.assets || []) {
          totalDownloads += asset.download_count || 0;
        }
      }
    }

    return {
      stars: repo.stargazers_count || 0,
      downloads: totalDownloads,
      version: latestVersion || "—",
    };
  } catch {
    return FALLBACK;
  }
}

export default function GitHubStats() {
  const [stats, setStats] = useState<Stats>(FALLBACK);
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    setLoading(true);
    fetchStats().then((data) => {
      setStats(data);
      setLive(data.stars > 0 || data.downloads > 0);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const items = [
    { icon: Star, label: "Stars", value: stats.stars.toLocaleString() },
    { icon: Download, label: "Downloads", value: stats.downloads.toLocaleString() },
    { icon: Tag, label: "Version", value: stats.version },
  ];

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="grid grid-cols-3 gap-2">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-zinc-200 bg-white px-2 py-2.5 text-center dark:border-zinc-800 dark:bg-zinc-900"
          >
            <item.icon
              className="mx-auto mb-1 h-4 w-4 text-orange-500 dark:text-orange-400"
              aria-hidden="true"
            />
            <p className="text-sm font-bold tabular-nums">
              {loading ? "…" : item.value}
            </p>
            <p className="text-[10px] text-zinc-500 dark:text-zinc-400">{item.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-center gap-2 text-[11px] text-zinc-400 dark:text-zinc-500">
        {!live && !loading ? (
          <span>Live counts unavailable</span>
        ) : null}
        <button
          type="button"
          onClick={load}
          className="rounded-full px-2 py-0.5 font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-300"
        >
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>
    </div>
  );
}
