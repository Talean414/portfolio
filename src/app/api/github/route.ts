import { NextResponse } from "next/server";
import { GITHUB_SNAPSHOT, PROFILE, type GitHubRepoSummary } from "@/data/portfolio";

const CACHE_TTL_MS = 5 * 60 * 1000;

interface CachedPayload {
  fetchedAt: number;
  source: "live" | "snapshot";
  profile: typeof GITHUB_SNAPSHOT.profile;
  repos: GitHubRepoSummary[];
}

let memoryCache: CachedPayload | null = null;

interface RawGitHubRepo {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  size: number;
  license?: { spdx_id?: string | null } | null;
  default_branch: string;
  created_at: string;
  pushed_at: string;
  updated_at: string;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const forceRefresh = searchParams.get("refresh") === "1";

  if (!forceRefresh && memoryCache && Date.now() - memoryCache.fetchedAt < CACHE_TTL_MS) {
    return NextResponse.json({
      source: memoryCache.source,
      fetchedAt: new Date(memoryCache.fetchedAt).toISOString(),
      profile: memoryCache.profile,
      repos: memoryCache.repos,
    });
  }

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "talean414-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${PROFILE.handle}`, {
        headers,
        signal: AbortSignal.timeout(6000),
        cache: "no-store",
      }),
      fetch(`https://api.github.com/users/${PROFILE.handle}/repos?per_page=100&sort=updated`, {
        headers,
        signal: AbortSignal.timeout(6000),
        cache: "no-store",
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API returned ${userRes.status}/${reposRes.status}`);
    }

    const user = await userRes.json();
    const rawRepos = (await reposRes.json()) as RawGitHubRepo[];

    if (!Array.isArray(rawRepos)) {
      throw new Error("Unexpected GitHub repos payload");
    }

    const profile = {
      login: String(user.login || PROFILE.handle),
      htmlUrl: String(user.html_url || PROFILE.githubUrl),
      avatarUrl: String(user.avatar_url || PROFILE.githubAvatarRemote),
      publicRepos: Number(user.public_repos ?? rawRepos.length),
      followers: Number(user.followers ?? 0),
      following: Number(user.following ?? 0),
      createdAt: String(user.created_at || GITHUB_SNAPSHOT.profile.createdAt),
      updatedAt: String(user.updated_at || GITHUB_SNAPSHOT.profile.updatedAt),
    };

    const repos: GitHubRepoSummary[] = rawRepos.map((r) => ({
      name: r.name,
      fullName: r.full_name,
      htmlUrl: r.html_url,
      description: r.description,
      homepage: r.homepage || null,
      language: r.language,
      stars: r.stargazers_count ?? 0,
      forks: r.forks_count ?? 0,
      openIssues: r.open_issues_count ?? 0,
      sizeKb: r.size ?? 0,
      license: r.license?.spdx_id || null,
      defaultBranch: r.default_branch || "main",
      createdAt: r.created_at,
      pushedAt: r.pushed_at,
      updatedAt: r.updated_at,
    }));

    memoryCache = { fetchedAt: Date.now(), source: "live", profile, repos };

    return NextResponse.json({
      source: "live",
      fetchedAt: new Date(memoryCache.fetchedAt).toISOString(),
      profile,
      repos,
    });
  } catch {
    if (memoryCache) {
      return NextResponse.json({
        source: memoryCache.source,
        fetchedAt: new Date(memoryCache.fetchedAt).toISOString(),
        profile: memoryCache.profile,
        repos: memoryCache.repos,
      });
    }
    return NextResponse.json({
      source: "snapshot",
      fetchedAt: GITHUB_SNAPSHOT.profile.updatedAt,
      profile: GITHUB_SNAPSHOT.profile,
      repos: GITHUB_SNAPSHOT.repos,
    });
  }
}
