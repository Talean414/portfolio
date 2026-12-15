"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Command, FileText, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GithubIcon } from "@/components/BrandIcons";
import { openCommandPalette } from "@/components/CommandPalette";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Timeline", href: "/#timeline" },
  { label: "Notes", href: "/#notes" },
  { label: "Resume", href: "/resume" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-zinc-950/85 backdrop-blur-xl border-b border-white/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between gap-4">
        <Link href="/#top" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-lime-400 text-zinc-950 flex items-center justify-center font-black text-sm tracking-tight group-hover:rotate-6 transition-transform">
            {PROFILE.initials}
          </div>
          <div className="leading-tight">
            <p className="font-bold tracking-tight">{PROFILE.name}</p>
            <p className="text-[11px] text-zinc-400 font-mono">@{PROFILE.handle}</p>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="px-3.5 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 rounded-full transition"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3.5 py-2 transition cursor-pointer"
            title="Open Command Palette (⌘K / Ctrl+K)"
          >
            <Command className="w-3.5 h-3.5 text-lime-400" />
            <span>Search</span>
            <kbd className="text-[10px] bg-zinc-900 border border-white/10 rounded px-1.5 py-0.5 text-zinc-400">
              ⌘K
            </kbd>
          </button>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-3.5 py-2 transition"
          >
            <GithubIcon className="w-4 h-4" /> {PROFILE.handle}
          </a>
          <Link
            href="/#contact"
            className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold text-sm px-5 py-2.5 rounded-full transition inline-flex items-center gap-1.5"
          >
            Hire / Contact <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 text-lime-400"
            aria-label="Open quick search"
          >
            <Command className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 border border-white/10"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-zinc-950/95 backdrop-blur-xl border-t border-white/10 px-5 py-4 space-y-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-zinc-200 hover:bg-white/5 font-medium"
            >
              {l.label}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <Link
              href="/resume"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-zinc-200 font-semibold px-4 py-3 rounded-xl text-sm"
            >
              <FileText className="w-4 h-4 text-lime-400" /> Resume / CV
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="text-center bg-lime-400 text-zinc-950 font-bold px-4 py-3 rounded-xl text-sm"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
