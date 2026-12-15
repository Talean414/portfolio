import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE, PROJECTS, SKILLS } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/BrandIcons";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export const metadata: Metadata = {
  title: "Resume / CV",
  description: `Curriculum Vitae of ${PROFILE.name} (@${PROFILE.handle}) — Full-Stack Software Engineer.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 print:bg-white print:text-zinc-950">
      {/* Top Action Bar (hidden when printing) */}
      <header className="no-print sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-4xl mx-auto px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-lime-400 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="bg-white/5 hover:bg-white/10 border border-white/15 text-sm font-semibold px-4 py-2.5 rounded-full transition"
            >
              Email Joseph
            </a>
            <PrintResumeButton />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-5 py-10 print:py-0 print:px-0">
        <div className="bg-zinc-900 border border-white/10 rounded-3xl p-7 sm:p-12 shadow-2xl print:bg-white print:border-0 print:shadow-none print:p-0">
          {/* Header */}
          <div className="border-b border-white/10 print:border-zinc-300 pb-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <h1
                className="text-3xl sm:text-4xl font-black tracking-tight print:text-zinc-950"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {PROFILE.name}
              </h1>
              <p className="text-base sm:text-lg font-semibold text-lime-400 print:text-zinc-800 mt-1">
                {PROFILE.role}
              </p>
              <p className="text-xs font-mono text-zinc-400 print:text-zinc-600 mt-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> {PROFILE.location} · Open to Remote &amp; Relocation
              </p>
            </div>

            <div className="text-xs sm:text-sm space-y-1.5 md:text-right font-mono text-zinc-300 print:text-zinc-800">
              <p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-lime-400 inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-lime-400 print:text-zinc-700" />
                  {PROFILE.email}
                </a>
              </p>
              <p>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-lime-400 inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-lime-400 print:text-zinc-700" />
                  {PROFILE.whatsappDisplay}
                </a>
              </p>
              <p>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-lime-400 inline-flex items-center gap-1.5"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-lime-400 print:text-zinc-700" />
                  github.com/{PROFILE.handle}
                </a>
              </p>
              <p>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-lime-400 inline-flex items-center gap-1.5"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-lime-400 print:text-zinc-700" />
                  linkedin.com/in/joseph-ngige-134a29295
                </a>
              </p>
              <p>
                <a
                  href={PROFILE.twitterUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-lime-400 inline-flex items-center gap-1.5"
                >
                  <TwitterIcon className="w-3.5 h-3.5 text-lime-400 print:text-zinc-700" />
                  x.com/Taleangige
                </a>
              </p>
            </div>
          </div>

          {/* Executive Summary */}
          <section className="mt-6">
            <h2 className="text-xs font-mono uppercase tracking-widest text-lime-400 print:text-zinc-900 font-bold mb-2">
              Engineering Summary
            </h2>
            <p className="text-sm text-zinc-200 print:text-zinc-800 leading-relaxed">
              {PROFILE.bioLead} {PROFILE.bioBody}
            </p>
          </section>

          {/* Technical Stack */}
          <section className="mt-7">
            <h2 className="text-xs font-mono uppercase tracking-widest text-lime-400 print:text-zinc-900 font-bold mb-3">
              Core Technical Skills
            </h2>
            <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              {Object.entries(SKILLS).map(([category, items]) => (
                <div
                  key={category}
                  className="bg-zinc-950/60 border border-white/10 rounded-xl p-3.5 print:bg-transparent print:border-zinc-300"
                >
                  <p className="font-bold text-white print:text-zinc-950 mb-1">{category}</p>
                  <p className="text-zinc-400 print:text-zinc-700 leading-relaxed">
                    {items.map((i) => i.name).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Systems & Engineering Experience */}
          <section className="mt-8">
            <h2 className="text-xs font-mono uppercase tracking-widest text-lime-400 print:text-zinc-900 font-bold mb-4">
              Selected Production Systems &amp; Open-Source Engineering
            </h2>

            <div className="space-y-6">
              {PROJECTS.map((p) => (
                <div
                  key={p.id}
                  className="border-b border-white/5 print:border-zinc-200 pb-5 last:border-0 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white print:text-zinc-950 inline-flex items-center gap-2">
                        {p.title}
                        <span className="text-xs font-normal text-zinc-400 print:text-zinc-600">
                          — {p.role}
                        </span>
                      </h3>
                      <p className="text-xs sm:text-sm text-lime-400/90 print:text-zinc-700 font-medium">
                        {p.subtitle}
                      </p>
                    </div>
                    <div className="text-xs font-mono text-zinc-400 print:text-zinc-600">
                      {p.period} ·{" "}
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="underline hover:text-lime-400"
                      >
                        {p.fullName}
                      </a>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 print:text-zinc-800 mt-2 leading-relaxed">
                    {p.description}
                  </p>

                  <ul className="mt-2.5 space-y-1 text-xs sm:text-sm text-zinc-400 print:text-zinc-700 list-disc pl-5">
                    {p.highlights.slice(0, 3).map((h) => (
                      <li key={h.title}>
                        <strong className="text-zinc-200 print:text-zinc-900">{h.title}:</strong>{" "}
                        {h.detail}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-2 text-[11px] font-mono text-zinc-500 print:text-zinc-600">
                    <strong>Metrics:</strong>{" "}
                    {p.metrics.map((m) => `${m.value} ${m.label}`).join(" · ")} |{" "}
                    <strong>Stack:</strong> {p.tech.slice(0, 10).join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Footer callout */}
          <div className="no-print mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-400">
            <span>
              Interactive architecture breakdowns &amp; engineering notes available on the live portfolio.
            </span>
            <Link
              href="/#projects"
              className="text-lime-400 font-semibold inline-flex items-center gap-1 hover:underline"
            >
              Explore Interactive Case Studies <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
