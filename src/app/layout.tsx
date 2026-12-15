import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joseph Ngige (@Talean414) — Full-Stack Developer & Software Engineer",
  description:
    "Portfolio of Joseph Ngige (@Talean414) — full-stack developer and software engineer building with TypeScript, NestJS, Rust, Tauri 2, React, Next.js, React Native, Laravel, Angular, and PostgreSQL. Explore OASIS Platform, DevLab, Nexlify, Medbook Queue, and StepStyle E-Commerce.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-50 antialiased">{children}</body>
    </html>
  );
}
