"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCheck,
  Clock,
  ExternalLink,
  Eye,
  FolderGit2,
  GitFork,
  GitPullRequest,
  Heart,
  Inbox,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  RefreshCw,
  ShieldAlert,
  Star,
  Trash2,
  Users,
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
  approved: boolean;
  createdAt: string;
};

export default function AdminPage() {
  const [authState, setAuthState] = useState<
    "checking" | "unconfigured" | "unauthenticated" | "authenticated"
  >("checking");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [tab, setTab] = useState<"messages" | "testimonials" | "projects" | "subscribers">(
    "messages"
  );
  const [messages, setMessages] = useState<Message[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [projectStats, setProjectStats] = useState<Record<string, { likes: number; views: number }>>(
    {}
  );
  const [repos, setRepos] = useState<GitHubRepoSummary[]>([]);
  const [ghSource, setGhSource] = useState<"live" | "snapshot">("snapshot");
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(async (forceGithub = false) => {
    setLoading(true);
    try {
      const [m, s, t, p, g] = await Promise.all([
        fetch("/api/contact").then((r) => (r.ok ? r.json() : { messages: [] })),
        fetch("/api/newsletter").then((r) => (r.ok ? r.json() : { subscribers: [] })),
        fetch("/api/testimonials?all=1").then((r) => (r.ok ? r.json() : { testimonials: [] })),
        fetch("/api/projects").then((r) => (r.ok ? r.json() : { stats: {} })),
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
    fetch("/api/admin/session")
      .then((r) => r.json())
      .then((d) => {
        if (!d?.configured) {
          setAuthState("unconfigured");
        } else if (d?.authenticated) {
          setAuthState("authenticated");
          void loadData(false);
        } else {
          setAuthState("unauthenticated");
        }
      })
      .catch(() => setAuthState("unauthenticated"));
  }, [loadData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSigningIn(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const d = await res.json();
      if (!res.ok) throw new Error(d.error || "Invalid credentials");
      setPassword("");
      setAuthState("authenticated");
      void loadData(false);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/session", { method: "DELETE" });
    setAuthState("unauthenticated");
    setMessages([]);
    setSubscribers([]);
    setTestimonials([]);
  };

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

  const toggleApproval = async (t: Testimonial) => {
    const next = !t.approved;
    setTestimonials((prev) => prev.map((item) => (item.id === t.id ? { ...item, approved: next } : item)));
    await fetch("/api/testimonials", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: t.id, approved: next }),
    });
  };

  const deleteTestimonial = async (id: number) => {
    setTestimonials((prev) => prev.filter((item) => item.id !== id));
    await fetch(`/api/testimonials?id=${id}`, { method: "DELETE" });
  };

  if (authState === "checking") {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-400 flex items-center justify-center">
        <RefreshCw className="w-6 h-6 animate-spin text-lime-400 mr-2.5" /> Checking session...
      </div>
    );
  }

  if (authState === "unconfigured" || authState === "unauthenticated") {
    return (
      <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md bg-zinc-900 border border-white/15 rounded-3xl p-8 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-lime-400/15 border border-lime-400/30 flex items-center justify-center mb-5">
            {authState === "unconfigured" ? (
              <ShieldAlert className="w-6 h-6 text-amber-400" />
            ) : (
              <Lock className="w-6 h-6 text-lime-400" />
            )}
          </div>
          <h1 className="text-2xl font-black tracking-tight">Portfolio Admin Console</h1>
          <p className="text-sm text-zinc-400 mt-1.5">
            Protected inbox &amp; endorsement moderation for @{PROFILE.handle}.
          </p>

          {authState === "unconfigured" ? (
            <div className="mt-6 bg-zinc-950 border border-amber-400/30 rounded-2xl p-4 text-xs font-mono text-amber-200 leading-relaxed">
              Set <code className="text-white font-bold">ADMIN_PASSWORD</code> in your Vercel or
              local <code className="text-white">.env</code> environment variables to unlock admin
              access. Unconfigured consoles remain locked by default to protect PII.
            </div>
          ) : (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-pw" className="text-xs font-mono text-zinc-400 block mb-2">
                  ADMIN_PASSWORD
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    id="admin-pw"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
                  />
                </div>
              </div>
              {authError && <p className="text-xs text-red-400">{authError}</p>}
              <button
                type="submit"
                disabled={signingIn}
                className="w-full bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold py-3 rounded-full text-sm transition cursor-pointer"
              >
                {signingIn ? "Verifying..." : "Sign In"}
              </button>
            </form>
          )}

          <div className="mt-6 pt-4 border-t border-white/10 text-center">
            <Link href="/" className="text-xs text-zinc-400 hover:text-white inline-flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" /> Return to public portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const unread = messages.filter((m) => !m.read).length;
  const pendingTestimonials = testimonials.filter((t) => !t.approved).length;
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
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => loadData(true)}
              className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm hover:bg-white/10 transition cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} /> Sync
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 bg-white/5 hover:bg-red-500/15 border border-white/10 hover:border-red-400/30 text-zinc-300 hover:text-red-300 rounded-full px-4 py-2 text-sm transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 lg:px-8 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { icon: Inbox, label: "Contact messages", value: messages.length, sub: `${unread} unread` },
            {
              icon: Star,
              label: "Endorsements",
              value: testimonials.length,
              sub: `${pendingTestimonials} awaiting approval`,
            },
            { icon: Heart, label: "Project likes", value: totalLikes, sub: `across ${PROJECTS.length} core projects` },
            { icon: Eye, label: "Project views", value: totalViews, sub: `${subscribers.length} subscribers` },
          ].map((s) => (
            <div key={s.label} className="bg-zinc-900 border border-white/10 rounded-2xl p-5">
              <s.icon className="w-5 h-5 text-lime-400 mb-3" />
              <p className="text-3xl font-black">{s.value}</p>
              <p className="text-sm text-zinc-400 mt-1">{s.label}</p>
              <p className="text-xs text-zinc-500">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {(
            [
              { id: "messages", label: `Messages (${messages.length})`, icon: Mail },
              { id: "testimonials", label: `Endorsements (${testimonials.length})`, icon: Star },
              { id: "projects", label: `Projects & GitHub (${repos.length})`, icon: FolderGit2 },
              { id: "subscribers", label: `Subscribers (${subscribers.length})`, icon: Users },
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
            <RefreshCw className="w-8 h-8 mx-auto mb-3 animate-spin" /> Loading data...
          </div>
        ) : tab === "messages" ? (
          messages.length === 0 ? (
            <div className="bg-zinc-900 border border-dashed border-white/10 rounded-3xl p-16 text-center">
              <Inbox className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
              <p className="font-semibold">No messages yet</p>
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
                      Reply via Email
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
        ) : tab === "testimonials" ? (
          testimonials.length === 0 ? (
            <div className="bg-zinc-900 border border-dashed border-white/10 rounded-3xl p-16 text-center">
              <Star className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
              <p className="font-semibold">No endorsements submitted yet</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className={`bg-zinc-900 border rounded-2xl p-5 flex flex-col ${
                    t.approved ? "border-white/10" : "border-amber-400/40"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-1">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span
                      className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full ${
                        t.approved
                          ? "bg-lime-400/15 text-lime-400"
                          : "bg-amber-400/15 text-amber-300"
                      }`}
                    >
                      {t.approved ? "Published" : "Pending Review"}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed flex-1">&ldquo;{t.content}&rdquo;</p>
                  <p className="font-semibold mt-4">{t.name}</p>
                  <p className="text-xs text-zinc-500">
                    {t.role}
                    {t.company ? ` · ${t.company}` : ""} ·{" "}
                    {new Date(t.createdAt).toLocaleDateString()}
                  </p>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleApproval(t)}
                      className="text-xs font-bold bg-lime-400 text-zinc-950 rounded-full px-4 py-1.5 hover:bg-lime-300 transition cursor-pointer"
                    >
                      {t.approved ? "Unpublish" : "Approve & Publish"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteTestimonial(t.id)}
                      className="ml-auto text-xs text-red-400 hover:text-red-300 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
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
        ) : subscribers.length === 0 ? (
          <div className="bg-zinc-900 border border-dashed border-white/10 rounded-3xl p-16 text-center">
            <Users className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
            <p className="font-semibold">No subscribers yet</p>
          </div>
        ) : (
          <div className="bg-zinc-900 border border-white/10 rounded-3xl overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-zinc-500 text-xs uppercase tracking-wider">
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Subscribed</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map((s) => (
                  <tr key={s.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                    <td className="px-5 py-4 font-medium">{s.email}</td>
                    <td className="px-5 py-4 text-zinc-500">
                      {new Date(s.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
