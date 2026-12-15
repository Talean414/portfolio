import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/jetbrains-mono";
import { PROFILE, PROJECTS, SITE_URL } from "@/data/portfolio";
import { CommandPalette } from "@/components/CommandPalette";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} (@${PROFILE.handle}) — Full-Stack Software Engineer`,
    template: `%s | ${PROFILE.name} (@${PROFILE.handle})`,
  },
  description:
    "Engineering portfolio of Joseph Ngige (@Talean414) — full-stack software engineer building production retail platforms, native Rust & Tauri 2 developer tools, and distributed microservices with TypeScript, NestJS, React, Next.js, Laravel, and PostgreSQL.",
  keywords: [
    "Joseph Ngige",
    "Talean414",
    "Full-Stack Software Engineer",
    "Rust Developer",
    "TypeScript Engineer",
    "NestJS",
    "Tauri 2",
    "Next.js",
    "Software Engineer Kenya",
    "OASIS Platform",
    "DevLab",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: `${PROFILE.name} — Engineering Portfolio`,
    title: `${PROFILE.name} (@${PROFILE.handle}) — Full-Stack Software Engineer`,
    description:
      "Explore OASIS Platform (7 NestJS services & mobile POS), DevLab (Tauri 2 + Rust control plane), Nexlify, Medbook Queue, and engineering deep dives.",
  },
  twitter: {
    card: "summary_large_image",
    creator: PROFILE.twitterHandle,
    title: `${PROFILE.name} (@${PROFILE.handle}) — Full-Stack Software Engineer`,
    description:
      "Full-Stack Software Engineer building with TypeScript, NestJS, Rust, Tauri 2, React/Next.js, Laravel & PostgreSQL.",
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    alternateName: PROFILE.handle,
    jobTitle: PROFILE.role,
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.whatsappDisplay,
    url: SITE_URL,
    sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl, PROFILE.twitterUrl].filter(Boolean),
    knowsAbout: [
      "TypeScript",
      "Rust",
      "NestJS",
      "Next.js",
      "React",
      "React Native",
      "Tauri",
      "PostgreSQL",
      "PHP",
      "Laravel",
      "Angular",
      "Microservices",
    ],
    makesOffer: PROJECTS.map((p) => ({
      "@type": "SoftwareSourceCode",
      name: p.title,
      codeRepository: p.github,
      programmingLanguage: p.languages.map((l) => l.name),
      description: p.description,
    })),
  };

  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-50 antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <CommandPalette />
      </body>
    </html>
  );
}
