"use client";

import { useEffect, useRef, useState } from "react";
import {
  Eye,
  GitBranch,
  GitCommitHorizontal,
  GitFork,
  GitPullRequest,
  Heart,
  Scale,
  Star,
  Calendar,
} from "lucide-react";
import type { GitHubRepoSummary } from "@/data/portfolio";

interface Props {
  projectId: string;
  repoName: string;
  defaultBranch: string;
  commits: number;
  license: string | null;
  fallbackPushedAt: string;
  fallbackCreatedAt: string;
  fallbackOpenPrs?: number;
}

const LIKED_KEY = "talean414_liked_projects";

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function ProjectDetailActions({
  projectId,
  repoName,
  defaultBranch,
  commits,
  license,
  fallbackPushedAt,
  fallbackCreatedAt,
  fallbackOpenPrs = 0,
}: Props) {
  const [likes, setLikes] = useState(0);
  const [views, setViews] = useState(0);
  const [liked, setLiked] = useState(false);
  const [repo, setRepo] = useState<GitHubRepoSummary | null>(null);
  const [source, setSource] = useState<"live" | "snapshot">("snapshot");
  const recordedRef = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(LIKED_KEY);
        if (raw) {
          const arr = JSON.parse(raw) as string[];
          if (Array.isArray(arr) && arr.includes(projectId)) setLiked(true);
        }
      } catch {
        // ignore storage errors
      }
    }, 0);

    if (!recordedRef.current) {
      recordedRef.current = true;
      fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, action: "view" }),
      })
        .then((r) => r.json())
        .then((d) => {
          if (d?.stats) {
            setLikes(Number(d.stats.likes ?? 0));
            setViews(Number(d.stats.views ?? 0));
          }
        })
        .catch(() => {});
    }

    fetch("/api/github")
      .then((r) => r.json())
      .then((d) => {
        if (d?.source === "live" || d?.source === "snapshot") setSource(d.source);
        const found = (d?.repos as GitHubRepoSummary[] | undefined)?.find(
          (r) => r.name.toLowerCase() === repoName.toLowerCase()
        );
        if (found) setRepo(found);
      })
      .catch(() => {});

    return () => window.clearTimeout(timer);
  }, [projectId, repoName]);

  const handleLike = async () => {
    if (liked) return;
    setLiked(true);
    setLikes((n) => n + 1);
    try {
      const raw = localStorage.getItem(LIKED_KEY);
      const arr = raw ? (JSON.parse(raw) as string[]) : [];
      if (!arr.includes(projectId)) {
        localStorage.setItem(LIKED_KEY, JSON.stringify([...arr, projectId]));
      }
    } catch {
      // ignore storage errors
    }
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, action: "like" }),
      });
      const d = await res.json();
      if (d?.stats) {
        setLikes(Number(d.stats.likes ?? 0));
        setViews(Number(d.stats.views ?? 0));
      }
    } catch {
      // keep optimistic update
    }
  };

  const pushedAt = repo?.pushedAt || fallbackPushedAt;
  const createdAt = repo?.createdAt || fallbackCreatedAt;
  const openCount = repo ? repo.openIssues : fallbackOpenPrs;
  const repoLicense = repo?.license ?? license;

  return (
    <div className="bg-zinc-900 border border-white/10 rounded-3xl p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-300">
          Repository Snapshot
        </h2>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1 rounded-full bg-lime-400/10 text-lime-400 border border-lime-400/25">
          <span className="w-1.5 h-1.5 rounded-full bg-lime-400" />
          {source === "live" ? "Live GitHub" : "Verified"}
        </span>
      </div>

      <dl className="space-y-3 text-sm">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-zinc-400 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-zinc-500" /> Default branch
          </dt>
          <dd className="font-mono text-xs bg-white/5 border border-white/10 rounded-md px-2 py-0.5">
            {repo?.defaultBranch || defaultBranch}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-zinc-400 flex items-center gap-2">
            <GitCommitHorizontal className="w-4 h-4 text-zinc-500" /> Commits (main)
          </dt>
          <dd className="font-mono font-semibold">{commits}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-zinc-400 flex items-center gap-2">
            <Star className="w-4 h-4 text-zinc-500" /> Stars / Forks
          </dt>
          <dd className="font-mono flex items-center gap-2">
            <span>{repo?.stars ?? 0}</span>
            <span className="text-zinc-600">/</span>
            <span className="inline-flex items-center gap-1">
              <GitFork className="w-3.5 h-3.5 text-zinc-500" />
              {repo?.forks ?? 0}
            </span>
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-zinc-400 flex items-center gap-2">
            <GitPullRequest className="w-4 h-4 text-zinc-500" /> Open issues / PRs
          </dt>
          <dd className="font-mono">{openCount}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-zinc-400 flex items-center gap-2">
            <Scale className="w-4 h-4 text-zinc-500" /> License
          </dt>
          <dd className="font-mono text-xs">{repoLicense || "Unspecified"}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-zinc-400 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-zinc-500" /> Created
          </dt>
          <dd className="text-zinc-300 text-xs font-mono">{formatShortDate(createdAt)}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-zinc-400 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-zinc-500" /> Last push
          </dt>
          <dd className="text-zinc-300 text-xs font-mono">{formatShortDate(pushedAt)}</dd>
        </div>
      </dl>

      <div className="pt-4 border-t border-white/10 flex items-center gap-3">
        <button
          type="button"
          onClick={handleLike}
          className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold border transition cursor-pointer ${
            liked
              ? "bg-red-500/15 border-red-400/40 text-red-300"
              : "bg-white/5 border-white/15 text-zinc-200 hover:border-red-400/40 hover:text-red-300"
          }`}
        >
          <Heart className={`w-4 h-4 ${liked ? "fill-red-400 text-red-400" : ""}`} />
          {liked ? "Liked" : "Appreciate"} · {likes}
        </button>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 bg-white/5 border border-white/10 rounded-full px-3.5 py-2.5">
          <Eye className="w-4 h-4 text-lime-400" /> {views}
        </span>
      </div>
    </div>
  );
}
