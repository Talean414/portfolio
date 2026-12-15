"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Archive,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ExternalLink,
  Eye,
  Filter,
  FolderGit2,
  GitCommitHorizontal,
  GitPullRequest,
  Heart,
  RefreshCw,
  Scale,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  GITHUB_SNAPSHOT,
  OTHER_REPOS,
  PROFILE,
  PROJECTS,
  type GitHubRepoSummary,
  type PortfolioProject,
} from "@/data/portfolio";
import { GithubIcon } from "@/components/BrandIcons";
import { ProjectOverviewModal } from "@/components/ProjectOverviewModal";

const LIKED_KEY = "talean414_liked_projects";
const CATEGORIES = [
  "All",
  "ERP & POS",
  "DevTools & AI",
  "Microservices",
  "Full-Stack",
  "E-Commerce",
];

function formatMonthYear(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function ProjectsExplorer() {
  const [projectFilter, setProjectFilter] = useState("All");
  const [projectSearch, setProjectSearch] = useState("");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [projectStats, setProjectStats] = useState<Record<string, { likes: number; views: number }>>(
    {}
  );
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [showArchiveRepos, setShowArchiveRepos] = useState(false);

  const [ghProfile, setGhProfile] = useState(GITHUB_SNAPSHOT.profile);
  const [ghRepos, setGhRepos] = useState<GitHubRepoSummary[]>(GITHUB_SNAPSHOT.repos);
  const [ghSource, setGhSource] = useState<"live" | "snapshot">("snapshot");
  const [ghSyncing, setGhSyncing] = useState(false);

  useEffect(() => {
    let active = true;
    const storageTimer = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(LIKED_KEY);
        if (raw && active) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) setLiked(new Set(parsed));
        }
      } catch {
        // ignore storage errors
      }
    }, 0);

    fetch("/api/projects")
      .then((r) => r.json())
      .then((d) => {
        if (active && d?.stats) setProjectStats(d.stats);
      })
      .catch(() => {});

    fetch("/api/github")
      .then((r) => r.json())
      .then((d) => {
        if (!active) return;
        if (d?.profile) setGhProfile(d.profile);
        if (Array.isArray(d?.repos) && d.repos.length > 0) setGhRepos(d.repos);
        if (d?.source === "live" || d?.source === "snapshot") setGhSource(d.source);
      })
      .catch(() => {});

    return () => {
      active = false;
      window.clearTimeout(storageTimer);
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject]);

  const syncGitHub = useCallback(async () => {
    setGhSyncing(true);
    try {
      const res = await fetch("/api/github?refresh=1");
      const d = await res.json();
      if (d?.profile) setGhProfile(d.profile);
      if (Array.isArray(d?.repos) && d.repos.length > 0) setGhRepos(d.repos);
      if (d?.source === "live" || d?.source === "snapshot") setGhSource(d.source);
    } catch {
      // keep snapshot
    } finally {
      setGhSyncing(false);
    }
  }, []);

  const repoMap = useMemo(() => {
    const map: Record<string, GitHubRepoSummary> = {};
    for (const r of ghRepos) map[r.name.toLowerCase()] = r;
    return map;
  }, [ghRepos]);

  const newlyDiscoveredRepos = useMemo(() => {
    const known = new Set([
      ...PROJECTS.map((p) => p.repoName.toLowerCase()),
      ...OTHER_REPOS.map((r) => r.name.toLowerCase()),
    ]);
    return ghRepos.filter((r) => !known.has(r.name.toLowerCase()));
  }, [ghRepos]);

  const handleLike = async (projectId: string) => {
    if (liked.has(projectId)) return;
    const next = new Set(liked);
    next.add(projectId);
    setLiked(next);
    try {
      localStorage.setItem(LIKED_KEY, JSON.stringify([...next]));
    } catch {
      // ignore storage errors
    }
    setProjectStats((prev) => ({
      ...prev,
      [projectId]: {
        likes: (prev[projectId]?.likes || 0) + 1,
        views: prev[projectId]?.views || 0,
      },
    }));
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, action: "like" }),
      });
      const d = await res.json();
      if (d?.stats) {
        setProjectStats((prev) => ({
          ...prev,
          [projectId]: { likes: d.stats.likes, views: d.stats.views },
        }));
      }
    } catch {
      // keep optimistic
    }
  };

  const handleViewProject = async (p: PortfolioProject) => {
    setSelectedProject(p);
    setProjectStats((prev) => ({
      ...prev,
      [p.id]: {
        likes: prev[p.id]?.likes || 0,
        views: (prev[p.id]?.views || 0) + 1,
      },
    }));
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: p.id, action: "view" }),
      });
      const d = await res.json();
      if (d?.stats) {
        setProjectStats((prev) => ({
          ...prev,
          [p.id]: { likes: d.stats.likes, views: d.stats.views },
        }));
      }
    } catch {
      // keep optimistic
    }
  };

  const filteredProjects = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchCat = projectFilter === "All" || p.category === projectFilter;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.repoName.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)) ||
        p.modules.some(
          (m) => m.name.toLowerCase().includes(q) || m.detail.toLowerCase().includes(q)
        )
      );
    });
  }, [projectFilter, projectSearch]);

  const showSpotlight = projectFilter === "All" && !projectSearch.trim();
  const flagshipProjects = showSpotlight ? filteredProjects.filter((p) => p.flagship) : [];
  const gridProjects = showSpotlight
    ? filteredProjects.filter((p) => !p.flagship)
    : filteredProjects;

  const renderProjectCard = (p: PortfolioProject, wide = false, reverse = false) => {
    const stats = projectStats[p.id] || { likes: 0, views: 0 };
    const isLiked = liked.has(p.id);
    const liveRepo = repoMap[p.repoName.toLowerCase()];

    if (wide) {
      return (
        <article
          key={p.id}
          className="group bg-zinc-900 border border-white/10 hover:border-lime-400/45 rounded-3xl overflow-hidden transition-all duration-300 grid lg:grid-cols-12 shadow-2xl shadow-black/40"
        >
          <div
            className={`lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] lg:min-h-full overflow-hidden cursor-pointer bg-zinc-950 ${
              reverse ? "lg:order-2" : ""
            }`}
            onClick={() => handleViewProject(p)}
          >
            <Image
              src={p.image}
              alt={`${p.title} — ${p.subtitle}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover group-hover:scale-[1.02] transition duration-700"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/10 to-transparent ${
                reverse
                  ? "lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-zinc-900/60"
                  : "lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-zinc-900/60"
              }`}
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {p.flagship && (
                <span className="bg-lime-400 text-zinc-950 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Flagship System
                </span>
              )}
              <span className="bg-zinc-950/85 backdrop-blur text-xs font-semibold px-3 py-1 rounded-full border border-white/15">
                {p.category}
              </span>
              {p.license && (
                <span className="bg-zinc-950/85 backdrop-blur text-xs font-mono px-2.5 py-1 rounded-full border border-white/15 text-zinc-300 inline-flex items-center gap-1">
                  <Scale className="w-3 h-3 text-lime-400" /> {p.license}
                </span>
              )}
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="bg-zinc-950/85 backdrop-blur text-[11px] font-mono text-zinc-300 px-3 py-1 rounded-full border border-white/10">
                {p.fullName}
              </span>
              <span className="bg-white text-zinc-950 text-xs font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                <Eye className="w-3.5 h-3.5" /> Inspect system
              </span>
            </div>
          </div>

          <div className={`lg:col-span-6 p-6 sm:p-8 flex flex-col ${reverse ? "lg:order-1" : ""}`}>
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400 mb-3">
              <span className="text-lime-400 bg-lime-400/10 border border-lime-400/25 rounded-full px-2.5 py-0.5">
                {p.status}
              </span>
              <span>{p.period}</span>
              <span className="text-zinc-700">·</span>
              <span className="inline-flex items-center gap-1">
                <GitCommitHorizontal className="w-3.5 h-3.5" /> {p.repoMeta.commits} commits
              </span>
              {(liveRepo?.openIssues ?? p.repoMeta.openPrs ?? 0) > 0 && (
                <>
                  <span className="text-zinc-700">·</span>
                  <span className="inline-flex items-center gap-1 text-zinc-300">
                    <GitPullRequest className="w-3.5 h-3.5 text-lime-400" />
                    {liveRepo?.openIssues ?? p.repoMeta.openPrs} active PRs
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-3.5">
              {p.icon && (
                <Image
                  src={p.icon}
                  alt={`${p.title} icon`}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-xl border border-white/15 shrink-0"
                />
              )}
              <div>
                <h3
                  className="text-2xl sm:text-3xl font-black tracking-tight group-hover:text-lime-400 transition cursor-pointer"
                  style={{ fontFamily: "var(--font-display)" }}
                  onClick={() => handleViewProject(p)}
                >
                  {p.title}
                </h3>
                <p className="text-sm text-zinc-300 font-medium">{p.subtitle}</p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-zinc-400 mt-4 leading-relaxed">
              {p.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5">
              {p.metrics.map((m) => (
                <div
                  key={m.label}
                  className="bg-zinc-950/70 border border-white/10 rounded-xl px-3 py-2.5"
                >
                  <p className="font-black text-lime-400 text-base leading-tight">{m.value}</p>
                  <p className="text-[11px] text-zinc-500 mt-0.5">{m.label}</p>
                </div>
              ))}
            </div>

            <ul className="mt-5 space-y-2 text-xs sm:text-sm text-zinc-300">
              {p.highlights.slice(0, 3).map((h) => (
                <li key={h.title} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                  <span className="line-clamp-2">
                    <strong className="text-white font-semibold">{h.title}:</strong>{" "}
                    <span className="text-zinc-400">{h.detail}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <div className="h-1.5 rounded-full overflow-hidden flex bg-white/10">
                {p.languages.map((l) => (
                  <div
                    key={l.name}
                    style={{ width: `${Math.max(l.percent, 1)}%`, backgroundColor: l.color }}
                    title={`${l.name}: ${l.percent}%`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[11px] font-mono text-zinc-400">
                {p.languages.map((l) => (
                  <span key={l.name} className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
                    {l.name} {l.percent}%
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mt-4">
              {p.tech.slice(0, 8).map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-mono bg-white/5 border border-white/10 rounded-full px-2.5 py-1 text-zinc-300"
                >
                  {t}
                </span>
              ))}
              {p.tech.length > 8 && (
                <span className="text-[11px] font-mono bg-white/5 border border-white/10 rounded-full px-2.5 py-1 text-zinc-500">
                  +{p.tech.length - 8} more
                </span>
              )}
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleViewProject(p)}
                className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                Quick Architecture <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href={`/projects/${p.slug}`}
                className="bg-white/5 hover:bg-white/10 border border-white/15 font-semibold text-sm px-4 py-2.5 rounded-full inline-flex items-center gap-1.5 transition"
              >
                Full Case Study <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/15 font-semibold text-sm px-4 py-2.5 rounded-full inline-flex items-center gap-1.5 transition"
              >
                <GithubIcon className="w-4 h-4" /> GitHub
              </a>
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-lime-400/10 hover:bg-lime-400/20 border border-lime-400/30 text-lime-300 font-semibold text-sm px-4 py-2.5 rounded-full inline-flex items-center gap-1.5 transition"
                  title={p.liveNote || p.liveLabel || "Live URL"}
                >
                  <ExternalLink className="w-3.5 h-3.5" /> {p.liveLabel || "Live"}
                </a>
              )}
              <div className="sm:ml-auto flex items-center gap-3 text-xs text-zinc-400">
                <button
                  type="button"
                  onClick={() => handleLike(p.id)}
                  className={`inline-flex items-center gap-1 font-semibold transition cursor-pointer ${
                    isLiked ? "text-red-400" : "hover:text-red-400"
                  }`}
                  aria-label={`Appreciate ${p.title}`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? "fill-red-400" : ""}`} /> {stats.likes}
                </button>
                <span className="inline-flex items-center gap-1">
                  <Eye className="w-4 h-4" /> {stats.views}
                </span>
              </div>
            </div>
          </div>
        </article>
      );
    }

    return (
      <article
        key={p.id}
        className="group bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden hover:border-lime-400/40 transition-all hover:-translate-y-1 duration-300 flex flex-col"
      >
        <div
          className="relative aspect-[16/9] overflow-hidden cursor-pointer bg-zinc-950"
          onClick={() => handleViewProject(p)}
        >
          <Image
            src={p.image}
            alt={`${p.title} — ${p.subtitle}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-950/15 to-transparent" />
          <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
            <span className="bg-zinc-950/85 backdrop-blur text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/15">
              {p.category}
            </span>
            <span className="bg-lime-400/15 backdrop-blur text-lime-300 text-[11px] font-mono px-2.5 py-1 rounded-full border border-lime-400/30">
              {p.status}
            </span>
          </div>
          <span className="absolute top-3.5 right-3.5 bg-zinc-950/85 backdrop-blur text-[11px] font-mono px-2.5 py-1 rounded-full border border-white/10 text-zinc-300">
            {p.year}
          </span>
          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
            <span className="text-[11px] font-mono text-zinc-300 bg-zinc-950/80 backdrop-blur px-2.5 py-0.5 rounded-full border border-white/10 truncate">
              {p.fullName}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6 flex flex-col flex-1">
          <h3
            className="text-xl font-bold tracking-tight group-hover:text-lime-400 transition cursor-pointer"
            style={{ fontFamily: "var(--font-display)" }}
            onClick={() => handleViewProject(p)}
          >
            {p.title}
          </h3>
          <p className="text-xs text-lime-400/85 font-medium mt-0.5">{p.subtitle}</p>
          <p className="text-sm text-zinc-400 mt-3 leading-relaxed">{p.description}</p>

          <div className="grid grid-cols-2 gap-2 mt-4">
            {p.metrics.map((m) => (
              <div
                key={m.label}
                className="bg-zinc-950/70 border border-white/10 rounded-xl px-3 py-2 flex items-baseline justify-between gap-2"
              >
                <span className="text-[11px] text-zinc-500 truncate">{m.label}</span>
                <span className="text-xs font-mono font-bold text-zinc-100 shrink-0">
                  {m.value}
                </span>
              </div>
            ))}
          </div>

          <ul className="mt-4 space-y-1.5 text-xs text-zinc-400 flex-1">
            {p.highlights.slice(0, 2).map((h) => (
              <li key={h.title} className="flex items-start gap-1.5">
                <Check className="w-3.5 h-3.5 text-lime-400 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-zinc-200 font-medium">{h.title}</strong>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4">
            <div className="h-1.5 rounded-full overflow-hidden flex bg-white/10">
              {p.languages.map((l) => (
                <div
                  key={l.name}
                  style={{ width: `${Math.max(l.percent, 1)}%`, backgroundColor: l.color }}
                  title={`${l.name}: ${l.percent}%`}
                />
              ))}
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 mt-1.5">
              <span>
                {p.languages
                  .slice(0, 2)
                  .map((l) => `${l.name} ${l.percent}%`)
                  .join(" · ")}
              </span>
              <span>{p.repoMeta.commits} commits</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mt-3.5">
            {p.tech.slice(0, 5).map((t) => (
              <span
                key={t}
                className="text-[11px] font-mono bg-white/5 border border-white/10 rounded-full px-2.5 py-0.5 text-zinc-300"
              >
                {t}
              </span>
            ))}
            {p.tech.length > 5 && (
              <span className="text-[11px] font-mono bg-white/5 border border-white/10 rounded-full px-2 py-0.5 text-zinc-500">
                +{p.tech.length - 5}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mt-5 pt-4 border-t border-white/10 text-xs">
            <button
              type="button"
              onClick={() => handleViewProject(p)}
              className="bg-lime-400/10 hover:bg-lime-400 text-lime-400 hover:text-zinc-950 border border-lime-400/30 font-bold px-3 py-1.5 rounded-full transition cursor-pointer"
            >
              Overview
            </button>
            <Link
              href={`/projects/${p.slug}`}
              className="text-zinc-300 hover:text-white font-semibold px-2 py-1.5 inline-flex items-center gap-0.5 transition"
            >
              Case Study <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <div className="ml-auto flex items-center gap-2.5 text-zinc-500">
              <button
                type="button"
                onClick={() => handleLike(p.id)}
                className={`inline-flex items-center gap-1 font-semibold transition cursor-pointer ${
                  isLiked ? "text-red-400" : "hover:text-red-400"
                }`}
                aria-label={`Appreciate ${p.title}`}
              >
                <Heart className={`w-3.5 h-3.5 ${isLiked ? "fill-red-400" : ""}`} /> {stats.likes}
              </button>
              <span className="inline-flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" /> {stats.views}
              </span>
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition"
                aria-label={`${p.title} on GitHub`}
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </article>
    );
  };

  const portfolioRepo = OTHER_REPOS.find((r) => r.status === "Portfolio");
  const archiveRepos = OTHER_REPOS.filter((r) => r.status !== "Portfolio");

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <h2
            className="text-4xl lg:text-5xl font-black tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Production &amp; systems work
            <br />
            <span className="text-zinc-500">on @{PROFILE.handle}</span>
          </h2>
        </div>
        <div className="space-y-3 lg:max-w-md lg:text-right">
          <p className="text-zinc-400 text-sm sm:text-base">
            Every metric, module breakdown, and architecture layer is verified directly from the
            source repositories. Click any project for a tabbed overview or full case study.
          </p>
          <div className="inline-flex items-center gap-2 bg-zinc-950 border border-white/10 rounded-full pl-3.5 pr-1.5 py-1 text-xs font-mono text-zinc-400">
            <span className="w-2 h-2 rounded-full bg-lime-400" />
            <span>
              {ghSource === "live" ? "Live GitHub sync" : "Verified snapshot"} ·{" "}
              {ghProfile.publicRepos} public repos
            </span>
            <button
              type="button"
              onClick={syncGitHub}
              disabled={ghSyncing}
              className="ml-1 inline-flex items-center gap-1 bg-white/5 hover:bg-white/10 text-zinc-200 rounded-full px-2.5 py-1 transition cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${ghSyncing ? "animate-spin" : ""}`} /> Sync
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex flex-wrap gap-2 flex-1">
          {CATEGORIES.map((c) => {
            const count =
              c === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setProjectFilter(c)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                  projectFilter === c
                    ? "bg-lime-400 text-zinc-950"
                    : "bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10"
                }`}
              >
                {c} <span className="opacity-65 text-xs ml-0.5">({count})</span>
              </button>
            );
          })}
        </div>
        <div className="relative md:w-80">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            value={projectSearch}
            onChange={(e) => setProjectSearch(e.target.value)}
            placeholder="Filter NestJS, Rust, POS, M-Pesa, Kafka..."
            aria-label="Filter projects"
            className="w-full bg-zinc-950 border border-white/10 rounded-full pl-11 pr-9 py-2.5 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-lime-400/50 focus:ring-2 focus:ring-lime-400/20"
          />
          {projectSearch && (
            <button
              type="button"
              onClick={() => setProjectSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Core projects */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 bg-zinc-950/60 border border-dashed border-white/10 rounded-3xl">
          <Filter className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
          <p className="font-semibold text-zinc-300">No projects match your filter</p>
          <p className="text-sm text-zinc-500 mt-1">
            Try searching for TypeScript, Rust, PostgreSQL, Laravel, Kafka, or M-Pesa.
          </p>
          <button
            type="button"
            onClick={() => {
              setProjectFilter("All");
              setProjectSearch("");
            }}
            className="mt-4 text-lime-400 text-sm font-semibold hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {flagshipProjects.map((fp, idx) => renderProjectCard(fp, true, idx % 2 === 1))}
          {gridProjects.length === 1 && flagshipProjects.length === 0 ? (
            renderProjectCard(gridProjects[0], true, false)
          ) : gridProjects.length > 0 ? (
            <div
              className={`grid gap-6 ${
                gridProjects.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {gridProjects.map((p) => renderProjectCard(p, false))}
            </div>
          ) : null}
        </div>
      )}

      {/* Newly discovered active repos + tucked-away Archive drawer */}
      <div className="mt-12 pt-8 border-t border-white/10">
        {newlyDiscoveredRepos.length > 0 && (
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {newlyDiscoveredRepos.map((r) => (
              <a
                key={r.fullName}
                href={r.htmlUrl}
                target="_blank"
                rel="noreferrer"
                className="group bg-zinc-950 border border-lime-400/25 hover:border-lime-400/50 rounded-2xl p-5 transition flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-lime-400/10 border border-lime-400/25 text-lime-400">
                    New on GitHub
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    {formatMonthYear(r.pushedAt)}
                  </span>
                </div>
                <p className="font-mono font-bold text-sm text-white group-hover:text-lime-400 transition flex items-center gap-1.5">
                  <FolderGit2 className="w-4 h-4 text-lime-400 shrink-0" />
                  <span className="truncate">{r.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-auto shrink-0" />
                </p>
                <p className="text-xs text-zinc-400 mt-2 leading-relaxed flex-1">
                  {r.description || "Recently published repository synced from GitHub."}
                </p>
              </a>
            ))}
          </div>
        )}

        <div className="bg-zinc-950/70 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-lime-400/10 border border-lime-400/25 flex items-center justify-center shrink-0">
              <GithubIcon className="w-5 h-5 text-lime-400" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-zinc-100 truncate">
                {portfolioRepo?.fullName || "Talean414/portfolio"} — Open Source Portfolio
              </p>
              <p className="text-xs text-zinc-400 truncate">
                {portfolioRepo?.summary ||
                  "Next.js 16 App Router, TypeScript, Drizzle ORM, and live GitHub sync."}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={portfolioRepo?.url || "https://github.com/Talean414/portfolio"}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3.5 py-2 inline-flex items-center gap-1.5 transition"
            >
              Portfolio Repo <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setShowArchiveRepos((v) => !v)}
              className="text-xs font-mono text-zinc-400 hover:text-white bg-white/[0.03] border border-white/10 rounded-full px-3.5 py-2 inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              <Archive className="w-3.5 h-3.5 text-zinc-500" />
              Archive &amp; Sandbox ({archiveRepos.length})
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${showArchiveRepos ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        </div>

        {showArchiveRepos && (
          <div className="grid md:grid-cols-3 gap-4 mt-4 animate-fade-up">
            {archiveRepos.map((r) => (
              <a
                key={r.name}
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="group bg-zinc-950 border border-white/10 hover:border-lime-400/35 rounded-2xl p-4 transition flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-400">
                    {r.status}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">{r.date}</span>
                </div>
                <p className="font-mono font-bold text-xs sm:text-sm text-zinc-200 group-hover:text-lime-400 transition flex items-center gap-1.5">
                  <FolderGit2 className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                  <span className="truncate">{r.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-auto shrink-0 opacity-60" />
                </p>
                <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed flex-1">{r.summary}</p>
              </a>
            ))}
          </div>
        )}
      </div>

      {selectedProject && (
        <ProjectOverviewModal
          key={selectedProject.id}
          project={selectedProject}
          liveRepo={repoMap[selectedProject.repoName.toLowerCase()]}
          likes={projectStats[selectedProject.id]?.likes || 0}
          isLiked={liked.has(selectedProject.id)}
          onLike={handleLike}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  );
}
