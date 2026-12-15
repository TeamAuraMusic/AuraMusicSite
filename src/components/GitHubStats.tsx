"use client";

import { Star, Download, Tag, RefreshCw } from "lucide-react";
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
    { icon: Star, label: "stars", value: stats.stars.toLocaleString() },
    {
      icon: Download,
      label: "downloads",
      value: stats.downloads.toLocaleString(),
    },
    { icon: Tag, label: "latest", value: stats.version },
  ];

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
      {items.map((item) => (
        <span key={item.label} className="inline-flex items-center gap-1.5">
          <item.icon className="h-3.5 w-3.5 text-ember" aria-hidden="true" />
          <strong className="font-semibold tabular-nums text-foreground">
            {loading ? "…" : item.value}
          </strong>
          {item.label}
        </span>
      ))}
      <button
        type="button"
        onClick={load}
        aria-label="Refresh live GitHub stats"
        className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
      >
        <RefreshCw
          className={`h-3 w-3 ${loading ? "animate-spin" : ""}`}
          aria-hidden="true"
        />
      </button>
      {!live && !loading ? (
        <span className="text-[11px] text-muted/80">Live counts unavailable</span>
      ) : null}
    </div>
  );
}
