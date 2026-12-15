"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Mail,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { ENGINEERING_NOTES, PROFILE, PROJECTS } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, TwitterIcon, WhatsAppIcon } from "@/components/BrandIcons";

const OPEN_EVENT = "jn-open-command-palette";

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_EVENT));
  }
}

interface PaletteAction {
  id: string;
  group: "Projects" | "Engineering Notes" | "Quick Actions" | "Connect";
  title: string;
  subtitle: string;
  keywords: string;
  icon: typeof FolderGit2;
  onSelect: () => void;
  external?: boolean;
}

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape" && open) {
        e.preventDefault();
        close();
      }
    };
    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_EVENT, onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_EVENT, onCustomOpen);
    };
  }, [open, close]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t);
    };
  }, [open]);

  const actions = useMemo<PaletteAction[]>(() => {
    const copyText = async (id: string, text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedId(id);
        window.setTimeout(() => {
          setCopiedId(null);
          close();
        }, 650);
      } catch {
        close();
      }
    };

    const projectItems: PaletteAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Projects",
      title: p.title,
      subtitle: `${p.category} · ${p.subtitle}`,
      keywords: `${p.tech.join(" ")} ${p.repoName} ${p.description}`,
      icon: FolderGit2,
      onSelect: () => {
        close();
        router.push(`/projects/${p.slug}`);
      },
    }));

    const noteItems: PaletteAction[] = ENGINEERING_NOTES.map((n) => ({
      id: `note-${n.slug}`,
      group: "Engineering Notes",
      title: n.title,
      subtitle: `${n.tag} · ${n.project} (${n.readTime})`,
      keywords: `${n.excerpt} ${n.project}`,
      icon: BookOpen,
      onSelect: () => {
        close();
        router.push(`/notes/${n.slug}`);
      },
    }));

    const quickItems: PaletteAction[] = [
      {
        id: "qa-resume",
        group: "Quick Actions",
        title: "Open Printable Resume / CV",
        subtitle: "View or export PDF at /resume",
        keywords: "cv resume pdf print download experience",
        icon: FileText,
        onSelect: () => {
          close();
          router.push("/resume");
        },
      },
      {
        id: "qa-copy-email",
        group: "Quick Actions",
        title: `Copy Email (${PROFILE.email})`,
        subtitle: "Copy Joseph's direct email to clipboard",
        keywords: "email copy contact gmail",
        icon: Copy,
        onSelect: () => void copyText("qa-copy-email", PROFILE.email),
      },
      {
        id: "qa-contact",
        group: "Quick Actions",
        title: "Send a Direct Message",
        subtitle: "Jump to the portfolio contact form",
        keywords: "hire message contact form",
        icon: Sparkles,
        onSelect: () => {
          close();
          router.push("/#contact");
        },
      },
    ];

    const connectItems: PaletteAction[] = [
      {
        id: "conn-whatsapp",
        group: "Connect",
        title: `Message on WhatsApp (${PROFILE.whatsappDisplay})`,
        subtitle: "Start a direct WhatsApp chat",
        keywords: "whatsapp phone text chat 0795525513",
        icon: WhatsAppIcon as unknown as typeof FolderGit2,
        external: true,
        onSelect: () => {
          window.open(PROFILE.whatsappUrl, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "conn-linkedin",
        group: "Connect",
        title: "LinkedIn Profile",
        subtitle: "linkedin.com/in/joseph-ngige-134a29295",
        keywords: "linkedin social career",
        icon: LinkedinIcon as unknown as typeof FolderGit2,
        external: true,
        onSelect: () => {
          window.open(PROFILE.linkedinUrl, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "conn-github",
        group: "Connect",
        title: `GitHub (@${PROFILE.handle})`,
        subtitle: "Browse all public repositories",
        keywords: "github source code repos talean414",
        icon: GithubIcon as unknown as typeof FolderGit2,
        external: true,
        onSelect: () => {
          window.open(PROFILE.githubUrl, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "conn-x",
        group: "Connect",
        title: `X / Twitter (${PROFILE.twitterHandle})`,
        subtitle: "x.com/Taleangige",
        keywords: "twitter x taleangige",
        icon: TwitterIcon as unknown as typeof FolderGit2,
        external: true,
        onSelect: () => {
          window.open(PROFILE.twitterUrl, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "conn-mailto",
        group: "Connect",
        title: "Compose Email",
        subtitle: `mailto:${PROFILE.email}`,
        keywords: "mailto send email",
        icon: Mail,
        external: true,
        onSelect: () => {
          window.location.href = `mailto:${PROFILE.email}`;
          close();
        },
      },
    ];

    return [...quickItems, ...projectItems, ...noteItems, ...connectItems];
  }, [close, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) setActiveIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[safeIndex]?.onSelect();
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[110] bg-zinc-950/80 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-2xl bg-zinc-900 border border-white/15 rounded-3xl shadow-2xl overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
          <Search className="w-5 h-5 text-lime-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Jump to a project, note, resume, Rust/NestJS stack, or contact..."
            className="flex-1 bg-transparent text-sm sm:text-base text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={close}
            className="text-xs font-mono text-zinc-400 hover:text-white bg-white/5 border border-white/10 rounded-lg px-2 py-1 flex items-center gap-1 cursor-pointer"
          >
            ESC <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2.5">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-zinc-500">
              No matching commands for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === safeIndex;
              const prevGroup = idx > 0 ? filtered[idx - 1].group : null;
              return (
                <div key={item.id}>
                  {item.group !== prevGroup && (
                    <p className="px-3 pt-3 pb-1.5 text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                      {item.group}
                    </p>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.onSelect}
                    className={`w-full text-left px-3.5 py-2.5 rounded-2xl flex items-center gap-3.5 transition cursor-pointer ${
                      isSelected
                        ? "bg-lime-400/15 border border-lime-400/35 text-white"
                        : "border border-transparent text-zinc-300 hover:bg-white/5"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? "bg-lime-400 text-zinc-950"
                          : "bg-zinc-950 border border-white/10 text-lime-400"
                      }`}
                    >
                      {copiedId === item.id ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Icon className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold truncate">
                        {copiedId === item.id ? "Copied to clipboard!" : item.title}
                      </p>
                      <p className="text-xs text-zinc-400 truncate">{item.subtitle}</p>
                    </div>
                    {item.external && (
                      <ArrowUpRight className="w-4 h-4 text-zinc-500 shrink-0" />
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="px-5 py-2.5 border-t border-white/10 bg-zinc-950/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span>↑↓ Navigate · ↵ Open · ESC Close</span>
          <span>@{PROFILE.handle}</span>
        </div>
      </div>
    </div>
  );
}
