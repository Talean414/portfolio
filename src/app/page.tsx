import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Calendar,
  Check,
  Clock,
  Code2,
  Cpu,
  CreditCard,
  FileText,
  FolderGit2,
  GitCommitHorizontal,
  Globe,
  Layers,
  MapPin,
  Scale,
  Server,
  Shield,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import {
  BUILD_TIMELINE,
  CAPABILITIES,
  ENGINEERING_NOTES,
  OVERALL_LANGUAGES,
  PROFILE,
  PROJECTS,
  TECH_MARQUEE,
} from "@/data/portfolio";
import {
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
  WhatsAppIcon,
} from "@/components/BrandIcons";
import { Navbar } from "@/components/Navbar";
import { HeroTypewriter } from "@/components/HeroTypewriter";
import { CopyChip } from "@/components/CopyChip";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { SkillsExplorer } from "@/components/SkillsExplorer";
import { EndorsementsSection } from "@/components/EndorsementsSection";
import { ContactSection } from "@/components/ContactSection";

const CAPABILITY_ICONS: Record<string, typeof Code2> = {
  fullstack: Code2,
  backend: Server,
  desktop: Cpu,
  integrations: CreditCard,
};

const FOOTER_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Timeline", href: "#timeline" },
  { label: "Notes", href: "#notes" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "#contact" },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-lime-400 selection:text-zinc-950">
      <Navbar />

      {/* HERO */}
      <section id="top" className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 grid-bg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-lime-400/10 via-transparent to-transparent pointer-events-none" />
        <div className="absolute -top-40 right-0 w-[600px] h-[600px] bg-lime-400/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 -left-40 w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs sm:text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse-dot" />
              <span className="text-zinc-200 font-medium">{PROFILE.availability}</span>
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-400 font-mono text-xs">{PROFILE.location}</span>
            </div>

            <h1
              className="text-[clamp(2.5rem,5.8vw,4.75rem)] font-black leading-[0.96] tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Shipping <span className="text-lime-400">full-stack</span>
              <br />
              platforms &amp; native
              <br />
              <span className="text-stroke">Rust systems.</span>
            </h1>

            <p className="mt-6 text-lg lg:text-xl text-zinc-400 max-w-2xl leading-relaxed">
              Hi, I&apos;m <span className="text-white font-semibold">{PROFILE.name}</span>{" "}
              <span className="text-zinc-500 font-mono text-sm">(@{PROFILE.handle})</span> —{" "}
              <HeroTypewriter />
              <br />
              Building production software with TypeScript, NestJS, Rust, Tauri 2, React/Next.js,
              Expo React Native, Laravel, and PostgreSQL — from live multi-branch retail ERP/POS to
              security-scoped developer tooling.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold px-7 py-3.5 rounded-full inline-flex items-center gap-2 transition shadow-lg shadow-lime-400/20"
              >
                Explore Case Studies <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/resume"
                className="bg-white/5 hover:bg-white/10 border border-white/15 font-semibold px-6 py-3.5 rounded-full inline-flex items-center gap-2 transition"
              >
                <FileText className="w-4 h-4 text-lime-400" /> Resume / CV
              </Link>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-semibold px-5 py-3.5 rounded-full inline-flex items-center gap-2 transition"
              >
                <WhatsAppIcon className="w-4 h-4" /> WhatsApp
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <CopyChip value={PROFILE.email} label={PROFILE.email} copiedLabel="Email copied!" />
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-lime-400/50 hover:text-lime-400 transition"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-lime-400/50 hover:text-sky-400 transition"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.twitterUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-lime-400/50 hover:text-white transition"
                aria-label="X / Twitter"
              >
                <TwitterIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Hero right: terminal + real profile + flagship quick jumps */}
          <div className="lg:col-span-5 space-y-3">
            <div className="relative bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/10 bg-zinc-900/90">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-xs font-mono text-zinc-400 flex items-center gap-1.5 truncate">
                  <Terminal className="w-3.5 h-3.5 shrink-0" /> talean414@dev: ~/systems
                </span>
                <span className="ml-auto text-[10px] font-mono bg-lime-400/15 text-lime-400 border border-lime-400/30 rounded-full px-2 py-0.5 shrink-0">
                  ● verified
                </span>
              </div>
              <div className="p-5 font-mono text-[12.5px] sm:text-[13px] leading-relaxed overflow-x-auto">
                <p>
                  <span className="text-violet-400">const</span>{" "}
                  <span className="text-lime-400">engineer</span>{" "}
                  <span className="text-zinc-500">=</span>{" "}
                  <span className="text-zinc-300">{"{"}</span>
                </p>
                <p className="pl-4">
                  <span className="text-sky-400">name</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-amber-300">&quot;{PROFILE.name}&quot;</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-sky-400">email</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-amber-300">&quot;{PROFILE.email}&quot;</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-sky-400">stack</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-zinc-300">[</span>
                  <span className="text-amber-300">&quot;TypeScript&quot;</span>
                  <span className="text-zinc-500">,</span>{" "}
                  <span className="text-amber-300">&quot;Rust&quot;</span>
                  <span className="text-zinc-500">,</span>{" "}
                  <span className="text-amber-300">&quot;NestJS&quot;</span>
                  <span className="text-zinc-500">,</span>{" "}
                  <span className="text-amber-300">&quot;PostgreSQL&quot;</span>
                  <span className="text-zinc-300">]</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-sky-400">flagships</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-zinc-300">[</span>
                </p>
                <p className="pl-8 text-amber-300">
                  &quot;oasis-platform (7 NestJS svcs + POS)&quot;
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-8 text-amber-300">
                  &quot;devlab (Tauri 2 + 24 Rust modules)&quot;
                </p>
                <p className="pl-4">
                  <span className="text-zinc-300">]</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-sky-400">openToWork</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-orange-300">true</span>
                </p>
                <p>
                  <span className="text-zinc-300">{"}"}</span>
                  <span className="text-zinc-500">;</span>
                </p>
              </div>
              <div className="px-5 py-4 border-t border-white/10 bg-zinc-950/50 flex items-center gap-3.5">
                <Image
                  src={PROFILE.avatarUrl}
                  alt={`${PROFILE.name} monogram`}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-2xl object-cover border border-lime-400/40 bg-zinc-900 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-bold truncate">{PROFILE.name}</p>
                  <p className="text-xs text-zinc-400 truncate">{PROFILE.role}</p>
                  <p className="text-xs text-lime-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 shrink-0" /> {PROFILE.location}
                  </p>
                </div>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ml-auto text-right group shrink-0"
                >
                  <p className="text-2xl font-black text-lime-400 leading-none group-hover:underline">
                    {PROFILE.stats.sourceLocK}k+
                  </p>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-wider mt-1">
                    Verified LOC
                  </p>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/projects/oasis-platform"
                className="bg-zinc-900/90 border border-white/10 hover:border-lime-400/40 rounded-2xl px-4 py-3 flex items-center gap-3 transition"
              >
                <div className="w-9 h-9 rounded-xl bg-lime-400/15 flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4 text-lime-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold leading-tight truncate">
                    OASIS Platform
                  </p>
                  <p className="text-[11px] text-zinc-500 truncate mt-0.5">
                    7 services · 59 models
                  </p>
                </div>
              </Link>
              <Link
                href="/projects/devlab"
                className="bg-zinc-900/90 border border-white/10 hover:border-lime-400/40 rounded-2xl px-4 py-3 flex items-center gap-3 transition"
              >
                <Image
                  src="/images/devlab-icon.svg"
                  alt=""
                  width={36}
                  height={36}
                  className="w-9 h-9 rounded-xl shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold leading-tight truncate">
                    DevLab v1.77.0
                  </p>
                  <p className="text-[11px] text-zinc-500 truncate mt-0.5">
                    {PROFILE.stats.rustTests} Rust tests · MIT
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Verified Engineering Metrics */}
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 mt-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Layers,
                value: `${PROFILE.stats.coreProjects}`,
                label: "Core Production & Systems Builds",
                sub: "Retail ERP/POS, Rust IDE, Microservices",
              },
              {
                icon: Code2,
                value: `${PROFILE.stats.sourceLocK}k+`,
                label: "Verified Source Lines",
                sub: "Deduplicated TS, Rust, PHP & Angular",
              },
              {
                icon: Shield,
                value: `${PROFILE.stats.rustTests}+`,
                label: "Automated Unit & Domain Tests",
                sub: "142 Rust + 40 OASIS + PHPUnit",
              },
              {
                icon: GitCommitHorizontal,
                value: `${PROFILE.stats.coreCommits}+`,
                label: "Main-Branch Commits",
                sub: "Across public GitHub repositories",
              },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:border-lime-400/30 transition group"
              >
                <s.icon className="w-5 h-5 text-lime-400 mb-3 group-hover:scale-110 transition" />
                <p className="text-3xl lg:text-4xl font-black tracking-tight">{s.value}</p>
                <p className="text-sm text-zinc-200 font-medium mt-1">{s.label}</p>
                <p className="text-xs text-zinc-500 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y border-white/10 bg-zinc-900/50 py-4 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee w-max">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((t, i) => (
            <span key={i} className="mx-6 text-sm font-mono text-zinc-400 flex items-center gap-6">
              {t} <span className="text-lime-400">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT & ENGINEERING PROFILE */}
      <section id="about" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lime-400 font-mono text-sm">01.</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-sm font-mono text-zinc-500">engineering profile</span>
          </div>
          <h2
            className="text-4xl lg:text-5xl font-black tracking-tight mb-12"
            style={{ fontFamily: "var(--font-display)" }}
          >
            From browser &amp; mobile UI down to
            <br />
            <span className="text-zinc-500">Rust IPC &amp; database locks.</span>
          </h2>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-zinc-900 border border-white/10 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-48 h-48 bg-lime-400/10 rounded-full blur-3xl pointer-events-none" />
                <div className="relative flex items-center gap-4">
                  <Image
                    src={PROFILE.avatarUrl}
                    alt={`${PROFILE.name} avatar`}
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-2xl border-2 border-lime-400/40 bg-zinc-950 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-lg truncate">{PROFILE.name}</p>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-mono text-lime-400 hover:underline inline-flex items-center gap-1"
                    >
                      @{PROFILE.handle} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Building on GitHub since {PROFILE.joinedGitHub}
                    </p>
                  </div>
                </div>

                {/* Language composition */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                      Core Codebase Languages
                    </p>
                    <span className="text-[11px] font-mono text-zinc-500">by source bytes</span>
                  </div>
                  <div className="h-3 rounded-full overflow-hidden flex bg-white/10 mb-4">
                    {OVERALL_LANGUAGES.map((l) => (
                      <div
                        key={l.name}
                        style={{ width: `${Math.max(l.percent, 1)}%`, backgroundColor: l.color }}
                        title={`${l.name}: ${l.percent}%`}
                      />
                    ))}
                  </div>
                  <div className="space-y-2">
                    {OVERALL_LANGUAGES.map((l) => (
                      <div key={l.name} className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-2 text-zinc-300">
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: l.color }}
                          />
                          {l.name}
                        </span>
                        <span className="font-mono text-zinc-400">{l.percent}%</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] text-zinc-500 mt-3 leading-relaxed">
                    Measured across the 5 unique core codebases (deduplicated; generated Prisma
                    clients, lockfiles, and archived snapshots excluded).
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  <a
                    href={PROFILE.githubReposUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-full py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                  >
                    <GithubIcon className="w-3.5 h-3.5" /> GitHub Repos
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-full py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5 text-sky-400" /> LinkedIn
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Shield, label: "Fail-Closed", sub: "Scoped IPC & locks" },
                  { icon: Scale, label: "MIT Licensed", sub: "DevLab open source" },
                  { icon: Globe, label: "Remote-Ready", sub: "UTC+3 (EAT)" },
                ].map((b) => (
                  <div
                    key={b.label}
                    className="bg-white/[0.03] border border-white/10 rounded-2xl p-3.5 text-center hover:border-lime-400/30 transition"
                  >
                    <b.icon className="w-4 h-4 text-lime-400 mx-auto mb-1.5" />
                    <p className="text-xs font-bold">{b.label}</p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">{b.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-lg text-zinc-200 leading-relaxed">{PROFILE.bioLead}</p>
              <p className="text-zinc-400 leading-relaxed">{PROFILE.bioBody}</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
                  <h3 className="font-bold flex items-center gap-2 mb-3">
                    <Zap className="w-4 h-4 text-lime-400" /> How I Engineer Software
                  </h3>
                  <ul className="space-y-2 text-sm text-zinc-400">
                    {[
                      "Server-authoritative pricing, stock, & state machines",
                      "Native desktop sandboxing with Tauri 2 & Rust",
                      "Database-per-service isolation & transactional locks",
                      "Observability first: Prometheus, Grafana, Loki & OTel",
                    ].map((t) => (
                      <li key={t} className="flex gap-2">
                        <Check className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
                  <h3 className="font-bold flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-lime-400" /> Key Shipped Systems
                  </h3>
                  <ul className="space-y-2 text-sm text-zinc-400">
                    <li className="flex gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime-400 mt-2 shrink-0" />
                      <span>OASIS — 7 NestJS services, 59 models, Android POS</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime-400 mt-2 shrink-0" />
                      <span>DevLab v1.77.0 — 24 Rust modules, 142 unit tests</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime-400 mt-2 shrink-0" />
                      <span>Medbook Queue — Laravel 13 + Angular 22 + PHPUnit</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime-400 mt-2 shrink-0" />
                      <span>Nexlify &amp; StepStyle — Kafka, i18n &amp; M-Pesa STK Push</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#projects"
                  className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold px-6 py-3 rounded-full inline-flex items-center gap-2 transition"
                >
                  Inspect Architecture Case Studies <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/resume"
                  className="border border-white/15 hover:bg-white/5 font-semibold px-6 py-3 rounded-full inline-flex items-center gap-2 transition"
                >
                  <FileText className="w-4 h-4 text-lime-400" /> Printable Resume / PDF
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS & OVERVIEWS */}
      <section id="projects" className="py-20 lg:py-28 bg-zinc-900/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lime-400 font-mono text-sm">02.</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-sm font-mono text-zinc-500">featured systems &amp; case studies</span>
          </div>
          <ProjectsExplorer />
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lime-400 font-mono text-sm">03.</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-sm font-mono text-zinc-500">verified tech stack</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <h2
              className="text-4xl lg:text-5xl font-black tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Skills backed by
              <br />
              <span className="text-zinc-500">shipped code</span>
            </h2>
            <p className="text-zinc-400 max-w-md">
              No arbitrary percentage bars — every technology links directly to the repository and
              case study where it runs in production or tests.
            </p>
          </div>
          <SkillsExplorer />
        </div>
      </section>

      {/* BUILD TIMELINE */}
      <section id="timeline" className="py-20 lg:py-28 bg-zinc-900/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lime-400 font-mono text-sm">04.</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-sm font-mono text-zinc-500">engineering journey</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <h2
              className="text-4xl lg:text-5xl font-black tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Project &amp; build
              <br />
              <span className="text-zinc-500">timeline</span>
            </h2>
            <p className="text-zinc-400 max-w-md">
              A chronological view of my engineering progression from monolithic Next.js commerce to
              distributed microservices and native Rust desktop tooling.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-[19px] lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-lime-400/60 via-white/10 to-transparent lg:-translate-x-1/2" />
            <div className="space-y-8">
              {BUILD_TIMELINE.map((item, i) => (
                <div
                  key={item.title}
                  className={`relative flex flex-col lg:flex-row gap-6 lg:gap-0 ${
                    i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-[19px] lg:left-1/2 top-6 -translate-x-1/2 z-10">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                        item.current
                          ? "bg-lime-400 border-lime-400 text-zinc-950"
                          : "bg-zinc-900 border-white/20 text-zinc-300"
                      }`}
                    >
                      <FolderGit2 className="w-4 h-4" />
                    </div>
                  </div>
                  <div
                    className={`lg:w-[calc(50%-2.5rem)] ml-14 lg:ml-0 ${
                      i % 2 === 0 ? "lg:mr-auto" : "lg:ml-auto"
                    }`}
                  >
                    <div
                      className={`bg-zinc-950 border rounded-3xl p-6 hover:border-lime-400/35 transition ${
                        item.current ? "border-lime-400/40" : "border-white/10"
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-xs font-mono bg-white/5 border border-white/10 rounded-full px-3 py-1 inline-flex items-center gap-1.5">
                          <Calendar className="w-3 h-3" /> {item.period}
                        </span>
                        <span
                          className={`text-xs font-mono rounded-full px-3 py-1 ${
                            item.current
                              ? "bg-lime-400 text-zinc-950 font-bold"
                              : "bg-lime-400/10 text-lime-400 border border-lime-400/20"
                          }`}
                        >
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 mt-1">
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-mono text-lime-400 hover:underline inline-flex items-center gap-1"
                        >
                          <GithubIcon className="w-3.5 h-3.5" /> {item.repo}
                        </a>
                        {item.projectSlug && (
                          <Link
                            href={`/projects/${item.projectSlug}`}
                            className="text-xs text-zinc-400 hover:text-white inline-flex items-center gap-0.5"
                          >
                            Case study <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        )}
                      </div>
                      <p className="text-sm text-zinc-400 mt-3 leading-relaxed">{item.summary}</p>
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-mono bg-white/5 border border-white/10 rounded-full px-2.5 py-1 text-zinc-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="hidden lg:block lg:w-[calc(50%-2.5rem)]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lime-400 font-mono text-sm">05.</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-sm font-mono text-zinc-500">what i deliver</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <h2
              className="text-4xl lg:text-5xl font-black tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Capabilities &amp;
              <br />
              <span className="text-zinc-500">collaboration</span>
            </h2>
            <p className="text-zinc-400 max-w-md">
              Available for full-time software engineering teams and high-impact system builds
              across web, mobile, backend, and native desktop.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITIES.map((c) => {
              const Icon = CAPABILITY_ICONS[c.id] || Code2;
              return (
                <div
                  key={c.id}
                  className="group bg-zinc-900 border border-white/10 rounded-3xl p-6 hover:border-lime-400/40 hover:-translate-y-1 transition-all flex flex-col"
                >
                  <div className="w-12 h-12 rounded-2xl bg-lime-400/10 flex items-center justify-center mb-5 group-hover:bg-lime-400 group-hover:text-zinc-950 text-lime-400 transition">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold leading-tight">{c.title}</h3>
                  <p className="text-sm text-zinc-400 mt-2 leading-relaxed flex-1">{c.desc}</p>
                  <ul className="mt-4 space-y-1.5">
                    {c.features.map((f) => (
                      <li key={f} className="text-xs text-zinc-400 flex gap-1.5">
                        <Check className="w-3.5 h-3.5 text-lime-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-xs font-mono text-lime-400">{c.badge}</span>
                    <a
                      href="#contact"
                      className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-lime-400 hover:text-zinc-950 transition"
                      aria-label={`Inquire about ${c.title}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENGINEERING NOTES (Deep-linked shareable articles) */}
      <section id="notes" className="py-20 lg:py-28 bg-zinc-900/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lime-400 font-mono text-sm">06.</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-sm font-mono text-zinc-500">architecture write-ups</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <h2
              className="text-4xl lg:text-5xl font-black tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Engineering
              <br />
              <span className="text-zinc-500">deep dives</span>
            </h2>
            <p className="text-zinc-400 max-w-md">
              Technical breakdowns of domain invariants, PostgreSQL concurrency, and security
              boundaries inside my codebases.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {ENGINEERING_NOTES.map((note) => (
              <Link
                key={note.id}
                href={`/notes/${note.slug}`}
                className="group bg-zinc-950 border border-white/10 rounded-3xl p-6 hover:border-lime-400/40 transition flex flex-col"
              >
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="text-xs font-bold bg-lime-400/10 text-lime-400 border border-lime-400/20 rounded-full px-3 py-1">
                    {note.tag}
                  </span>
                  <span className="text-xs text-zinc-500 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {note.readTime}
                  </span>
                </div>
                <h3 className="text-lg font-bold leading-snug group-hover:text-lime-400 transition">
                  {note.title}
                </h3>
                <p className="text-sm text-zinc-400 mt-3 leading-relaxed flex-1">{note.excerpt}</p>
                <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/5">
                  <span className="text-xs text-zinc-500 font-mono">
                    {note.project} · {note.date}
                  </span>
                  <span className="text-sm font-semibold text-lime-400 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read article <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ENDORSEMENTS */}
      <EndorsementsSection />

      {/* CONTACT */}
      <section
        id="contact"
        className="py-20 lg:py-28 bg-zinc-900/30 border-t border-white/5 relative overflow-hidden"
      >
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-lime-400/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lime-400 font-mono text-sm">07.</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-sm font-mono text-zinc-500">direct contact</span>
          </div>
          <h2
            className="text-4xl lg:text-6xl font-black tracking-tight mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Let&apos;s build
            <br />
            <span className="text-lime-400">something dependable.</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mb-12">
            Hiring for a full-stack, backend, or Rust/systems role — or planning a serious product
            build? Reach me directly by email, WhatsApp, LinkedIn, or the message form below.
          </p>

          <ContactSection />
        </div>
      </section>

      {/* FOOTER (Notice: no public /admin link) */}
      <footer className="border-t border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-lime-400 text-zinc-950 flex items-center justify-center font-black text-xs">
                {PROFILE.initials}
              </div>
              <div>
                <p className="font-bold text-sm">{PROFILE.name}</p>
                <p className="text-xs text-zinc-500 font-mono">
                  @{PROFILE.handle} · {PROFILE.email}
                </p>
              </div>
            </div>
            <nav className="flex flex-wrap justify-center gap-1" aria-label="Footer">
              {FOOTER_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="px-3 py-1.5 text-sm text-zinc-400 hover:text-white transition"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-lime-400/40 transition"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-lime-400/40 transition"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.twitterUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-lime-400/40 transition"
                aria-label="X"
              >
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-emerald-400/40 transition"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
              </a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
            <p>
              © {new Date().getFullYear()} {PROFILE.name} (@{PROFILE.handle}). Engineered with
              Next.js 16, React 19, TypeScript &amp; PostgreSQL.
            </p>
            <p className="font-mono flex items-center gap-1.5">
              <Braces className="w-3.5 h-3.5 text-lime-400" /> Press <kbd className="px-1.5 py-0.5 bg-white/5 rounded border border-white/10">⌘K</kbd> to navigate anywhere
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
