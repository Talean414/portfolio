"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Mail,
  MapPin,
  Send,
  Shield,
  Sparkles,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, TwitterIcon, WhatsAppIcon } from "@/components/BrandIcons";

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "Full-time Engineering Role",
    budget: "Salaried / Full-time",
    message: "",
    website: "",
  });
  const [contactStatus, setContactStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState<string | null>(null);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");

  const copyValue = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(key);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // ignore
    }
  };

  const submitContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      setContactStatus("error");
      setFeedback("Please fill in your name, email, and message.");
      return;
    }
    setContactStatus("sending");
    setFeedback(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");
      setContactStatus("sent");
      setFeedback(data.message || "Message received! Thanks for reaching out.");
      setContactForm({
        name: "",
        email: "",
        subject: "Full-time Engineering Role",
        budget: "Salaried / Full-time",
        message: "",
        website: "",
      });
      window.setTimeout(() => setContactStatus("idle"), 4500);
    } catch (err) {
      setContactStatus("error");
      setFeedback(
        err instanceof Error
          ? err.message
          : `Could not submit form — email ${PROFILE.email} directly.`
      );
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
    } catch (err) {
      setNewsletterStatus(err instanceof Error ? err.message : "Subscription failed");
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8">
      <div className="lg:col-span-5 space-y-3.5">
        {/* Email */}
        <div className="bg-zinc-950 border border-white/10 rounded-2xl p-4 sm:p-5 flex items-center gap-4 hover:border-lime-400/35 transition">
          <div className="w-11 h-11 rounded-xl bg-lime-400/10 flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5 text-lime-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-zinc-500 uppercase tracking-wider font-mono">
              Direct Email
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="font-semibold text-sm sm:text-base truncate block hover:text-lime-400 transition"
            >
              {PROFILE.email}
            </a>
          </div>
          <button
            type="button"
            onClick={() => copyValue("email", PROFILE.email)}
            className="text-xs font-bold bg-white/5 border border-white/10 rounded-full px-3 py-1.5 hover:bg-lime-400 hover:text-zinc-950 transition shrink-0 inline-flex items-center gap-1 cursor-pointer"
          >
            {copiedField === "email" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3 h-3" />}
            {copiedField === "email" ? "Copied" : "Copy"}
          </button>
        </div>

        {/* WhatsApp */}
        <div className="bg-zinc-950 border border-white/10 rounded-2xl p-4 sm:p-5 flex items-center gap-4 hover:border-lime-400/35 transition">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
            <WhatsAppIcon className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-zinc-500 uppercase tracking-wider font-mono">
              WhatsApp / Text
            </p>
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-sm sm:text-base truncate block hover:text-emerald-400 transition"
            >
              {PROFILE.whatsappDisplay} <span className="text-xs text-zinc-500">({PROFILE.whatsappLocal})</span>
            </a>
          </div>
          <a
            href={PROFILE.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 rounded-full px-3 py-1.5 hover:bg-emerald-400 hover:text-zinc-950 transition shrink-0 inline-flex items-center gap-1"
          >
            Chat <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Socials row: LinkedIn, GitHub, X */}
        <div className="grid grid-cols-3 gap-3">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-zinc-950 border border-white/10 hover:border-lime-400/40 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 transition group"
          >
            <LinkedinIcon className="w-5 h-5 text-sky-400 group-hover:scale-110 transition" />
            <span className="text-xs font-semibold text-zinc-200">LinkedIn</span>
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-zinc-950 border border-white/10 hover:border-lime-400/40 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 transition group"
          >
            <GithubIcon className="w-5 h-5 text-lime-400 group-hover:scale-110 transition" />
            <span className="text-xs font-semibold text-zinc-200">@{PROFILE.handle}</span>
          </a>
          <a
            href={PROFILE.twitterUrl}
            target="_blank"
            rel="noreferrer"
            className="bg-zinc-950 border border-white/10 hover:border-lime-400/40 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 transition group"
          >
            <TwitterIcon className="w-5 h-5 text-zinc-200 group-hover:scale-110 transition" />
            <span className="text-xs font-semibold text-zinc-200">{PROFILE.twitterHandle}</span>
          </a>
        </div>

        {/* Location & Availability */}
        <div className="bg-zinc-950 border border-white/10 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <MapPin className="w-5 h-5 text-lime-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">{PROFILE.location}</p>
              <p className="text-xs text-zinc-500 truncate">{PROFILE.availability}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-lime-400 bg-lime-400/10 border border-lime-400/25 rounded-full px-2.5 py-1 shrink-0">
            <Clock className="w-3 h-3" /> Fast reply
          </span>
        </div>

        {/* Release updates signup */}
        <div className="bg-zinc-950 border border-white/10 rounded-2xl p-5">
          <h3 className="font-bold text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-lime-400" /> Open-Source Release Notes
          </h3>
          <p className="text-xs text-zinc-400 mt-1">
            Occasional updates when new releases of DevLab or architecture write-ups drop.
          </p>
          <form onSubmit={submitNewsletter} className="mt-3.5 flex gap-2">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="you@company.com"
              aria-label="Email for release notes"
              className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-lime-400/50 placeholder:text-zinc-600"
            />
            <button
              type="submit"
              className="bg-lime-400 hover:bg-lime-300 text-zinc-950 font-bold px-4 py-2 rounded-full text-xs sm:text-sm transition shrink-0 cursor-pointer"
            >
              Subscribe
            </button>
          </form>
          {newsletterStatus && <p className="text-xs mt-2 text-lime-400">{newsletterStatus}</p>}
        </div>
      </div>

      {/* Contact Form */}
      <div className="lg:col-span-7">
        <form
          onSubmit={submitContact}
          className="bg-zinc-950 border border-white/10 rounded-3xl p-6 lg:p-8"
        >
          {/* Bot honeypot */}
          <input
            tabIndex={-1}
            autoComplete="off"
            value={contactForm.website}
            onChange={(e) => setContactForm({ ...contactForm, website: e.target.value })}
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="contact-name" className="text-sm font-semibold block mb-2">
                Your name *
              </label>
              <input
                id="contact-name"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                placeholder="Jane Smith"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50 focus:ring-2 focus:ring-lime-400/10 placeholder:text-zinc-600"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="text-sm font-semibold block mb-2">
                Work / Personal Email *
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                placeholder="jane@company.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50 focus:ring-2 focus:ring-lime-400/10 placeholder:text-zinc-600"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="contact-subject" className="text-sm font-semibold block mb-2">
                Inquiry Type
              </label>
              <div className="relative">
                <select
                  id="contact-subject"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                  className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
                >
                  <option className="bg-zinc-900">Full-time Engineering Role</option>
                  <option className="bg-zinc-900">Contract / Consulting Build</option>
                  <option className="bg-zinc-900">Backend / Systems Architecture</option>
                  <option className="bg-zinc-900">Open-Source Collaboration</option>
                  <option className="bg-zinc-900">General Question</option>
                </select>
                <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
              </div>
            </div>
            <div>
              <label htmlFor="contact-budget" className="text-sm font-semibold block mb-2">
                Engagement Scope
              </label>
              <div className="relative">
                <select
                  id="contact-budget"
                  value={contactForm.budget}
                  onChange={(e) => setContactForm({ ...contactForm, budget: e.target.value })}
                  className="w-full appearance-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50"
                >
                  <option className="bg-zinc-900">Salaried / Full-time</option>
                  <option className="bg-zinc-900">Let&apos;s discuss</option>
                  <option className="bg-zinc-900">Scoped Sprint ($2k – $5k)</option>
                  <option className="bg-zinc-900">Product Build ($5k – $15k)</option>
                  <option className="bg-zinc-900">Enterprise / Long-term ($15k+)</option>
                </select>
                <ChevronDown className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="contact-message" className="text-sm font-semibold block mb-2">
              Message *
            </label>
            <textarea
              id="contact-message"
              required
              value={contactForm.message}
              onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
              placeholder="Tell me about the team, engineering role, system requirements, or timeline..."
              rows={5}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-lime-400/50 focus:ring-2 focus:ring-lime-400/10 placeholder:text-zinc-600 resize-none"
            />
          </div>

          {feedback && (
            <div
              className={`mb-4 rounded-2xl px-4 py-3 text-sm border ${
                contactStatus === "error"
                  ? "bg-red-500/10 border-red-400/30 text-red-300"
                  : "bg-lime-400/10 border-lime-400/30 text-lime-300"
              }`}
            >
              {feedback}
            </div>
          )}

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
                <Check className="w-5 h-5" /> Message Received!
              </>
            ) : (
              <>
                <Send className="w-5 h-5" /> Send Message
              </>
            )}
          </button>

          <p className="text-xs text-zinc-500 text-center mt-3 flex items-center justify-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-lime-400" /> Protected against spam · Prefer email?
            Write directly to{" "}
            <a href={`mailto:${PROFILE.email}`} className="text-zinc-300 hover:text-lime-400 underline">
              {PROFILE.email}
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
