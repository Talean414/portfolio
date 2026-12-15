"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  Mail,
  MapPin,
  Download,
  Copy,
  Check,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Star,
  Heart,
  Eye,
  ExternalLink,
  X,
  Menu,
  Send,
  Sparkles,
  Zap,
  Shield,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Terminal,
  Braces,
  Server,
  Globe,
  Clock,
  FolderGit2,
  ChevronDown,
  Calendar,
  FileText,
  Search,
  Filter,
  Quote,
  Plus,
  RefreshCw,
  GitCommitHorizontal,
  GitPullRequest,
  Cpu,
  Layers,
  CreditCard,
  Archive,
  BookOpen,
  Scale,
} from "lucide-react";
import {
  BUILD_TIMELINE,
  CAPABILITIES,
  ENGINEERING_NOTES,
  GITHUB_SNAPSHOT,
  OTHER_REPOS,
  OVERALL_LANGUAGES,
  PROFILE,
  PROJECTS,
  SKILLS,
  TECH_MARQUEE,
  type EngineeringNote,
  type GitHubRepoSummary,
  type PortfolioProject,
} from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/BrandIcons";
import { ProjectOverviewModal } from "@/components/ProjectOverviewModal";

interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  company: string | null;
  content: string;
  rating: number;
  avatarUrl?: string | null;
}

const LIKED_KEY = "talean414_liked_projects";

const CAPABILITY_ICONS: Record<string, typeof Code2> = {
  fullstack: Code2,
  backend: Server,
  desktop: Cpu,
  integrations: CreditCard,
};

function useCounter(target: number, start: boolean, duration = 900) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return val;
}

function useInView<T extends HTMLElement>(threshold = 0.1) {
  const [node, setNode] = useState<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!node) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [node, threshold]);
  return [setNode, inView] as const;
}

