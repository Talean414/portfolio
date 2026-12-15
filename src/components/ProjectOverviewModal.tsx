"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FolderGit2,
  GitCommitHorizontal,
  Heart,
  Info,
  Layers,
  Sparkles,
  Target,
  Wrench,
  X,
} from "lucide-react";
import type { GitHubRepoSummary, PortfolioProject } from "@/data/portfolio";
import { GithubIcon } from "@/components/BrandIcons";

interface Props {
  project: PortfolioProject;
  liveRepo?: GitHubRepoSummary;
  likes: number;
  isLiked: boolean;
  onLike: (projectId: string) => void;
  onClose: () => void;
}

type ModalTab = "overview" | "architecture" | "modules";

export function ProjectOverviewModal({
  project,
  liveRepo,
  likes,
  isLiked,
  onLike,
  onClose,
}: Props) {
  const [tab, setTab] = useState<ModalTab>("overview");

  const pushedLabel = new Date(
    liveRepo?.pushedAt || project.repoMeta.pushedAt
  ).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div
      className="fixed inset-0 z-[90] bg-zinc-950/85 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="bg-zinc-900 border border-white/15 w-full max-w-4xl max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1">
          <div className="relative h-56 sm:h-72">
            <Image
              src={project.image}
              alt={`${project.title} — ${project.subtitle}`}
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/45 to-zinc-950/20" />
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-zinc-950/80 backdrop-blur border border-white/15 flex items-center justify-center hover:bg-zinc-800 transition cursor-pointer"
              aria-label="Close overview"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="absolute bottom-5 left-6 right-6">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="bg-lime-400 text-zinc-950 text-xs font-bold px-3 py-1 rounded-full">
                  {project.category}
                </span>
                <span className="bg-zinc-950/80 backdrop-blur text-xs font-mono px-3 py-1 rounded-full border border-white/15 text-zinc-200">
                  {project.status}
                </span>
                <span className="bg-zinc-950/80 backdrop-blur text-xs font-mono px-3 py-1 rounded-full border border-white/10 text-zinc-300">
                  {project.period}
                </span>
                {project.license && (
                  <span className="bg-zinc-950/80 backdrop-blur text-xs font-mono px-3 py-1 rounded-full border border-white/10 text-zinc-300">
                    {project.license}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3.5">
                {project.icon && (
                  <Image
                    src={project.icon}
                    alt=""
                    width={44}
                    height={44}
                    className="w-11 h-11 rounded-xl border border-white/15 shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <h3
                    id="project-modal-title"
                    className="text-2xl sm:text-3xl font-black tracking-tight leading-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 font-mono truncate">
                    {project.fullName} · {project.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {/* Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="bg-zinc-950/70 border border-white/10 rounded-2xl p-3.5 text-center"
                >
                  <p className="font-black text-lime-400 text-lg sm:text-xl leading-tight">
                    {m.value}
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-1">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Repo meta row + Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-6 border-b border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "overview", label: "Overview", icon: Sparkles },
                    { id: "architecture", label: "Architecture", icon: Layers },
                    { id: "modules", label: "Modules & APIs", icon: Cpu },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                      tab === t.id
                        ? "bg-lime-400 text-zinc-950"
                        : "bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10"
                    }`}
                  >
                    <t.icon className="w-3.5 h-3.5" /> {t.label}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
                <span className="inline-flex items-center gap-1">
                  <GitCommitHorizontal className="w-3.5 h-3.5 text-lime-400" />
                  {project.repoMeta.commits} commits
                </span>
                <span className="text-zinc-700">·</span>
                <span>Pushed {pushedLabel}</span>
              </div>
            </div>

            {tab === "overview" && (
              <div className="space-y-6">
                <p className="text-zinc-200 leading-relaxed text-sm sm:text-base">
                  {project.overview}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-zinc-950/60 border border-white/10 rounded-2xl p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5 mb-2">
                      <Target className="w-3.5 h-3.5 text-amber-400" /> Problem
                    </h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">{project.problem}</p>
                  </div>
                  <div className="bg-zinc-950/60 border border-white/10 rounded-2xl p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-300 flex items-center gap-1.5 mb-2">
                      <Wrench className="w-3.5 h-3.5 text-lime-400" /> Approach
                    </h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">{project.approach}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider text-zinc-300 flex items-center gap-2 mb-3">
                    <CheckCircle2 className="w-4 h-4 text-lime-400" /> Key Capabilities
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {project.highlights.map((h) => (
                      <div
                        key={h.title}
                        className="bg-white/[0.03] border border-white/10 rounded-2xl p-4"
                      >
                        <p className="font-semibold text-sm text-white mb-1">{h.title}</p>
                        <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                          {h.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Language bar */}
                <div className="bg-zinc-950/60 border border-white/10 rounded-2xl p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2.5">
                    Language Breakdown
                  </p>
                  <div className="h-2 rounded-full overflow-hidden flex bg-white/10 mb-3">
                    {project.languages.map((l) => (
                      <div
                        key={l.name}
                        style={{ width: `${Math.max(l.percent, 1)}%`, backgroundColor: l.color }}
                        title={`${l.name}: ${l.percent}%`}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-zinc-300">
                    {project.languages.map((l) => (
                      <span key={l.name} className="inline-flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: l.color }}
                        />
                        {l.name} <span className="font-mono text-zinc-500">{l.percent}%</span>
                      </span>
                    ))}
                  </div>
                </div>

                {project.repoMeta.note && (
                  <p className="text-xs text-zinc-400 bg-white/[0.02] border border-white/10 rounded-xl p-3.5 flex items-start gap-2 leading-relaxed">
                    <FolderGit2 className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                    <span>{project.repoMeta.note}</span>
                  </p>
                )}
              </div>
            )}

            {tab === "architecture" && (
              <div className="space-y-6">
                <div className="space-y-3">
                  {project.architecture.map((a, i) => (
                    <div
                      key={a.layer}
                      className="bg-zinc-950/70 border border-white/10 rounded-2xl p-4 sm:p-5 flex gap-4"
                    >
                      <span className="w-8 h-8 rounded-lg bg-lime-400/10 border border-lime-400/25 text-lime-400 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                        0{i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-bold text-sm sm:text-base">{a.layer}</h4>
                          <span className="text-[11px] font-mono text-lime-400 bg-lime-400/10 border border-lime-400/20 rounded-full px-2.5 py-0.5">
                            {a.tech}
                          </span>
                        </div>
                        <p className="text-sm text-zinc-400 mt-1.5 leading-relaxed">{a.summary}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider text-zinc-300 mb-3">
                    Full Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === "modules" && (
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider text-zinc-300 mb-3">
                  {project.modulesLabel}
                </h4>
                <div className="bg-zinc-950/70 border border-white/10 rounded-2xl divide-y divide-white/5 overflow-hidden">
                  {project.modules.map((m) => (
                    <div
                      key={m.name}
                      className="p-4 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4"
                    >
                      <div className="flex items-center gap-2 sm:w-64 shrink-0">
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 border border-white/10 text-lime-400 shrink-0">
                          {m.kind}
                        </span>
                        <code className="text-xs font-mono text-white break-all">{m.name}</code>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{m.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-5 text-[11px] text-zinc-500">{project.imageCaption}</p>
          </div>
        </div>

        {/* Sticky footer actions */}
        <div className="border-t border-white/10 bg-zinc-950/90 backdrop-blur px-6 py-4 flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-2 transition"
            >
              <GithubIcon className="w-4 h-4" /> View on GitHub
            </a>
            <Link
              href={`/projects/${project.slug}`}
              onClick={onClose}
              className="bg-white/5 hover:bg-white/10 border border-white/15 font-semibold text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 transition"
            >
              Full Overview Page <ArrowUpRight className="w-4 h-4" />
            </Link>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/15 font-semibold text-sm px-4 py-2.5 rounded-full inline-flex items-center gap-1.5 transition text-zinc-200"
              >
                <ExternalLink className="w-4 h-4" /> {project.liveLabel || "Live Demo"}
              </a>
            )}
            <button
              type="button"
              onClick={() => onLike(project.id)}
              className={`sm:ml-auto font-semibold text-sm px-4 py-2.5 rounded-full inline-flex items-center gap-2 transition border cursor-pointer ${
                isLiked
                  ? "bg-red-400/10 border-red-400/40 text-red-400"
                  : "bg-white/5 border-white/15 hover:bg-white/10 text-zinc-200"
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-red-400" : ""}`} /> {likes}
            </button>
          </div>
          {project.liveNote && (
            <p className="text-[11px] text-zinc-500 flex items-center gap-1.5">
              <Info className="w-3 h-3 text-amber-400 shrink-0" />
              <span>{project.liveNote}</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
