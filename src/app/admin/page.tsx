"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Mail,
  Users,
  Heart,
  Eye,
  RefreshCw,
  ArrowLeft,
  Inbox,
  CheckCheck,
  Clock,
  Star,
  FolderGit2,
  ExternalLink,
  GitFork,
  GitPullRequest,
} from "lucide-react";
import { PROFILE, PROJECTS, type GitHubRepoSummary } from "@/data/portfolio";
import { GithubIcon } from "@/components/BrandIcons";

type Message = {
  id: number;
  name: string;
  email: string;
  subject: string;
  budget: string | null;
  message: string;
  read: boolean;
  createdAt: string;
};
type Subscriber = { id: number; email: string; name: string | null; createdAt: string };
type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string | null;
  content: string;
  rating: number;
  createdAt: string;
};

export default function AdminPage() {
  const [tab, setTab] = useState<"messages" | "projects" | "subscribers" | "testimonials">("messages");
  const [messages, setMessages] = useState<Message[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [projectStats, setProjectStats] = useState<Record<string, { likes: number; views: number }>>({});
  const [repos, setRepos] = useState<GitHubRepoSummary[]>([]);
  const [ghSource, setGhSource] = useState<"live" | "snapshot">("snapshot");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (forceGithub = false, showSpinner = true) => {
    if (showSpinner) setLoading(true);
    try {
      const [m, s, t, p, g] = await Promise.all([
        fetch("/api/contact").then((r) => r.json()).catch(() => ({ messages: [] })),
        fetch("/api/newsletter").then((r) => r.json()).catch(() => ({ subscribers: [] })),
        fetch("/api/testimonials").then((r) => r.json()).catch(() => ({ testimonials: [] })),
        fetch("/api/projects").then((r) => r.json()).catch(() => ({ stats: {} })),
        fetch(forceGithub ? "/api/github?refresh=1" : "/api/github")
          .then((r) => r.json())
          .catch(() => ({ repos: [], source: "snapshot" })),
      ]);
      setMessages(m.messages || []);
      setSubscribers(s.subscribers || []);
      setTestimonials(t.testimonials || []);
      setProjectStats(p.stats || {});
      setRepos(g.repos || []);
      if (g.source === "live" || g.source === "snapshot") setGhSource(g.source);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch("/api/contact").then((r) => r.json()).catch(() => ({ messages: [] })),
      fetch("/api/newsletter").then((r) => r.json()).catch(() => ({ subscribers: [] })),
      fetch("/api/testimonials").then((r) => r.json()).catch(() => ({ testimonials: [] })),
      fetch("/api/projects").then((r) => r.json()).catch(() => ({ stats: {} })),
      fetch("/api/github").then((r) => r.json()).catch(() => ({ repos: [], source: "snapshot" })),
    ]).then(([m, s, t, p, g]) => {
      if (!active) return;
      setMessages(m.messages || []);
      setSubscribers(s.subscribers || []);
      setTestimonials(t.testimonials || []);
      setProjectStats(p.stats || {});
      setRepos(g.repos || []);
      if (g.source === "live" || g.source === "snapshot") setGhSource(g.source);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleRead = async (msg: Message) => {
    const next = !msg.read;
    setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, read: next } : m)));
    try {
      await fetch("/api/contact", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: msg.id, read: next }),
      });
    } catch {
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, read: msg.read } : m)));
    }
  };

  const unread = messages.filter((m) => !m.read).length;
  const statValues = Object.values(projectStats);
  const totalLikes = statValues.reduce((a, b) => a + b.likes, 0);
  const totalViews = statValues.reduce((a, b) => a + b.views, 0);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <header className="border-b border-white/10 bg-zinc-950/80 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition shrink-0"
            >
              <ArrowLeft className="w-4 h-4" /> Back to site
            </Link>
            <span className="h-6 w-px bg-white/10 hidden sm:block" />
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-lime-400 text-zinc-950 flex items-center justify-center font-black text-xs shrink-0">
                {PROFILE.initials}
              </div>
              <span className="font-bold truncate">Admin · @{PROFILE.handle}</span>
              <span className="hidden md:inline text-xs font-mono bg-lime-400/15 text-lime-400 border border-lime-400/30 rounded-full px-2 py-0.5">
                live data
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => load(true)}
            className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm hover:bg-white/10 transition cursor-pointer shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} /> Sync
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { icon: Inbox, label: "Contact messages", value: messages.length, sub: `${unread} unread` },
            { icon: Users, label: "Newsletter subs", value: subscribers.length, sub: "saved in PostgreSQL" },
            { icon: Heart, label: "Project likes", value: totalLikes, sub: `across ${PROJECTS.length} core projects` },
            { icon: Eye, label: "Project views", value: totalViews, sub: "overview opens" },
          ].map((s) => (
            <div key={s.label} className="bg-zinc-900 border border-white/10 rounded-2xl p-5">
              <s.icon className="w-5 h-5 text-lime-400 mb-3" />
              <p className="text-3xl font-black">{s.value}</p>
              <p className="text-sm text-zinc-400 mt-1">{s.label}</p>
              <p className="text-xs text-zinc-500">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {(
            [
              { id: "messages", label: `Messages (${messages.length})`, icon: Mail },
              { id: "projects", label: `Projects & GitHub (${repos.length || PROFILE.stats.publicRepos})`, icon: FolderGit2 },
              { id: "subscribers", label: `Subscribers (${subscribers.length})`, icon: Users },
              { id: "testimonials", label: `Testimonials (${testimonials.length})`, icon: Star },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition cursor-pointer ${
                tab === t.id
                  ? "bg-lime-400 text-zinc-950"
                  : "bg-white/5 border border-white/10 text-zinc-300 hover:bg-white/10"
              }`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="bg-zinc-900 border border-white/10 rounded-3xl p-16 text-center text-zinc-500">
            <RefreshCw className="w-8 h-8 mx-auto mb-3 animate-spin" /> Loading live data...
          </div>
        ) : tab === "messages" ? (
          messages.length === 0 ? (
            <div className="bg-zinc-900 border border-dashed border-white/10 rounded-3xl p-16 text-center">
              <Inbox className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
              <p className="font-semibold">No messages yet</p>
              <p className="text-sm text-zinc-500 mt-1">
                When visitors submit the contact form, they&apos;ll appear here immediately.
              </p>
              <Link
                href="/#contact"
                className="inline-block mt-4 text-lime-400 text-sm font-semibold hover:underline"
              >
                Try the contact form →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`bg-zinc-900 border rounded-2xl p-5 ${
                    m.read ? "border-white/10" : "border-lime-400/40"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-bold">{m.name}</span>
                    <a href={`mailto:${m.email}`} className="text-sm text-lime-400 hover:underline">
                      {m.email}
                    </a>
                    <span className="text-xs bg-white/5 border border-white/10 rounded-full px-2.5 py-1">
                      {m.subject}
                    </span>
                    {m.budget && (
                      <span className="text-xs bg-white/5 border border-white/10 rounded-full px-2.5 py-1">
                        {m.budget}
                      </span>
                    )}
                    {!m.read && (
                      <span className="text-xs font-bold bg-lime-400 text-zinc-950 rounded-full px-2.5 py-1 flex items-center gap-1">
                        <CheckCheck className="w-3 h-3" /> New
                      </span>
                    )}
                    <span className="ml-auto text-xs text-zinc-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(m.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">
                    {m.message}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(m.subject)}`}
                      className="text-xs font-bold bg-lime-400 text-zinc-950 rounded-full px-4 py-2 hover:bg-lime-300 transition"
                    >
                      Reply
                    </a>
                    <button
                      type="button"
                      onClick={() => toggleRead(m)}
                      className="text-xs font-semibold bg-white/5 border border-white/10 rounded-full px-4 py-2 hover:bg-white/10 transition cursor-pointer"
                    >
                      {m.read ? "Mark unread" : "Mark read"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : tab === "projects" ? (
          <div className="space-y-8">
            <div className="bg-zinc-900 border border-white/10 rounded-3xl overflow-x-auto">
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
                <h2 className="font-bold">Featured Portfolio Projects (PostgreSQL Engagement)</h2>
                <span className="text-xs font-mono text-zinc-500">{PROJECTS.length} active</span>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-left text-zinc-500 text-xs uppercase tracking-wider">
                    <th className="px-5 py-3.5">Project</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Likes</th>
                    <th className="px-5 py-3.5">Views</th>
                    <th className="px-5 py-3.5 text-right">Links</th>
                  </tr>
                </thead>
                <tbody>
                  {PROJECTS.map((p) => {
                    const st = projectStats[p.id] || { likes: 0, views: 0 };
                    return (
                      <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                        <td className="px-5 py-4">
                          <p className="font-semibold">{p.title}</p>
                          <p className="text-xs font-mono text-zinc-500">{p.fullName}</p>
                        </td>
                        <td className="px-5 py-4 text-zinc-300">{p.category}</td>
                        <td className="px-5 py-4">
                          <span className="text-xs font-mono bg-white/5 border border-white/10 rounded-full px-2.5 py-1">
                            {p.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 font-mono">{st.likes}</td>
                        <td className="px-5 py-4 font-mono">{st.views}</td>
                        <td className="px-5 py-4 text-right whitespace-nowrap">
                          <Link
                            href={`/projects/${p.slug}`}
                            className="text-xs text-lime-400 hover:underline mr-4"
                          >
                            Overview
                          </Link>
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white"
                          >
                            GitHub <ExternalLink className="w-3 h-3" />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="bg-zinc-900 border border-white/10 rounded-3xl overflow-x-auto">
              <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3">
                <h2 className="font-bold flex items-center gap-2">
                  <GithubIcon className="w-4 h-4 text-lime-400" /> All Public Repos — @{PROFILE.handle}
                </h2>
                <span className="text-xs font-mono bg-lime-400/10 text-lime-400 border border-lime-400/25 rounded-full px-2.5 py-0.5">
                  source: {ghSource}
                </span>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-left text-zinc-500 text-xs uppercase tracking-wider">
                    <th className="px-5 py-3.5">Repository</th>
                    <th className="px-5 py-3.5">Language</th>
                    <th className="px-5 py-3.5">Stars / Forks</th>
                    <th className="px-5 py-3.5">Open PRs/Issues</th>
                    <th className="px-5 py-3.5">Last Push</th>
                  </tr>
                </thead>
                <tbody>
                  {repos.map((r) => (
                    <tr key={r.fullName} className="border-b border-white/5 hover:bg-white/[0.02]">
                      <td className="px-5 py-3.5">
                        <a
                          href={r.htmlUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-xs sm:text-sm text-white hover:text-lime-400 inline-flex items-center gap-1.5"
                        >
                          {r.name} <ExternalLink className="w-3 h-3 text-zinc-500" />
                        </a>
                      </td>
                      <td className="px-5 py-3.5 text-zinc-400 text-xs font-mono">
                        {r.language || "—"}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-zinc-300">
                        <span className="inline-flex items-center gap-1 mr-3">
                          <Star className="w-3.5 h-3.5 text-zinc-500" /> {r.stars}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="w-3.5 h-3.5 text-zinc-500" /> {r.forks}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-zinc-300">
                        <span className="inline-flex items-center gap-1">
                          <GitPullRequest className="w-3.5 h-3.5 text-zinc-500" /> {r.openIssues}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-xs font-mono text-zinc-500">
                        {new Date(r.pushedAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : tab === "subscribers" ? (
          subscribers.length === 0 ? (
            <div className="bg-zinc-900 border border-dashed border-white/10 rounded-3xl p-16 text-center">
              <Users className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
              <p className="font-semibold">No subscribers yet</p>
              <p className="text-sm text-zinc-500 mt-1">
                Newsletter signups from the contact section will appear here.
              </p>
            </div>
          ) : (
            <div className="bg-zinc-900 border border-white/10 rounded-3xl overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-left text-zinc-500 text-xs uppercase tracking-wider">
                    <th className="px-5 py-4">Email</th>
                    <th className="px-5 py-4">Name</th>
                    <th className="px-5 py-4">Subscribed</th>
                  </tr>
                </thead>
                <tbody>
                  {subscribers.map((s) => (
                    <tr key={s.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                      <td className="px-5 py-4 font-medium">{s.email}</td>
                      <td className="px-5 py-4 text-zinc-400">{s.name || "—"}</td>
                      <td className="px-5 py-4 text-zinc-500">
                        {new Date(s.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : testimonials.length === 0 ? (
          <div className="bg-zinc-900 border border-dashed border-white/10 rounded-3xl p-16 text-center">
            <Star className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
            <p className="font-semibold">No testimonials yet</p>
            <p className="text-sm text-zinc-500 mt-1">
              Placeholder endorsements were removed. Real testimonials submitted on the site appear here.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-zinc-900 border border-white/10 rounded-2xl p-5">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed">&ldquo;{t.content}&rdquo;</p>
                <p className="font-semibold mt-4">{t.name}</p>
                <p className="text-xs text-zinc-500">
                  {t.role}
                  {t.company ? ` · ${t.company}` : ""} · {new Date(t.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 bg-zinc-900 border border-white/10 rounded-2xl p-5 flex items-center gap-4">
          <FolderGit2 className="w-6 h-6 text-lime-400 shrink-0" />
          <p className="text-sm text-zinc-400">
            Reads live from PostgreSQL via Drizzle ORM for messages, subscribers, testimonials, and
            project engagement, plus <code className="font-mono text-zinc-300">/api/github</code>{" "}
            for <code className="font-mono text-zinc-300">@{PROFILE.handle}</code> repository metadata.
          </p>
        </div>
      </main>
    </div>
  );
}
