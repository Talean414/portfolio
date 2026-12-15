import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FolderGit2,
  Info,
  Layers,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import { PROFILE, PROJECTS, getProjectBySlug } from "@/data/portfolio";
import { GithubIcon } from "@/components/BrandIcons";
import { ProjectDetailActions } from "@/components/ProjectDetailClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: `Project Not Found — ${PROFILE.name}` };
  }
  return {
    title: `${project.title} — Project Overview | ${PROFILE.name} (@${PROFILE.handle})`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-zinc-950/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-lime-400 transition shrink-0"
            >
              <ArrowLeft className="w-4 h-4" /> All Projects
            </Link>
            <span className="text-zinc-700 hidden sm:inline">/</span>
            <span className="text-sm font-mono text-zinc-400 truncate hidden sm:inline">
              {project.fullName}
            </span>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold text-sm px-4 py-2 rounded-full transition"
            >
              <GithubIcon className="w-4 h-4" /> View on GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 lg:px-8 py-12 lg:py-16">
        {/* Hero heading */}
        <div className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span className="bg-lime-400 text-zinc-950 text-xs font-bold px-3 py-1 rounded-full">
              {project.category}
            </span>
            <span className="bg-white/5 border border-white/10 text-xs font-mono text-zinc-300 px-3 py-1 rounded-full">
              {project.status}
            </span>
            <span className="bg-white/5 border border-white/10 text-xs font-mono text-zinc-400 px-3 py-1 rounded-full">
              {project.period}
            </span>
            {project.license && (
              <span className="bg-white/5 border border-white/10 text-xs font-mono text-zinc-400 px-3 py-1 rounded-full">
                {project.license} License
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            {project.icon && (
              <Image
                src={project.icon}
                alt={`${project.title} icon`}
                width={64}
                height={64}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border border-white/10 shrink-0"
              />
            )}
            <div>
              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.02]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {project.title}
              </h1>
              <p className="text-lg sm:text-xl text-lime-400/90 font-medium mt-1.5">
                {project.subtitle}
              </p>
            </div>
          </div>

          <p className="mt-6 text-lg text-zinc-300 leading-relaxed">{project.description}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold px-6 py-3 rounded-full transition"
            >
              <GithubIcon className="w-4 h-4" /> Source Code <ArrowUpRight className="w-4 h-4" />
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 font-semibold px-6 py-3 rounded-full transition"
              >
                <ExternalLink className="w-4 h-4" /> {project.liveLabel || "Live Demo"}
              </a>
            )}
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 font-semibold px-6 py-3 rounded-full transition text-zinc-200"
            >
              Ask About This Project
            </Link>
          </div>
          {project.liveNote && (
            <p className="mt-3 text-xs text-zinc-500 flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>{project.liveNote}</span>
            </p>
          )}
        </div>

        {/* Cover visual */}
        <figure className="mt-10">
          <div className="relative aspect-[16/9] max-h-[540px] w-full rounded-3xl overflow-hidden border border-white/10 bg-zinc-900 shadow-2xl">
            <Image
              src={project.image}
              alt={`${project.title} — ${project.subtitle}`}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 via-transparent to-transparent pointer-events-none" />
          </div>
          <figcaption className="mt-2.5 text-xs text-zinc-500 text-right">
            {project.imageCaption}
          </figcaption>
        </figure>

        {/* Metrics strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="bg-zinc-900/80 border border-white/10 rounded-2xl p-5"
            >
              <p className="text-2xl sm:text-3xl font-black text-lime-400 tracking-tight">
                {m.value}
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Main 12-col content */}
        <div className="grid lg:grid-cols-12 gap-10 mt-12">
          <div className="lg:col-span-8 space-y-12">
            {/* Overview */}
            <section>
              <h2
                className="text-2xl sm:text-3xl font-black tracking-tight mb-4 flex items-center gap-2.5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <Sparkles className="w-6 h-6 text-lime-400" /> Project Overview
              </h2>
              <p className="text-zinc-300 leading-relaxed text-base sm:text-lg">
                {project.overview}
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                <div className="bg-zinc-900/70 border border-white/10 rounded-2xl p-5">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-zinc-200 flex items-center gap-2 mb-2.5">
                    <Target className="w-4 h-4 text-amber-400" /> The Problem
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{project.problem}</p>
                </div>
                <div className="bg-zinc-900/70 border border-white/10 rounded-2xl p-5">
                  <h3 className="font-bold text-sm uppercase tracking-wider text-zinc-200 flex items-center gap-2 mb-2.5">
                    <Wrench className="w-4 h-4 text-lime-400" /> Engineering Approach
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{project.approach}</p>
                </div>
              </div>
            </section>

            {/* Highlights */}
            <section>
              <h2
                className="text-2xl sm:text-3xl font-black tracking-tight mb-5 flex items-center gap-2.5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <CheckCircle2 className="w-6 h-6 text-lime-400" /> Key Capabilities
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {project.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="bg-zinc-900 border border-white/10 rounded-2xl p-5 hover:border-lime-400/30 transition"
                  >
                    <h3 className="font-bold text-white mb-2">{h.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{h.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Architecture */}
            <section>
              <h2
                className="text-2xl sm:text-3xl font-black tracking-tight mb-5 flex items-center gap-2.5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <Layers className="w-6 h-6 text-lime-400" /> Architecture Breakdown
              </h2>
              <div className="space-y-3">
                {project.architecture.map((a, i) => (
                  <div
                    key={a.layer}
                    className="bg-zinc-900 border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-start gap-4"
                  >
                    <div className="w-9 h-9 rounded-xl bg-lime-400/10 border border-lime-400/25 text-lime-400 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                      0{i + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-bold text-base">{a.layer}</h3>
                        <span className="text-xs font-mono text-lime-400/90 bg-lime-400/10 border border-lime-400/20 rounded-full px-3 py-0.5">
                          {a.tech}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{a.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Modules / APIs */}
            <section>
              <h2
                className="text-2xl sm:text-3xl font-black tracking-tight mb-5 flex items-center gap-2.5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <Cpu className="w-6 h-6 text-lime-400" /> {project.modulesLabel}
              </h2>
              <div className="bg-zinc-900 border border-white/10 rounded-3xl divide-y divide-white/5 overflow-hidden">
                {project.modules.map((m) => (
                  <div
                    key={m.name}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 hover:bg-white/[0.02] transition"
                  >
                    <div className="flex items-center gap-2.5 sm:w-64 shrink-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 text-lime-400 shrink-0">
                        {m.kind}
                      </span>
                      <code className="text-xs sm:text-sm font-mono text-white break-all">
                        {m.name}
                      </code>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{m.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <ProjectDetailActions
              projectId={project.id}
              repoName={project.repoName}
              defaultBranch={project.repoMeta.defaultBranch}
              commits={project.repoMeta.commits}
              license={project.license}
              fallbackPushedAt={project.repoMeta.pushedAt}
              fallbackCreatedAt={project.repoMeta.createdAt}
              fallbackOpenPrs={project.repoMeta.openPrs}
            />

            {/* Languages */}
            <div className="bg-zinc-900 border border-white/10 rounded-3xl p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-300 mb-4">
                Language Composition
              </h2>
              <div className="h-2.5 rounded-full overflow-hidden flex bg-white/10 mb-4">
                {project.languages.map((l) => (
                  <div
                    key={l.name}
                    style={{ width: `${Math.max(l.percent, 1)}%`, backgroundColor: l.color }}
                    title={`${l.name}: ${l.percent}%`}
                  />
                ))}
              </div>
              <ul className="space-y-2 text-sm">
                {project.languages.map((l) => (
                  <li key={l.name} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-zinc-300">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: l.color }}
                      />
                      {l.name}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">{l.percent}%</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="bg-zinc-900 border border-white/10 rounded-3xl p-6">
              <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-300 mb-4">
                Tech Stack
              </h2>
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

            {/* Repo note */}
            {project.repoMeta.note && (
              <div className="bg-zinc-900/70 border border-white/10 rounded-3xl p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-2">
                  <FolderGit2 className="w-4 h-4 text-lime-400" /> Repository Notes
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed">{project.repoMeta.note}</p>
              </div>
            )}
          </aside>
        </div>

        {/* Prev / Next navigation */}
        <div className="mt-16 pt-10 border-t border-white/10 grid sm:grid-cols-2 gap-4">
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group bg-zinc-900 border border-white/10 hover:border-lime-400/40 rounded-2xl p-5 transition flex items-center gap-4"
          >
            <ArrowLeft className="w-5 h-5 text-zinc-500 group-hover:text-lime-400 group-hover:-translate-x-1 transition shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-mono text-zinc-500">Previous project</p>
              <p className="font-bold text-white group-hover:text-lime-400 transition truncate">
                {prevProject.title}
              </p>
            </div>
          </Link>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group bg-zinc-900 border border-white/10 hover:border-lime-400/40 rounded-2xl p-5 transition flex items-center justify-end gap-4 text-right"
          >
            <div className="min-w-0">
              <p className="text-xs font-mono text-zinc-500">Next project</p>
              <p className="font-bold text-white group-hover:text-lime-400 transition truncate">
                {nextProject.title}
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-zinc-500 group-hover:text-lime-400 group-hover:translate-x-1 transition shrink-0" />
          </Link>
        </div>
      </main>
    </div>
  );
}
