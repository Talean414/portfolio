# Joseph Ngige (`@Talean414`) — Engineering Portfolio

Full-stack software engineering portfolio showcasing production multi-branch retail platforms, native Rust & Tauri 2 developer tools, distributed microservices, and technical architecture write-ups.

## Contact & Links

- **Email:** [josephngige411@gmail.com](mailto:josephngige411@gmail.com)
- **GitHub:** [github.com/Talean414](https://github.com/Talean414)
- **LinkedIn:** [linkedin.com/in/joseph-ngige-134a29295](https://www.linkedin.com/in/joseph-ngige-134a29295)
- **X / Twitter:** [x.com/Taleangige](https://x.com/Taleangige)
- **WhatsApp:** `+254 795 525 513` (`0795525513`)

## Architecture & Highlights

- **Next.js 16 App Router + React 19 RSC Architecture:** Fast server-rendered root page with isolated client interactive islands (`HeroTypewriter`, `ProjectsExplorer`, `SkillsExplorer`, `EndorsementsSection`, `ContactSection`, and `CommandPalette` via `⌘K` / `Ctrl+K`).
- **Crisp SVG System Previews & Custom Visuals:** Tailored vector UI/architecture diagrams for **OASIS Platform**, **DevLab**, and **Medbook Queue**, paired with bespoke developer showcase art for **Nexlify** and **StepStyle E-Commerce**.
- **Shareable Case Studies & Deep Dives:**
  - `/projects/[slug]` — Full case studies with architecture breakdowns, language shares, and live GitHub metadata.
  - `/notes/[slug]` — Shareable engineering deep dives (mirror-size retail pairing, PostgreSQL `SQLSTATE 25006` read-only probing, Laravel `lockForUpdate()` concurrency, and Kafka microservices).
  - `/resume` — Clean, ATS-friendly, one-click printable/PDF CV view.
- **Hardened Backend & Admin Moderation:**
  - Resilient lazy Drizzle ORM + PostgreSQL pool (`src/db/index.ts`) that degrades gracefully when `DATABASE_URL` is unconfigured.
  - HMAC-signed `httpOnly` cookie authentication protecting `/admin` and admin API routes (`ADMIN_PASSWORD`).
  - IP rate limiting, honeypot spam protection, and pre-publication moderation for collaborator endorsements.
- **SEO & Social Ready:** `next/font/google` zero-CLS typography, dynamic OpenGraph social cards (`opengraph-image.tsx`), favicon (`icon.tsx`), `sitemap.ts`, `robots.ts`, and `Person` + `SoftwareSourceCode` JSON-LD structured data.

## Local Development

1. Copy `.env.example` to `.env` and configure `DATABASE_URL` and `ADMIN_PASSWORD`:
   ```bash
   cp .env.example .env
   ```
2. Install dependencies and push the Drizzle schema (optional — the app also runs cleanly in memory-fallback mode without PostgreSQL):
   ```bash
   npm install
   npm run db:push
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```
