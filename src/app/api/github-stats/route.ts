import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const REPO = "TeamAuraMusic/AuraMusic";

type Stats = {
  stars: number;
  downloads: number;
  version: string;
  updatedAt: string;
  live: boolean;
};

// Last known real numbers. These are only used when GitHub's API is
// unavailable, so the page never drops to zeroes or em dashes.
const FALLBACK: Stats = {
  stars: 147,
  downloads: 34624,
  version: "v3.3.0",
  updatedAt: "2026-12-15T08:39:00.000Z",
  live: false,
};

// Keeps the last successful result for the life of the server process.
let lastGood: Stats | null = null;

async function github<T>(path: string): Promise<T> {
  const response = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "AuraMusicSite",
      ...(process.env.GITHUB_TOKEN
        ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
        : {}),
    },
    // At most one request per endpoint every 15 minutes, no matter how many
    // visitors load the page. Set GITHUB_TOKEN in production for a higher limit.
    next: { revalidate: 900 },
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`GitHub responded with ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function GET() {
  try {
    const [repo, releases] = await Promise.all([
      github<{ stargazers_count?: number }>(`/repos/${REPO}`),
      github<
        Array<{
          tag_name?: string;
          assets?: Array<{ download_count?: number }>;
        }>
      >(`/repos/${REPO}/releases?per_page=100`),
    ]);

    const releaseList = Array.isArray(releases) ? releases : [];
    const downloads = releaseList.reduce(
      (total, release) =>
        total +
        (release.assets ?? []).reduce(
          (sum, asset) => sum + (asset.download_count ?? 0),
          0,
        ),
      0,
    );

    const stats: Stats = {
      stars: repo.stargazers_count ?? lastGood?.stars ?? FALLBACK.stars,
      downloads: downloads || lastGood?.downloads || FALLBACK.downloads,
      version:
        releaseList[0]?.tag_name ?? lastGood?.version ?? FALLBACK.version,
      updatedAt: new Date().toISOString(),
      live: true,
    };

    lastGood = stats;

    return NextResponse.json(stats, {
      headers: {
        "Cache-Control":
          "public, s-maxage=300, stale-while-revalidate=86400",
      },
    });
  } catch {
    const stats = lastGood ?? FALLBACK;

    return NextResponse.json(stats, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  }
}