function formatMonthYear(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export default function PortfolioPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState(Object.keys(SKILLS)[0]);
  const [projectFilter, setProjectFilter] = useState("All");
  const [projectSearch, setProjectSearch] = useState("");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [selectedNote, setSelectedNote] = useState<EngineeringNote | null>(null);
  const [projectStats, setProjectStats] = useState<Record<string, { likes: number; views: number }>>({});
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [testimonialsLoaded, setTestimonialsLoaded] = useState(false);
  const [testiIndex, setTestiIndex] = useState(0);
  const [showTestiForm, setShowTestiForm] = useState(false);
  const [typed, setTyped] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);

  // Live GitHub metadata (seeded with verified snapshot)
  const [ghProfile, setGhProfile] = useState(GITHUB_SNAPSHOT.profile);
  const [ghRepos, setGhRepos] = useState<GitHubRepoSummary[]>(GITHUB_SNAPSHOT.repos);
  const [ghSource, setGhSource] = useState<"live" | "snapshot">("snapshot");
  const [ghSyncing, setGhSyncing] = useState(false);

  // Forms
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "Full-time Role",
    budget: "Let's discuss",
    message: "",
  });
  const [contactStatus, setContactStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");
  const [testiForm, setTestiForm] = useState({
    name: "",
    role: "",
    company: "",
    content: "",
    rating: 5,
  });

  const [setStatsNode, statsInView] = useInView<HTMLDivElement>(0.1);
  const publicReposCount = useCounter(ghProfile.publicRepos || PROFILE.stats.publicRepos, statsInView);
  const coreProjectsCount = useCounter(PROFILE.stats.coreProjects, statsInView);
  const commitsCount = useCounter(PROFILE.stats.coreCommits, statsInView);
  const locCount = useCounter(PROFILE.stats.sourceLocK, statsInView);

  const roleText = PROFILE.roles[roleIndex];

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  }, []);

  // Typing effect with full cleanup
  useEffect(() => {
    let i = 0;
    let nextTimer: number | undefined;
    const interval = window.setInterval(() => {
      i += 1;
      setTyped(roleText.slice(0, i));
      if (i >= roleText.length) {
        window.clearInterval(interval);
        nextTimer = window.setTimeout(() => {
          setTyped("");
          setRoleIndex((r) => (r + 1) % PROFILE.roles.length);
        }, 2200);
      }
    }, 55);
    return () => {
      window.clearInterval(interval);
      if (nextTimer) window.clearTimeout(nextTimer);
    };
  }, [roleText]);

  // Scroll listener
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape key & scroll lock for modals
  useEffect(() => {
    const isOpen = Boolean(selectedProject || selectedNote);
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setSelectedNote(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject, selectedNote]);

  const syncGitHub = useCallback(
    async (force = false) => {
      setGhSyncing(true);
      try {
        const res = await fetch(force ? "/api/github?refresh=1" : "/api/github");
        const d = await res.json();
        if (d?.profile) setGhProfile(d.profile);
        if (Array.isArray(d?.repos) && d.repos.length > 0) setGhRepos(d.repos);
        if (d?.source === "live" || d?.source === "snapshot") setGhSource(d.source);
        if (force) {
          showToast(
            d?.source === "live"
              ? `Synced ${d.repos?.length ?? 0} repos from github.com/${PROFILE.handle}`
              : "Showing verified GitHub snapshot (API rate-limited)"
          );
        }
      } catch {
        if (force) showToast("Could not reach GitHub — showing verified snapshot");
      } finally {
        setGhSyncing(false);
      }
    },
    [showToast]
  );

  // Initial loads
  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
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
        if (active) setProjectStats(d.stats || {});
      })
      .catch(() => {});

    fetch("/api/testimonials")
      .then((r) => r.json())
      .then((d) => {
        if (active) setTestimonials(Array.isArray(d.testimonials) ? d.testimonials : []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setTestimonialsLoaded(true);
      });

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
      window.clearTimeout(timer);
    };
  }, []);

  // Auto-advance testimonials when > 1
  useEffect(() => {
    if (testimonials.length <= 1) return;
    const id = window.setInterval(
      () => setTestiIndex((i) => (i + 1) % testimonials.length),
      6000
    );
    return () => window.clearInterval(id);
  }, [testimonials.length]);

  const repoMap = useMemo(() => {
    const map: Record<string, GitHubRepoSummary> = {};
    for (const r of ghRepos) map[r.name.toLowerCase()] = r;
    return map;
  }, [ghRepos]);

  // Any newly created public repos on GitHub not yet in PROJECTS or OTHER_REPOS
  const newlyDiscoveredRepos = useMemo(() => {
    const known = new Set([
      ...PROJECTS.map((p) => p.repoName.toLowerCase()),
      ...OTHER_REPOS.map((r) => r.name.toLowerCase()),
    ]);
    return ghRepos.filter((r) => !known.has(r.name.toLowerCase()));
  }, [ghRepos]);

  const totalOpenPrsOrIssues = useMemo(
    () => ghRepos.reduce((sum, r) => sum + (r.openIssues || 0), 0),
    [ghRepos]
  );

  const copyGithubOrEmail = async () => {
    const text = PROFILE.email || PROFILE.githubUrl;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      showToast(PROFILE.email ? "Email copied to clipboard" : "GitHub URL copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(text);
    }
  };

  const downloadSummary = () => {
    const lines = [
      `${PROFILE.name.toUpperCase()} (@${PROFILE.handle}) — ${PROFILE.role}`,
      `${PROFILE.location} · ${PROFILE.githubUrl}${PROFILE.email ? ` · ${PROFILE.email}` : ""}`,
      `GitHub member since ${PROFILE.joinedGitHub} · ${ghProfile.publicRepos} public repositories`,
      "",
      "SUMMARY",
      PROFILE.bioLead,
      PROFILE.bioBody,
      "",
      "FEATURED PROJECTS",
      ...PROJECTS.flatMap((p) => [
        `• ${p.title} (${p.period}) — ${p.github}`,
        `  ${p.subtitle} [${p.status}${p.license ? ` · ${p.license}` : ""}]`,
        `  ${p.description}`,
        `  Stack: ${p.tech.join(", ")}`,
        `  Metrics: ${p.metrics.map((m) => `${m.value} ${m.label}`).join(" · ")}`,
        "",
      ]),
      "OTHER PUBLIC REPOSITORIES",
      ...OTHER_REPOS.map((r) => `• ${r.name} (${r.status}, ${r.date}) — ${r.url} — ${r.details}`),
      "",
      "CORE TECHNOLOGIES",
      ...Object.entries(SKILLS).map(
        ([group, items]) => `${group}: ${items.map((i) => i.name).join(", ")}`
      ),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Joseph_Ngige_Talean414_Portfolio.txt";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Portfolio summary downloaded");
  };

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
      // keep optimistic state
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
      // keep optimistic state
    }
  };

  const submitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      showToast("Please fill in all required fields");
      return;
    }
    setContactStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");
      setContactStatus("sent");
      showToast(data.message || "Message sent!");
      setContactForm({
        name: "",
        email: "",
        subject: "Full-time Role",
        budget: "Let's discuss",
        message: "",
      });
      window.setTimeout(() => setContactStatus("idle"), 4000);
    } catch (err) {
      setContactStatus("error");
      showToast(err instanceof Error ? err.message : "Failed to send message");
      window.setTimeout(() => setContactStatus("idle"), 4000);
    }
  };

  const submitNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes("@")) {
      setNewsletterStatus("Enter a valid email address");
      return;
    }
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Subscription failed");
      setNewsletterStatus("Subscribed — thanks for following along.");
      setNewsletterEmail("");
      showToast("Subscribed to build updates");
    } catch (err) {
      setNewsletterStatus(err instanceof Error ? err.message : "Subscription failed");
    }
  };

  const submitTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testiForm.name.trim() || !testiForm.content.trim()) {
      showToast("Name and endorsement are required");
      return;
    }
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(testiForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setTestimonials((prev) => [data.testimonial, ...prev]);
      setTestiIndex(0);
      setTestiForm({ name: "", role: "", company: "", content: "", rating: 5 });
      setShowTestiForm(false);
      showToast("Thank you! Your endorsement is now live.");
    } catch {
      showToast("Failed to submit endorsement");
    }
  };

  const categories = ["All", "ERP & POS", "DevTools & AI", "Microservices", "Full-Stack", "E-Commerce"];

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
        p.modules.some((m) => m.name.toLowerCase().includes(q) || m.detail.toLowerCase().includes(q))
      );
    });
  }, [projectFilter, projectSearch]);

  const showSpotlight = projectFilter === "All" && !projectSearch.trim();
  const flagshipProjects = showSpotlight ? filteredProjects.filter((p) => p.flagship) : [];
  const gridProjects = showSpotlight
    ? filteredProjects.filter((p) => !p.flagship)
    : filteredProjects;

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Timeline", href: "#timeline" },
    { label: "Notes", href: "#notes" },
    { label: "Contact", href: "#contact" },
  ];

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
            <img
              src={p.image}
              alt={`${p.title} — ${p.subtitle}`}
              className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-700"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/15 to-transparent ${
                reverse
                  ? "lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-zinc-900/75"
                  : "lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-zinc-900/75"
              }`}
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {p.flagship && (
                <span className="bg-lime-400 text-zinc-950 text-xs font-bold px-3 py-1 rounded-full inline-flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Flagship
                </span>
              )}
              <span className="bg-zinc-950/80 backdrop-blur text-xs font-semibold px-3 py-1 rounded-full border border-white/15">
                {p.category}
              </span>
              {p.license && (
                <span className="bg-zinc-950/80 backdrop-blur text-xs font-mono px-2.5 py-1 rounded-full border border-white/15 text-zinc-300 inline-flex items-center gap-1">
                  <Scale className="w-3 h-3 text-lime-400" /> {p.license}
                </span>
              )}
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="bg-zinc-950/80 backdrop-blur text-[11px] font-mono text-zinc-300 px-3 py-1 rounded-full border border-white/10">
                {p.fullName}
              </span>
              <span className="bg-white text-zinc-950 text-xs font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                <Eye className="w-3.5 h-3.5" /> Inspect overview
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
                    {liveRepo?.openIssues ?? p.repoMeta.openPrs} open PRs
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-3.5">
              {p.icon && (
                <img
                  src={p.icon}
                  alt={`${p.title} icon`}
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

            {/* 4 verified metrics */}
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

            {/* Top 3 highlights */}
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

            {/* Language bar */}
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

            {/* Tech tags */}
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

            {/* Actions */}
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleViewProject(p)}
                className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                Quick Overview <ArrowRight className="w-4 h-4" />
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
                  aria-label={`Like ${p.title}`}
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
          <img
            src={p.image}
            alt={`${p.title} — ${p.subtitle}`}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-950/15 to-transparent" />
          <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
            <span className="bg-zinc-950/80 backdrop-blur text-[11px] font-bold px-2.5 py-1 rounded-full border border-white/15">
              {p.category}
            </span>
            <span className="bg-lime-400/15 backdrop-blur text-lime-300 text-[11px] font-mono px-2.5 py-1 rounded-full border border-lime-400/30">
              {p.status}
            </span>
          </div>
          <span className="absolute top-3.5 right-3.5 bg-zinc-950/80 backdrop-blur text-[11px] font-mono px-2.5 py-1 rounded-full border border-white/10 text-zinc-300">
            {p.year}
          </span>
          <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between">
            <span className="text-[11px] font-mono text-zinc-300 bg-zinc-950/75 backdrop-blur px-2.5 py-0.5 rounded-full border border-white/10 truncate">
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

          {/* Compact 2x2 metrics */}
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

          {/* 2 quick highlights */}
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

          {/* Language bar */}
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

          {/* Tech chips */}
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

          {/* Footer */}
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
              Details <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <div className="ml-auto flex items-center gap-2.5 text-zinc-500">
              <button
                type="button"
                onClick={() => handleLike(p.id)}
                className={`inline-flex items-center gap-1 font-semibold transition cursor-pointer ${
                  isLiked ? "text-red-400" : "hover:text-red-400"
                }`}
                aria-label={`Like ${p.title}`}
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
              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-lime-400 transition"
                  aria-label={`${p.title} deployment`}
                  title={p.liveNote || p.liveLabel || "Live URL"}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-lime-400 selection:text-zinc-950">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-lime-400 text-zinc-950 px-5 py-3 rounded-full font-semibold text-sm shadow-2xl flex items-center gap-2 animate-fade-up max-w-[90vw]">
          <Check className="w-4 h-4 shrink-0" /> <span className="truncate">{toast}</span>
        </div>
      )}

      {/* NAVBAR */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-zinc-950/85 backdrop-blur-xl border-b border-white/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-lime-400 text-zinc-950 flex items-center justify-center font-black text-sm tracking-tight group-hover:rotate-6 transition-transform">
              {PROFILE.initials}
            </div>
            <div className="leading-tight">
              <p className="font-bold tracking-tight">{PROFILE.name}</p>
              <p className="text-[11px] text-zinc-400 font-mono">@{PROFILE.handle}</p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 rounded-full transition"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3.5 py-2 transition"
            >
              <GithubIcon className="w-4 h-4" /> {PROFILE.handle}
            </a>
            <a
              href="#contact"
              className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold text-sm px-5 py-2.5 rounded-full transition inline-flex items-center gap-1.5"
            >
              Get in Touch <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-zinc-950/95 backdrop-blur-xl border-t border-white/10 px-5 py-4 space-y-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-xl text-zinc-200 hover:bg-white/5 font-medium"
              >
                {l.label}
              </a>
            ))}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-zinc-200 font-semibold px-4 py-3 rounded-xl text-sm"
              >
                <GithubIcon className="w-4 h-4" /> GitHub
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="text-center bg-lime-400 text-zinc-950 font-bold px-4 py-3 rounded-xl text-sm"
              >
                Get in Touch
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 grid-bg overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-lime-400/10 via-transparent to-transparent pointer-events-none" />
        <div className="absolute -top-40 right-0 w-[600px] h-[600px] bg-lime-400/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/2 -left-40 w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs sm:text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse-dot" />
              <span className="text-zinc-200">Open to opportunities</span>
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-400 font-mono text-xs">{PROFILE.location}</span>
            </div>

            <h1
              className="text-[clamp(2.5rem,5.8vw,4.75rem)] font-black leading-[0.96] tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Building <span className="text-lime-400">full-stack</span>
              <br />
              apps &amp; native
              <br />
              <span className="text-stroke">dev systems.</span>
            </h1>

            <p className="mt-6 text-lg lg:text-xl text-zinc-400 max-w-xl leading-relaxed">
              Hi, I&apos;m <span className="text-white font-semibold">{PROFILE.name}</span>{" "}
              <span className="text-zinc-500 font-mono text-sm">(@{PROFILE.handle})</span> — a{" "}
              <span className="text-lime-400 font-mono text-base lg:text-lg">
                {typed}
                <span className="animate-blink">|</span>
              </span>
              <br />
              Crafting software with TypeScript, NestJS, Rust, Tauri 2, React/Next.js, React Native,
              Laravel, and PostgreSQL — from live multi-branch retail POS to native developer tools.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold px-7 py-3.5 rounded-full inline-flex items-center gap-2 transition shadow-lg shadow-lime-400/20"
              >
                Explore Projects <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/15 font-semibold px-6 py-3.5 rounded-full inline-flex items-center gap-2 transition"
              >
                <GithubIcon className="w-4 h-4" /> GitHub Profile
              </a>
              <button
                type="button"
                onClick={downloadSummary}
                className="bg-white/5 hover:bg-white/10 border border-white/15 font-semibold px-5 py-3.5 rounded-full inline-flex items-center gap-2 transition cursor-pointer"
              >
                <Download className="w-4 h-4" /> Summary
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyGithubOrEmail}
                className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-lime-400 bg-white/[0.03] border border-white/10 rounded-full px-3.5 py-2 transition cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-lime-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied!" : PROFILE.email || "github.com/Talean414"}
              </button>
              {PROFILE.linkedinUrl && (
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-lime-400/50 transition"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              )}
              {PROFILE.twitterUrl && (
                <a
                  href={PROFILE.twitterUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-lime-400/50 transition"
                  aria-label="X"
                >
                  <TwitterIcon className="w-4 h-4" />
                </a>
              )}
              <span className="text-xs text-zinc-500 font-mono">
                On GitHub since {PROFILE.joinedGitHub} · {ghProfile.publicRepos} public repos
              </span>
            </div>
          </div>

          {/* Hero right: terminal + real profile + compact highlight pills */}
          <div className="lg:col-span-5 space-y-3">
            <div className="relative bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/10 bg-zinc-900/90">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-xs font-mono text-zinc-400 flex items-center gap-1.5 truncate">
                  <Terminal className="w-3.5 h-3.5 shrink-0" /> talean414@dev: ~/repos
                </span>
                <span className="ml-auto text-[10px] font-mono bg-lime-400/15 text-lime-400 border border-lime-400/30 rounded-full px-2 py-0.5 shrink-0">
                  ● {ghSource === "live" ? "synced" : "verified"}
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
                  <span className="text-sky-400">github</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-amber-300">&quot;@{PROFILE.handle}&quot;</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-sky-400">languages</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-zinc-300">[</span>
                  <span className="text-amber-300">&quot;TS&quot;</span>
                  <span className="text-zinc-500">,</span>{" "}
                  <span className="text-amber-300">&quot;Rust&quot;</span>
                  <span className="text-zinc-500">,</span>{" "}
                  <span className="text-amber-300">&quot;PHP&quot;</span>
                  <span className="text-zinc-500">,</span>{" "}
                  <span className="text-amber-300">&quot;SQL&quot;</span>
                  <span className="text-zinc-300">]</span>
                  <span className="text-zinc-500">,</span>
                </p>
                <p className="pl-4">
                  <span className="text-sky-400">builds</span>
                  <span className="text-zinc-500">:</span>{" "}
                  <span className="text-zinc-300">[</span>
                </p>
                <p className="pl-8 text-amber-300">
                  &quot;oasis-platform&quot;<span className="text-zinc-500">,</span>{" "}
                  &quot;devlab&quot;<span className="text-zinc-500">,</span>
                </p>
                <p className="pl-8 text-amber-300">
                  &quot;Nexlify&quot;<span className="text-zinc-500">,</span>{" "}
                  &quot;medbook-queue&quot;<span className="text-zinc-500">,</span>
                </p>
                <p className="pl-8 text-amber-300">&quot;ecommerce-system&quot;</p>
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
                <p className="mt-3 text-zinc-500">
                  {"// $ gh repo list Talean414 "}
                  <span className="text-lime-400">✓ {ghProfile.publicRepos} public</span>
                </p>
              </div>
              <div className="px-5 py-4 border-t border-white/10 bg-zinc-950/50 flex items-center gap-3.5">
                <img
                  src={PROFILE.avatarUrl}
                  alt={`${PROFILE.handle} GitHub avatar`}
                  className="w-12 h-12 rounded-2xl object-cover border border-lime-400/40 bg-zinc-800 shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-bold truncate">{PROFILE.name}</p>
                  <p className="text-xs text-zinc-400 truncate">
                    Full-Stack &amp; Software Engineer
                  </p>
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
                    {ghProfile.publicRepos}
                  </p>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-wider mt-1">
                    Repos
                  </p>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/projects/devlab"
                className="bg-zinc-900/90 border border-white/10 hover:border-lime-400/40 rounded-2xl px-4 py-3 flex items-center gap-3 transition"
              >
                <img
                  src="/images/devlab-icon.svg"
                  alt=""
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
                    7 services · 183 commits
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        {/* Verified GitHub Stats */}
        <div ref={setStatsNode} className="relative max-w-7xl mx-auto px-5 lg:px-8 mt-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: FolderGit2,
                value: publicReposCount,
                suffix: "",
                label: "Public GitHub Repos",
                sub: "5 core · 3 archive/sandbox",
              },
              {
                icon: Layers,
                value: coreProjectsCount,
                suffix: "",
                label: "Core Systems Built",
                sub: "Desktop, microservices, web",
              },
              {
                icon: GitCommitHorizontal,
                value: commitsCount,
                suffix: "+",
                label: "Main-Branch Commits",
                sub: "Across core repositories",
              },
              {
                icon: Code2,
                value: locCount,
                suffix: "k+",
                label: "Lines of Source Code",
                sub: "TS, Rust, PHP & Angular",
              },
            ].map((s) => (
              <div
                key={s.label}
                className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 hover:border-lime-400/30 transition group"
              >
                <s.icon className="w-5 h-5 text-lime-400 mb-3 group-hover:scale-110 transition" />
                <p className="text-3xl lg:text-4xl font-black tracking-tight">
                  {s.value}
                  {s.suffix}
                </p>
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

      {/* ABOUT & GITHUB OVERVIEW */}
      <section id="about" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lime-400 font-mono text-sm">01.</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-sm font-mono text-zinc-500">about &amp; github overview</span>
          </div>
          <h2
            className="text-4xl lg:text-5xl font-black tracking-tight mb-12"
            style={{ fontFamily: "var(--font-display)" }}
          >
            From browser UI down to
            <br />
            <span className="text-zinc-500">Rust backends &amp; databases.</span>
          </h2>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* GitHub Overview card (replaces generic stock portrait) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-zinc-900 border border-white/10 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-48 h-48 bg-lime-400/10 rounded-full blur-3xl pointer-events-none" />
                <div className="relative flex items-center gap-4">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={`${PROFILE.handle} avatar`}
                    className="w-16 h-16 rounded-2xl border-2 border-lime-400/40 bg-zinc-800 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-lg truncate">{PROFILE.name}</p>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-mono text-lime-400 hover:underline inline-flex items-center gap-1"
                    >
                      @{ghProfile.login} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      Joined GitHub {PROFILE.joinedGitHub}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 mt-6">
                  <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-3 text-center">
                    <p className="text-xl font-black text-white">{ghProfile.publicRepos}</p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">Public repos</p>
                  </div>
                  <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-3 text-center">
                    <p className="text-xl font-black text-lime-400">{PROJECTS.length}</p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">Core builds</p>
                  </div>
                  <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-3 text-center">
                    <p className="text-xl font-black text-white">{totalOpenPrsOrIssues}</p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">Open PRs</p>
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
                    Measured across the 5 unique core codebases (deduplicated; generated clients,
                    lockfiles, and archived snapshots excluded).
                  </p>
                </div>

                <a
                  href={PROFILE.githubReposUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-full py-2.5 px-4 text-xs font-semibold flex items-center justify-center gap-2 transition"
                >
                  <GithubIcon className="w-4 h-4" /> Browse all repositories on GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Shield, label: "Safe by default", sub: "Scoped IPC & locks" },
                  { icon: Scale, label: "MIT Licensed", sub: "DevLab open source" },
                  { icon: Globe, label: "Remote-ready", sub: "UTC+3 (EAT)" },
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

            {/* Bio */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-lg text-zinc-200 leading-relaxed">{PROFILE.bioLead}</p>
              <p className="text-zinc-400 leading-relaxed">{PROFILE.bioBody}</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-5">
                  <h3 className="font-bold flex items-center gap-2 mb-3">
                    <Zap className="w-4 h-4 text-lime-400" /> Engineering focus
                  </h3>
                  <ul className="space-y-2 text-sm text-zinc-400">
                    {[
                      "End-to-end web apps (Next.js, React, Angular, Laravel)",
                      "Native desktop tooling with Tauri 2 & Rust",
                      "Microservices, API gateways & event-driven flows",
                      "Relational modeling, transactions & safe concurrency",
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
                    <Sparkles className="w-4 h-4 text-lime-400" /> Recent highlights
                  </h3>
                  <ul className="space-y-2 text-sm text-zinc-400">
                    <li className="flex gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime-400 mt-2 shrink-0" />
                      <span>OASIS — 7 NestJS services, 59 models, live admin &amp; POS</span>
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

              <div className="flex flex-wrap gap-2">
                {[
                  "TypeScript",
                  "NestJS",
                  "Rust",
                  "Tauri 2",
                  "React 19",
                  "Next.js 15",
                  "React Native",
                  "PHP / Laravel",
                  "Angular",
                  "PostgreSQL",
                  "Prisma",
                  "Docker",
                  "Grafana / Loki",
                  "Kafka",
                ].map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-zinc-300 hover:border-lime-400/40 hover:text-lime-400 transition cursor-default"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#projects"
                  className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold px-6 py-3 rounded-full inline-flex items-center gap-2 transition"
                >
                  Read Project Overviews <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={downloadSummary}
                  className="border border-white/15 hover:bg-white/5 font-semibold px-6 py-3 rounded-full inline-flex items-center gap-2 transition cursor-pointer"
                >
                  <FileText className="w-4 h-4" /> Download Summary
                </button>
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
            <span className="text-sm font-mono text-zinc-500">github projects &amp; overviews</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <h2
                className="text-4xl lg:text-5xl font-black tracking-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Real projects from
                <br />
                <span className="text-zinc-500">@{PROFILE.handle}</span>
              </h2>
            </div>
            <div className="space-y-3 lg:max-w-md lg:text-right">
              <p className="text-zinc-400 text-sm sm:text-base">
                Every overview, metric, module list, and tech tag below is sourced directly from the
                repositories on GitHub. Open any card for a tabbed quick overview or full case study.
              </p>
              <div className="inline-flex items-center gap-2 bg-zinc-950 border border-white/10 rounded-full pl-3.5 pr-1.5 py-1 text-xs font-mono text-zinc-400">
                <span className="w-2 h-2 rounded-full bg-lime-400" />
                <span>
                  {ghSource === "live" ? "Live GitHub sync" : "Verified snapshot"} ·{" "}
                  {ghProfile.publicRepos} repos
                </span>
                <button
                  type="button"
                  onClick={() => syncGitHub(true)}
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
              {categories.map((c) => {
                const count =
                  c === "All"
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === c).length;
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
                placeholder="Search NestJS, Rust, POS, M-Pesa, Kafka..."
                className="w-full bg-zinc-950 border border-white/10 rounded-full pl-11 pr-9 py-2.5 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-lime-400/50 focus:ring-2 focus:ring-lime-400/20"
              />
              {projectSearch && (
                <button
                  type="button"
                  onClick={() => setProjectSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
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
                    gridProjects.length === 2
                      ? "md:grid-cols-2"
                      : "md:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {gridProjects.map((p) => renderProjectCard(p, false))}
                </div>
              ) : null}
            </div>
          )}

          {/* Other Public Repositories (all remaining repos on Talean414) */}
          <div className="mt-14 pt-10 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5">
                <Archive className="w-5 h-5 text-lime-400" />
                <h3
                  className="text-xl font-bold tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Other Public Repositories ({OTHER_REPOS.length + newlyDiscoveredRepos.length})
                </h3>
              </div>
              <a
                href={PROFILE.githubReposUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-mono text-zinc-400 hover:text-lime-400 inline-flex items-center gap-1 transition"
              >
                View all {ghProfile.publicRepos} on GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <p className="text-sm text-zinc-500 mb-5">
              Earlier iterations, sandboxes, and reserved repositories on{" "}
              <span className="font-mono text-zinc-400">github.com/{PROFILE.handle}</span> — listed
              separately so their current status is transparent.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {OTHER_REPOS.map((r) => (
                <a
                  key={r.name}
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-zinc-950 border border-white/10 hover:border-lime-400/35 rounded-2xl p-5 transition flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                      {r.status}
                    </span>
                    <span className="text-[11px] font-mono text-zinc-500">{r.date}</span>
                  </div>
                  <p className="font-mono font-bold text-sm text-white group-hover:text-lime-400 transition flex items-center gap-1.5">
                    <FolderGit2 className="w-4 h-4 text-zinc-500 group-hover:text-lime-400 shrink-0" />
                    <span className="truncate">{r.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-auto shrink-0 opacity-60 group-hover:opacity-100" />
                  </p>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed flex-1">{r.summary}</p>
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500 gap-2">
                    <span className="truncate">{r.details}</span>
                    {r.language && <span className="text-sky-400 shrink-0">{r.language}</span>}
                  </div>
                </a>
              ))}
              {newlyDiscoveredRepos.map((r) => (
                <a
                  key={r.fullName}
                  href={r.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-zinc-950 border border-lime-400/25 hover:border-lime-400/50 rounded-2xl p-5 transition flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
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
                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-zinc-500">
                    <span>{r.defaultBranch}</span>
                    <span>{r.language || "—"}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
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
              Skills &amp;
              <br />
              <span className="text-zinc-500">technologies</span>
            </h2>
            <p className="text-zinc-400 max-w-md">
              Instead of arbitrary percentage bars, every technology below links directly to the
              repository where it is used in practice.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {Object.keys(SKILLS).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveSkillTab(tab)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                  activeSkillTab === tab
                    ? "bg-lime-400 text-zinc-950"
                    : "bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILLS[activeSkillTab].map((skill) => {
              const tierStyle =
                skill.tier === "Primary"
                  ? "bg-lime-400/15 text-lime-400 border-lime-400/30"
                  : skill.tier === "Core"
                  ? "bg-sky-400/10 text-sky-300 border-sky-400/25"
                  : "bg-white/5 text-zinc-300 border-white/10";
              return (
                <div
                  key={skill.name}
                  className="bg-zinc-900 border border-white/10 rounded-2xl p-5 hover:border-lime-400/35 transition flex flex-col"
                >
                  <div className="flex items-start justify-between gap-3 mb-2.5">
                    <h3 className="font-bold text-base text-white">{skill.name}</h3>
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border shrink-0 ${tierStyle}`}
                    >
                      {skill.tier}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed flex-1">{skill.detail}</p>
                  <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] text-zinc-500 mr-1">Used in:</span>
                    {skill.usedIn.map((u) => (
                      <Link
                        key={u.slug}
                        href={`/projects/${u.slug}`}
                        className="text-[11px] font-mono bg-white/5 hover:bg-lime-400/15 hover:text-lime-400 border border-white/10 hover:border-lime-400/30 rounded-full px-2.5 py-0.5 text-zinc-300 transition"
                      >
                        {u.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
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
              A chronological look at my public engineering progression on GitHub, from monolithic
              Next.js commerce to distributed services and native Rust tooling.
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
                            Read overview <ArrowUpRight className="w-3 h-3" />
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
            <span className="text-sm font-mono text-zinc-500">what i build</span>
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
              Available for full-time software engineering roles, internships, and scoped freelance
              builds across web, backend, and desktop systems.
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

      {/* ENGINEERING NOTES */}
      <section id="notes" className="py-20 lg:py-28 bg-zinc-900/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lime-400 font-mono text-sm">06.</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-sm font-mono text-zinc-500">architecture notes</span>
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
              Short technical breakdowns of real design decisions and trade-offs inside my
              repositories. Click any note to read.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {ENGINEERING_NOTES.map((note) => (
              <article
                key={note.id}
                onClick={() => setSelectedNote(note)}
                className="group bg-zinc-950 border border-white/10 rounded-3xl p-6 hover:border-lime-400/40 transition cursor-pointer flex flex-col"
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
                    Read note <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ENDORSEMENTS / TESTIMONIALS */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lime-400 font-mono text-sm">07.</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-sm font-mono text-zinc-500">endorsements</span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <h2
              className="text-4xl lg:text-5xl font-black tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Collaborator
              <br />
              <span className="text-zinc-500">endorsements</span>
            </h2>
            <button
              type="button"
              onClick={() => setShowTestiForm(!showTestiForm)}
              className="bg-white/5 hover:bg-white/10 border border-white/15 font-semibold px-5 py-2.5 rounded-full inline-flex items-center gap-2 transition self-start lg:self-auto cursor-pointer"
            >
              <Plus className="w-4 h-4" /> Leave an endorsement
            </button>
          </div>

          {showTestiForm && (
            <form
              onSubmit={submitTestimonial}
              className="bg-zinc-900 border border-lime-400/30 rounded-3xl p-6 mb-8 animate-fade-up"
            >
              <h3 className="font-bold text-lg mb-4">
                Worked with me on a project or team? Share a note.
              </h3>
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <input
                  value={testiForm.name}
                  onChange={(e) => setTestiForm({ ...testiForm, name: e.target.value })}
                  placeholder="Your name *"
                  className="bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
                />
                <input
                  value={testiForm.role}
                  onChange={(e) => setTestiForm({ ...testiForm, role: e.target.value })}
                  placeholder="Role (e.g. Engineer, Lead)"
                  className="bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
                />
                <input
                  value={testiForm.company}
                  onChange={(e) => setTestiForm({ ...testiForm, company: e.target.value })}
                  placeholder="Company / Team"
                  className="bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
                />
              </div>
              <textarea
                value={testiForm.content}
                onChange={(e) => setTestiForm({ ...testiForm, content: e.target.value })}
                placeholder="Your endorsement *"
                rows={3}
                className="w-full bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50 mb-4"
              />
              <div className="flex items-center gap-4">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setTestiForm({ ...testiForm, rating: n })}
                      className="transition hover:scale-110 cursor-pointer"
                      aria-label={`Rate ${n} stars`}
                    >
                      <Star
                        className={`w-5 h-5 ${
                          n <= testiForm.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-zinc-600"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  className="ml-auto bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold px-6 py-2.5 rounded-full text-sm inline-flex items-center gap-2 transition cursor-pointer"
                >
                  <Send className="w-4 h-4" /> Publish
                </button>
              </div>
            </form>
          )}

          {!testimonialsLoaded ? (
            <div className="bg-zinc-900/60 border border-white/10 rounded-3xl p-12 text-center text-zinc-500">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Loading endorsements...</p>
            </div>
          ) : testimonials.length > 0 ? (
            <div>
              <div className="bg-zinc-900 border border-white/10 rounded-3xl p-8 lg:p-12 text-center">
                <Quote className="w-9 h-9 text-lime-400 mx-auto mb-5" />
                <div className="flex justify-center gap-1 mb-4">
                  {Array.from({ length: testimonials[testiIndex]?.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="text-xl lg:text-2xl font-medium leading-relaxed max-w-3xl mx-auto">
                  &ldquo;{testimonials[testiIndex]?.content}&rdquo;
                </blockquote>
                <div className="mt-7 flex items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-lime-400/15 border border-lime-400/40 flex items-center justify-center font-black text-lime-400">
                    {testimonials[testiIndex]?.name?.[0]?.toUpperCase() || "?"}
                  </div>
                  <div className="text-left">
                    <p className="font-bold">{testimonials[testiIndex]?.name}</p>
                    <p className="text-sm text-zinc-400">
                      {testimonials[testiIndex]?.role}
                      {testimonials[testiIndex]?.company
                        ? ` · ${testimonials[testiIndex].company}`
                        : ""}
                    </p>
                  </div>
                </div>
              </div>
              {testimonials.length > 1 && (
                <div className="flex items-center justify-center gap-3 mt-5">
                  <button
                    type="button"
                    onClick={() =>
                      setTestiIndex((i) => (i - 1 + testimonials.length) % testimonials.length)
                    }
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition cursor-pointer"
                    aria-label="Previous endorsement"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="flex gap-2">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setTestiIndex(i)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          i === testiIndex ? "w-7 bg-lime-400" : "w-2 bg-white/20"
                        }`}
                        aria-label={`Endorsement ${i + 1}`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setTestiIndex((i) => (i + 1) % testimonials.length)}
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition cursor-pointer"
                    aria-label="Next endorsement"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-zinc-900/50 border border-dashed border-white/15 rounded-3xl p-10 sm:p-12 text-center">
              <MessageSquare className="w-9 h-9 text-lime-400/70 mx-auto mb-3" />
              <p className="font-bold text-zinc-200">No endorsements posted yet</p>
              <p className="text-sm text-zinc-400 max-w-md mx-auto mt-1.5">
                Only genuine feedback lives here. If we&apos;ve collaborated on a project, repo, or
                team, feel free to leave the first endorsement.
              </p>
              {!showTestiForm && (
                <button
                  type="button"
                  onClick={() => setShowTestiForm(true)}
                  className="mt-5 bg-lime-400/10 hover:bg-lime-400 text-lime-400 hover:text-zinc-950 border border-lime-400/30 font-semibold text-sm px-5 py-2.5 rounded-full transition cursor-pointer"
                >
                  Write an endorsement
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-20 lg:py-28 bg-zinc-900/30 border-t border-white/5 relative overflow-hidden"
      >
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-lime-400/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-lime-400 font-mono text-sm">08.</span>
            <span className="h-px flex-1 bg-white/10" />
            <span className="text-sm font-mono text-zinc-500">get in touch</span>
          </div>
          <h2
            className="text-4xl lg:text-6xl font-black tracking-tight mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Let&apos;s build
            <br />
            <span className="text-lime-400">something solid.</span>
          </h2>
          <p className="text-zinc-400 max-w-xl mb-12">
            Have an engineering role, a project idea, or a question about one of my repositories?
            Send a message below and it lands directly in my inbox.
          </p>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-zinc-950 border border-white/10 rounded-2xl p-5 flex items-center gap-4 hover:border-lime-400/30 transition">
                <div className="w-11 h-11 rounded-xl bg-lime-400/10 flex items-center justify-center shrink-0">
                  <GithubIcon className="w-5 h-5 text-lime-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">GitHub</p>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold truncate block hover:text-lime-400 transition"
                  >
                    github.com/{PROFILE.handle}
                  </a>
                  <p className="text-xs text-zinc-500">{ghProfile.publicRepos} public repositories</p>
                </div>
                <button
                  type="button"
                  onClick={copyGithubOrEmail}
                  className="ml-auto text-xs font-bold bg-white/5 border border-white/10 rounded-full px-3 py-1.5 hover:bg-lime-400 hover:text-zinc-950 transition shrink-0 cursor-pointer"
                >
                  Copy
                </button>
              </div>

              {PROFILE.email ? (
                <div className="bg-zinc-950 border border-white/10 rounded-2xl p-5 flex items-center gap-4 hover:border-lime-400/30 transition">
                  <div className="w-11 h-11 rounded-xl bg-lime-400/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-lime-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider">Email</p>
                    <a href={`mailto:${PROFILE.email}`} className="font-semibold truncate block">
                      {PROFILE.email}
                    </a>
                    <p className="text-xs text-zinc-500">Direct email</p>
                  </div>
                </div>
              ) : (
                <div className="bg-zinc-950 border border-white/10 rounded-2xl p-5 flex items-center gap-4 hover:border-lime-400/30 transition">
                  <div className="w-11 h-11 rounded-xl bg-lime-400/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-lime-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider">Direct Message</p>
                    <p className="font-semibold truncate">Use the contact form</p>
                    <p className="text-xs text-zinc-500">Saved directly to the portfolio inbox</p>
                  </div>
                </div>
              )}

              <div className="bg-zinc-950 border border-white/10 rounded-2xl p-5 flex items-center gap-4 hover:border-lime-400/30 transition">
                <div className="w-11 h-11 rounded-xl bg-lime-400/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-lime-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">Timezone</p>
                  <p className="font-semibold truncate">{PROFILE.location}</p>
                  <p className="text-xs text-zinc-500">Available for remote collaboration</p>
                </div>
              </div>

              <div className="bg-zinc-950 border border-white/10 rounded-2xl p-5 flex items-center gap-4 hover:border-lime-400/30 transition">
                <div className="w-11 h-11 rounded-xl bg-lime-400/10 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-lime-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">Availability</p>
                  <p className="font-semibold truncate">Open to work</p>
                  <p className="text-xs text-zinc-500">{PROFILE.availability}</p>
                </div>
              </div>

              {/* Build updates signup */}
              <div className="bg-zinc-950 border border-white/10 rounded-2xl p-6">
                <h3 className="font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-lime-400" /> Project Updates
                </h3>
                <p className="text-sm text-zinc-400 mt-1.5">
                  Occasional notes when I ship new releases of DevLab and other open-source builds.
                </p>
                <form onSubmit={submitNewsletter} className="mt-4 flex gap-2">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-lime-400/50 placeholder:text-zinc-600"
                  />
                  <button
                    type="submit"
                    className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold px-5 py-2.5 rounded-full text-sm transition shrink-0 cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
                {newsletterStatus && (
                  <p className="text-xs mt-2 text-lime-400">{newsletterStatus}</p>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={submitContact}
                className="bg-zinc-950 border border-white/10 rounded-3xl p-6 lg:p-8"
              >
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-sm font-semibold block mb-2">Your name *</label>
                    <input
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Jane Smith"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50 focus:ring-2 focus:ring-lime-400/10 placeholder:text-zinc-600"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold block mb-2">Email *</label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="jane@company.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50 focus:ring-2 focus:ring-lime-400/10 placeholder:text-zinc-600"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-sm font-semibold block mb-2">Subject</label>
                    <div className="relative">
                      <select
                        value={contactForm.subject}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, subject: e.target.value })
                        }
                        className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
                      >
                        <option className="bg-zinc-900">Full-time Role</option>
                        <option className="bg-zinc-900">New Project</option>
                        <option className="bg-zinc-900">Freelance / Contract</option>
                        <option className="bg-zinc-900">Open-Source Collaboration</option>
                        <option className="bg-zinc-900">Just saying hi</option>
                      </select>
                      <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold block mb-2">Scope / Budget</label>
                    <div className="relative">
                      <select
                        value={contactForm.budget}
                        onChange={(e) => setContactForm({ ...contactForm, budget: e.target.value })}
                        className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
                      >
                        <option className="bg-zinc-900">Let&apos;s discuss</option>
                        <option className="bg-zinc-900">Salaried / Role</option>
                        <option className="bg-zinc-900">Under $2k</option>
                        <option className="bg-zinc-900">$2k – $5k</option>
                        <option className="bg-zinc-900">$5k – $15k</option>
                        <option className="bg-zinc-900">$15k+</option>
                      </select>
                      <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
                    </div>
                  </div>
                </div>
                <div className="mb-6">
                  <label className="text-sm font-semibold block mb-2">Message *</label>
                  <textarea
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Tell me about the role, project, timeline, or repo you'd like to discuss..."
                    rows={5}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50 focus:ring-2 focus:ring-lime-400/10 placeholder:text-zinc-600 resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={contactStatus === "sending"}
                  className="w-full bg-lime-400 hover:bg-lime-300 disabled:opacity-60 text-zinc-950 font-bold py-4 rounded-full flex items-center justify-center gap-2 transition text-base cursor-pointer"
                >
                  {contactStatus === "sending" ? (
                    <>
                      <span className="w-5 h-5 border-2 border-zinc-950/30 border-t-zinc-950 rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : contactStatus === "sent" ? (
                    <>
                      <Check className="w-5 h-5" /> Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" /> Send Message
                    </>
                  )}
                </button>
                <p className="text-xs text-zinc-500 text-center mt-3 flex items-center justify-center gap-1.5">
                  <Shield className="w-3.5 h-3.5" /> Stored securely in PostgreSQL. No spam.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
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
                  @{PROFILE.handle} · {PROFILE.timezone}
                </p>
              </div>
            </div>
            <nav className="flex flex-wrap justify-center gap-1">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="px-3 py-1.5 text-sm text-zinc-400 hover:text-white transition"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-lime-400/40 transition"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <Link
                href="/admin"
                className="ml-1 text-xs font-mono text-zinc-500 hover:text-lime-400 transition inline-flex items-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" /> Admin
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
            <p>
              © {new Date().getFullYear()} {PROFILE.name} (@{PROFILE.handle}). Built with Next.js,
              TypeScript &amp; PostgreSQL.
            </p>
            <p className="font-mono flex items-center gap-1.5">
              <Braces className="w-3.5 h-3.5" /> Projects sourced from github.com/{PROFILE.handle}
            </p>
          </div>
        </div>
      </footer>

      {/* PROJECT QUICK-OVERVIEW MODAL */}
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

      {/* ENGINEERING NOTE READER MODAL */}
      {selectedNote && (
        <div
          className="fixed inset-0 z-[90] bg-zinc-950/85 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={() => setSelectedNote(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="note-modal-title"
        >
          <div
            className="bg-zinc-900 border border-white/15 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold bg-lime-400/10 text-lime-400 border border-lime-400/25 rounded-full px-3 py-1">
                  {selectedNote.tag}
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  {selectedNote.project} · {selectedNote.date} · {selectedNote.readTime}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNote(null)}
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 shrink-0 cursor-pointer"
                aria-label="Close note"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3
              id="note-modal-title"
              className="text-2xl sm:text-3xl font-black tracking-tight leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {selectedNote.title}
            </h3>
            <p className="text-zinc-400 mt-3 leading-relaxed">{selectedNote.excerpt}</p>

            <div className="mt-7 space-y-6">
              {selectedNote.sections.map((s) => (
                <div key={s.heading}>
                  <h4 className="font-bold text-white flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4 text-lime-400" /> {s.heading}
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">{s.body}</p>
                  {s.code && (
                    <pre className="mt-3 bg-zinc-950 border border-white/10 rounded-2xl p-4 text-xs font-mono text-lime-300/90 overflow-x-auto leading-relaxed">
                      {s.code}
                    </pre>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/projects/${selectedNote.projectSlug}`}
                onClick={() => setSelectedNote(null)}
                className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 transition"
              >
                Explore {selectedNote.project} Overview <ArrowUpRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setSelectedNote(null)}
                className="text-sm text-zinc-400 hover:text-white px-3 py-2 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
