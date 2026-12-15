import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  FolderGit2,
} from "lucide-react";
import {
  ENGINEERING_NOTES,
  PROFILE,
  getNoteBySlug,
  getProjectBySlug,
} from "@/data/portfolio";
import { GithubIcon } from "@/components/BrandIcons";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ENGINEERING_NOTES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) {
    return { title: "Note Not Found" };
  }
  return {
    title: `${note.title} — Engineering Deep Dive`,
    description: note.excerpt,
  };
}

export default async function EngineeringNotePage({ params }: PageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();

  const relatedProject = getProjectBySlug(note.projectSlug);
  const idx = ENGINEERING_NOTES.findIndex((n) => n.slug === note.slug);
  const prevNote =
    ENGINEERING_NOTES[(idx - 1 + ENGINEERING_NOTES.length) % ENGINEERING_NOTES.length];
  const nextNote = ENGINEERING_NOTES[(idx + 1) % ENGINEERING_NOTES.length];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <header className="sticky top-0 z-40 bg-zinc-950/85 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 py-4 flex items-center justify-between gap-4">
          <Link
            href="/#notes"
            className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-lime-400 transition"
          >
            <ArrowLeft className="w-4 h-4" /> All Engineering Notes
          </Link>
          {relatedProject && (
            <a
              href={relatedProject.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition"
            >
              <GithubIcon className="w-4 h-4 text-lime-400" /> {relatedProject.fullName}
            </a>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 lg:px-8 py-12 lg:py-16">
        <article>
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="text-xs font-bold bg-lime-400 text-zinc-950 rounded-full px-3 py-1">
              {note.tag}
            </span>
            <span className="text-xs font-mono text-zinc-400 bg-white/5 border border-white/10 rounded-full px-3 py-1">
              {note.date}
            </span>
            <span className="text-xs font-mono text-zinc-400 inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-lime-400" /> {note.readTime}
            </span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.08]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {note.title}
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-zinc-300 leading-relaxed">{note.excerpt}</p>

          <div className="mt-6 pb-8 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Image
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                width={40}
                height={40}
                className="w-10 h-10 rounded-xl border border-lime-400/40"
              />
              <div>
                <p className="text-sm font-bold">{PROFILE.name}</p>
                <p className="text-xs text-zinc-400 font-mono">
                  @{PROFILE.handle} · {note.project}
                </p>
              </div>
            </div>
            <Link
              href={`/projects/${note.projectSlug}`}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-lime-400 hover:underline"
            >
              <FolderGit2 className="w-4 h-4" /> Read {note.project} Case Study
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 space-y-10">
            {note.sections.map((section) => (
              <section key={section.heading}>
                <h2
                  className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5 mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <BookOpen className="w-5 h-5 text-lime-400 shrink-0" />
                  {section.heading}
                </h2>
                <p className="text-base text-zinc-300 leading-relaxed">{section.body}</p>
                {section.code && (
                  <pre className="mt-4 bg-zinc-900 border border-white/10 rounded-2xl p-5 text-xs sm:text-sm font-mono text-lime-300 overflow-x-auto leading-relaxed">
                    <code>{section.code}</code>
                  </pre>
                )}
              </section>
            ))}
          </div>
        </article>

        {/* Related project banner */}
        {relatedProject && (
          <div className="mt-14 bg-zinc-900 border border-lime-400/30 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-lime-400 mb-1">
                Source System
              </p>
              <h3 className="text-xl font-bold">{relatedProject.title}</h3>
              <p className="text-sm text-zinc-400 mt-1 max-w-xl">{relatedProject.subtitle}</p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link
                href={`/projects/${relatedProject.slug}`}
                className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-1.5 transition"
              >
                Full Case Study <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={relatedProject.github}
                target="_blank"
                rel="noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/15 font-semibold text-sm px-4 py-2.5 rounded-full inline-flex items-center gap-1.5 transition"
              >
                <GithubIcon className="w-4 h-4" /> GitHub
              </a>
            </div>
          </div>
        )}

        {/* Prev / Next notes */}
        <div className="mt-12 pt-8 border-t border-white/10 grid sm:grid-cols-2 gap-4">
          <Link
            href={`/notes/${prevNote.slug}`}
            className="group bg-zinc-900 border border-white/10 hover:border-lime-400/40 rounded-2xl p-5 transition flex items-center gap-4"
          >
            <ArrowLeft className="w-5 h-5 text-zinc-500 group-hover:text-lime-400 transition shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-mono text-zinc-500">Previous deep dive</p>
              <p className="font-bold text-sm text-white group-hover:text-lime-400 transition truncate">
                {prevNote.title}
              </p>
            </div>
          </Link>
          <Link
            href={`/notes/${nextNote.slug}`}
            className="group bg-zinc-900 border border-white/10 hover:border-lime-400/40 rounded-2xl p-5 transition flex items-center justify-end gap-4 text-right"
          >
            <div className="min-w-0">
              <p className="text-xs font-mono text-zinc-500">Next deep dive</p>
              <p className="font-bold text-sm text-white group-hover:text-lime-400 transition truncate">
                {nextNote.title}
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-zinc-500 group-hover:text-lime-400 transition shrink-0" />
          </Link>
        </div>
      </main>
    </div>
  );
}
