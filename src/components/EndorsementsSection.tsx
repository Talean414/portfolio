"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MessageSquarePlus, Plus, Quote, Send, Star } from "lucide-react";

interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  company: string | null;
  content: string;
  rating: number;
}

export function EndorsementsSection() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [testiIndex, setTestiIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    role: "",
    company: "",
    content: "",
    rating: 5,
    website: "",
  });

  useEffect(() => {
    let active = true;
    fetch("/api/testimonials")
      .then((r) => r.json())
      .then((d) => {
        if (active && Array.isArray(d?.testimonials)) {
          setTestimonials(d.testimonials);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const id = window.setInterval(
      () => setTestiIndex((i) => (i + 1) % testimonials.length),
      6500
    );
    return () => window.clearInterval(id);
  }, [testimonials.length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.content.trim()) {
      setStatusMsg("Please enter your name and endorsement.");
      return;
    }
    setSubmitting(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setForm({ name: "", role: "", company: "", content: "", rating: 5, website: "" });
      setShowForm(false);
      setStatusMsg(
        data.message || "Thank you! Your endorsement was submitted and awaits approval."
      );
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Failed to submit endorsement.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!loaded) return null;

  // Compact banner when no approved endorsements exist yet (avoids awkward empty placeholder box)
  if (testimonials.length === 0) {
    return (
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="bg-zinc-900/60 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-lime-400/10 border border-lime-400/25 flex items-center justify-center shrink-0">
                <MessageSquarePlus className="w-5 h-5 text-lime-400" />
              </div>
              <div>
                <h3 className="font-bold text-base sm:text-lg">
                  Collaborated with Joseph on a codebase, retail deployment, or team?
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                  Share a short engineering or stakeholder endorsement (moderated before publishing).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="bg-white/5 hover:bg-white/10 border border-white/15 font-semibold text-sm px-5 py-2.5 rounded-full inline-flex items-center gap-2 transition self-start md:self-auto shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4 text-lime-400" /> Leave an Endorsement
            </button>
          </div>

          {statusMsg && (
            <p className="mt-3 text-sm text-lime-400 font-medium px-2">{statusMsg}</p>
          )}

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-zinc-900 border border-lime-400/30 rounded-3xl p-6 mt-4 animate-fade-up"
            >
              <input
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                className="hidden"
                aria-hidden="true"
              />
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name *"
                  className="bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
                />
                <input
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  placeholder="Role (e.g. Tech Lead, Founder)"
                  className="bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
                />
                <input
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Company / Organization"
                  className="bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
                />
              </div>
              <textarea
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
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
                      onClick={() => setForm({ ...form, rating: n })}
                      className="transition hover:scale-110 cursor-pointer"
                      aria-label={`Rate ${n} stars`}
                    >
                      <Star
                        className={`w-5 h-5 ${
                          n <= form.rating ? "fill-amber-400 text-amber-400" : "text-zinc-600"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="ml-auto bg-lime-400 hover:bg-lime-300 disabled:opacity-60 text-zinc-950 font-bold px-6 py-2.5 rounded-full text-sm inline-flex items-center gap-2 transition cursor-pointer"
                >
                  <Send className="w-4 h-4" /> {submitting ? "Submitting..." : "Submit for Review"}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    );
  }

  return (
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
            onClick={() => setShowForm(!showForm)}
            className="bg-white/5 hover:bg-white/10 border border-white/15 font-semibold px-5 py-2.5 rounded-full inline-flex items-center gap-2 transition self-start lg:self-auto cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Leave an endorsement
          </button>
        </div>

        {statusMsg && <p className="mb-4 text-sm text-lime-400 font-medium">{statusMsg}</p>}

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-zinc-900 border border-lime-400/30 rounded-3xl p-6 mb-8 animate-fade-up"
          >
            <input
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              className="hidden"
              aria-hidden="true"
            />
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name *"
                className="bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
              />
              <input
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                placeholder="Role (e.g. Engineer, Lead)"
                className="bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
              />
              <input
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Company / Team"
                className="bg-zinc-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
              />
            </div>
            <textarea
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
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
                    onClick={() => setForm({ ...form, rating: n })}
                    className="transition hover:scale-110 cursor-pointer"
                    aria-label={`Rate ${n} stars`}
                  >
                    <Star
                      className={`w-5 h-5 ${
                        n <= form.rating ? "fill-amber-400 text-amber-400" : "text-zinc-600"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="ml-auto bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold px-6 py-2.5 rounded-full text-sm inline-flex items-center gap-2 transition cursor-pointer"
              >
                <Send className="w-4 h-4" /> {submitting ? "Submitting..." : "Submit for Review"}
              </button>
            </div>
          </form>
        )}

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
                {testimonials[testiIndex]?.company ? ` · ${testimonials[testiIndex].company}` : ""}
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
    </section>
  );
}
