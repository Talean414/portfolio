export type ProjectCategory =
  | "ERP & POS"
  | "DevTools & AI"
  | "Microservices"
  | "Full-Stack"
  | "E-Commerce";

export interface LanguageShare {
  name: string;
  percent: number;
  color: string;
}

export interface ProjectHighlight {
  title: string;
  detail: string;
}

export interface ArchitectureLayer {
  layer: string;
  tech: string;
  summary: string;
}

export interface ProjectModule {
  name: string;
  kind: string;
  detail: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  repoName: string;
  fullName: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  period: string;
  status: string;
  license: string | null;
  role: string;
  description: string;
  overview: string;
  problem: string;
  approach: string;
  highlights: ProjectHighlight[];
  architecture: ArchitectureLayer[];
  modulesLabel: string;
  modules: ProjectModule[];
  tech: string[];
  languages: LanguageShare[];
  image: string;
  imageCaption: string;
  icon?: string;
  github: string;
  live: string | null;
  liveLabel?: string;
  liveNote?: string;
  featured: boolean;
  flagship?: boolean;
  metrics: { label: string; value: string }[];
  repoMeta: {
    commits: number;
    defaultBranch: string;
    createdAt: string;
    pushedAt: string;
    openPrs?: number;
    note?: string;
  };
}

export interface OtherRepo {
  name: string;
  fullName: string;
  url: string;
  status: "Portfolio" | "Archive" | "Sandbox" | "Reserved";
  language: string | null;
  date: string;
  summary: string;
  details: string;
}

export interface SkillItem {
  name: string;
  tier: "Primary" | "Core" | "Applied";
  detail: string;
  usedIn: { label: string; slug: string }[];
}

export interface TimelineEntry {
  period: string;
  title: string;
  repo: string;
  repoUrl: string;
  projectSlug?: string;
  badge: string;
  current?: boolean;
  summary: string;
  tags: string[];
}

export interface EngineeringNote {
  id: string;
  slug: string;
  title: string;
  tag: string;
  project: string;
  projectSlug: string;
  date: string;
  readTime: string;
  excerpt: string;
  sections: { heading: string; body: string; code?: string }[];
}

export interface GitHubRepoSummary {
  name: string;
  fullName: string;
  htmlUrl: string;
  description: string | null;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  openIssues: number;
  sizeKb: number;
  license: string | null;
  defaultBranch: string;
  createdAt: string;
  pushedAt: string;
  updatedAt: string;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://joseph-ngige.vercel.app";

export const PROFILE = {
  name: "Joseph Ngige",
  initials: "JN",
  handle: "Talean414",
  role: "Full-Stack Developer & Software Engineer",
  githubUrl: "https://github.com/Talean414",
  githubReposUrl: "https://github.com/Talean414?tab=repositories",
  avatarUrl: "/images/github-avatar.svg",
  githubAvatarRemote: "https://avatars.githubusercontent.com/u/186149758?v=4",
  joinedGitHub: "October 2024",
  location: "Kenya · UTC+3 (Remote)",
  timezone: "UTC+3 (EAT)",
  availability: "Open to full-time engineering roles & select builds",
  email: "josephngige411@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/joseph-ngige-134a29295",
  twitterUrl: "https://x.com/Taleangige",
  twitterHandle: "@Taleangige",
  whatsappDisplay: "+254 795 525 513",
  whatsappLocal: "0795525513",
  whatsappUrl:
    "https://wa.me/254795525513?text=Hi%20Joseph%2C%20I%20came%20across%20your%20engineering%20portfolio%20(%40Talean414)%20and%20would%20love%20to%20connect.",
  roles: [
    "Full-Stack Software Engineer",
    "Rust & Tauri 2 Builder",
    "Distributed Backend Engineer",
    "TypeScript & Systems Architect",
  ],
  bioLead:
    "I'm a full-stack software engineer designing and shipping end-to-end systems across multi-branch retail platforms, native Rust desktop tooling, distributed backend microservices, and modern web and mobile apps.",
  bioBody:
    "Across my public repositories on GitHub (@Talean414), I build software where correctness, concurrency, and clear trust boundaries matter — from OASIS Platform (a 7-service NestJS, Next.js 15, and Expo React Native POS/inventory system running multi-branch footwear operations in Kenya) and DevLab (a security-scoped Tauri 2 + Rust developer control plane with 142 Rust unit tests) to Nexlify (an 8-service Kafka/Express monorepo), Medbook Queue (Laravel 13 + Angular 22 with row-level locking), and StepStyle (Next.js 15 + Prisma + Safaricom M-Pesa Daraja).",
  stats: {
    publicRepos: 9,
    coreProjects: 5,
    coreCommits: 340,
    sourceLocK: 99,
    rustTests: 142,
  },
};

/**
 * Aggregated language share across the 5 unique core codebases
 * (OASIS Platform, DevLab app, Nexlify, StepStyle E-Commerce, and Medbook Queue app),
 * deduplicated so bundled sample copies, generated clients, and lockfiles are excluded.
 */
export const OVERALL_LANGUAGES: LanguageShare[] = [
  { name: "TypeScript", percent: 74.4, color: "#38bdf8" },
  { name: "Rust", percent: 15.4, color: "#f97316" },
  { name: "PHP & Blade", percent: 3.1, color: "#a78bfa" },
  { name: "JavaScript", percent: 3.1, color: "#facc15" },
  { name: "CSS / Shell / Docker / Other", percent: 4.0, color: "#a3e635" },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: "oasis-platform",
    slug: "oasis-platform",
    repoName: "oasis-platform",
    fullName: "Talean414/oasis-platform",
    title: "OASIS Platform",
    subtitle: "Multi-Branch Retail Inventory, POS & Employee Management System",
    category: "ERP & POS",
    year: "2026",
    period: "May — Nov 2026",
    status: "Production · Live",
    license: null,
    role: "Creator & Full-Stack Engineer",
    description:
      "A Turborepo + pnpm retail operations platform built for a 3-branch footwear business in Kenya — pairing 7 NestJS microservices and 5 isolated PostgreSQL/Prisma databases with a Next.js 15 admin console, an Expo React Native staff POS app, and a full Grafana/Loki/Prometheus observability stack.",
    overview:
      "OASIS runs day-to-day inventory, pricing, point-of-sale ordering, employee management, and real-time operations across a global warehouse and three physical branches (Kisii, Oyugis, and Boutique). Staff take orders on branch-scoped Android devices in the Oasis Staff app (with no physical cash register required), while admins manage stock receiving, transfers, discounts, exchanges, kiosk locks, delivery zones, audits, and per-branch feature flags from the Next.js admin portal. An in-progress public storefront (apps/web) adds a boutique catalogue, zone-based delivery estimates, and WhatsApp enquiry drafts while keeping public checkout safely disabled until full payment reconciliation is complete.",
    problem:
      "Multi-branch footwear retail has tricky domain invariants: shoes arrive in bulk supplier sacks grouped by size run (e.g. 36–41 and 40–45 with overlapping sizes as separate SKUs), wholesale orders require mirror-size pairing, staff devices must stay scoped to their branch, and client-submitted prices cannot be trusted.",
    approach:
      "Structure the system as a Turborepo + pnpm monorepo with 7 NestJS services behind a single branch-scoping API gateway, 5 dedicated Prisma 7 PostgreSQL schemas (59 models, 55 migrations), fail-closed server-side pricing and pairing rules, live-reloading per-branch feature flags, JWT-authenticated Socket.IO updates, and Dockerized Caddy + Prometheus/Grafana/Loki infrastructure.",
    highlights: [
      {
        title: "Multi-Branch Inventory & Size-Run Engine",
        detail:
          "Models a global warehouse plus 3 branches with multi-run size groups (separate SKU, stock, and retail/wholesale price per group), supplier-sack receiving with even or server-validated custom per-size crack-open splits, transfers, and direct-to-branch intake.",
      },
      {
        title: "Fail-Closed Wholesale Pairing & Pricing",
        detail:
          "Enforces inward mirror-size pairing (e.g. 36↔41, 37↔40, 38↔39, with solo leniency when a mirror size is out of stock) inside order-service before reservation, and computes authoritative prices and cash change server-side.",
      },
      {
        title: "Oasis Staff Mobile POS (React Native / Expo)",
        detail:
          "Branch-scoped Android app (Expo 52) featuring a retail/wholesale order calculator, exchange-only returns, queued orders with NetInfo + MMKV persistence, SecureStore auth, Socket.IO updates, and a PIN-locked shared-device kiosk mode.",
      },
      {
        title: "Live Admin Console & Feature Flags",
        detail:
          "Next.js 15 + React 19 dashboard (Zustand, Socket.IO, JsBarcode) for inventory, employees, order queue, discount approvals, printable receipts, audit logs, reports, carrier/zone CSV imports, and per-branch feature flags that apply without rebuilds.",
      },
      {
        title: "7 NestJS Services & 5 Isolated Schemas",
        detail:
          "Separates api-gateway, auth, employee, inventory, order, realtime (JWT-gated WebSockets), and notification (stubbed) across 5 Prisma 7 PostgreSQL packages totaling 59 models and 55 migrations, plus shared security and utils packages.",
      },
      {
        title: "Docker, Caddy & Full Observability",
        detail:
          "Deployed via Docker Compose behind Cloudflare and Caddy with segmented internal/public networks, GitHub Actions CI/CD, Pino structured logs, and Prometheus, Grafana, Loki, Promtail, plus Postgres, Redis, and Node exporters.",
      },
    ],
    architecture: [
      {
        layer: "Client Applications (apps/*)",
        tech: "Next.js 15 · React 19 · Expo 52 · React Native · Zustand",
        summary:
          "apps/admin (live Vercel operations console), apps/employee (Oasis Staff Android POS with MMKV, NetInfo & kiosk mode), and apps/web (WIP boutique storefront with delivery estimator & WhatsApp drafts).",
      },
      {
        layer: "Edge & API Gateway",
        tech: "Cloudflare · Caddy · NestJS Gateway · JWT · Throttler",
        summary:
          "Single HTTPS entry point enforcing JWT authentication, rate limiting, and branch-level scoping for non-super-admin accounts before proxying to downstream services.",
      },
      {
        layer: "Domain Microservices (services/*)",
        tech: "NestJS · TypeScript · Socket.IO · Zod · Pino · RxJS",
        summary:
          "7 modular services spanning auth, employees, inventory (10 modules incl. pairing, packaging, transfers, reservations), orders (8 modules incl. approvals, exchanges, delivery, checkout), realtime WebSockets, and notification.",
      },
      {
        layer: "Data, CI/CD & Observability",
        tech: "PostgreSQL · Prisma 7 · Redis · Docker · Grafana · Loki · Prometheus",
        summary:
          "5 database-per-service Prisma packages (59 models, 55 migrations), Redis for auth, GitHub Actions ci.yml & deploy.yml, and a dedicated observability Compose stack with Promtail and DB/node exporters.",
      },
    ],
    modulesLabel: "Services, Apps & Shared Packages",
    modules: [
      { name: "apps/admin", kind: "Next.js", detail: "Inventory, employees, order queue, discount approvals, receipts, kiosk, delivery zones, flags & audit" },
      { name: "apps/employee", kind: "Expo RN", detail: "Oasis Staff Android POS: calculator, exchanges, queued orders, history, MMKV & PIN-locked kiosk mode" },
      { name: "apps/web", kind: "Next.js", detail: "WIP boutique storefront: catalogue, local bag, server-priced delivery estimates & WhatsApp drafts" },
      { name: "api-gateway", kind: "NestJS", detail: "Single entry point with JWT/Passport, branch scoping, throttling, Pino logs & Prometheus metrics" },
      { name: "inventory-service", kind: "NestJS", detail: "Products, size groups, packaging/crack-open, pairing, pricing, movements, transfers & reservations (15 models)" },
      { name: "order-service", kind: "NestJS", detail: "Orders, payments, approvals, exchanges, 47-county/zone delivery engine & checkout intents (36 models)" },
      { name: "auth & employee-service", kind: "NestJS", detail: "Staff/admin auth with Redis + branch-scoped employee records (7 Prisma models combined)" },
      { name: "realtime & notification", kind: "NestJS", detail: "JWT-authenticated Socket.IO live updates; notification-service currently holds logger stubs" },
    ],
    tech: [
      "TypeScript",
      "NestJS",
      "Next.js 15",
      "React 19",
      "React Native",
      "Expo 52",
      "PostgreSQL",
      "Prisma 7",
      "Redis",
      "Socket.IO",
      "Turborepo",
      "pnpm",
      "Zustand",
      "MMKV",
      "Docker",
      "Caddy",
      "Prometheus",
      "Grafana",
      "Loki",
      "Zod",
      "GitHub Actions",
    ],
    languages: [
      { name: "TypeScript", percent: 86.7, color: "#38bdf8" },
      { name: "JavaScript", percent: 5.8, color: "#facc15" },
      { name: "CSS", percent: 3.4, color: "#a78bfa" },
      { name: "Shell / Docker / Other", percent: 4.1, color: "#a3e635" },
    ],
    image: "/images/project-oasis.svg",
    imageCaption:
      "System UI & architecture preview of OASIS Admin (multi-branch inventory & EU 36–41 mirror-pairing matrix) alongside the Oasis Staff Android POS.",
    github: "https://github.com/Talean414/oasis-platform",
    live: "https://shopoasis.ke",
    liveLabel: "Live Storefront (shopoasis.ke)",
    liveNote:
      "Public boutique storefront live at shopoasis.ke (powered by api.shopoasis.ke) alongside the staff-authenticated Oasis Admin operations console (oasis-admin-woad.vercel.app).",
    featured: true,
    flagship: true,
    metrics: [
      { label: "Source Code", value: "40.4k LOC" },
      { label: "NestJS Services", value: "7" },
      { label: "Prisma Models", value: "59" },
      { label: "Test Files", value: "40" },
    ],
    repoMeta: {
      commits: 183,
      defaultBranch: "main",
      createdAt: "2026-05-18",
      pushedAt: "2026-11-25",
      note: "428 TypeScript/TSX files (40,420 LOC excluding generated Prisma clients) and 55 migrations across 5 Prisma packages. Admin and backend serve active operations; apps/web public checkout and M-Pesa IPN settlement remain intentionally gated/WIP.",
    },
  },
  {
    id: "devlab",
    slug: "devlab",
    repoName: "devlab",
    fullName: "Talean414/devlab",
    title: "DevLab",
    subtitle: "Native, AI-Assisted Developer Control Plane",
    category: "DevTools & AI",
    year: "2026",
    period: "Sep 2026 — Active",
    status: "v1.77.0 · Active",
    license: "MIT",
    role: "Creator & Maintainer",
    description:
      "A native desktop developer control plane built with Tauri 2, Rust, React 19, Monaco Editor, and xterm.js — unifying scoped code editing, PTY terminals, Git, Docker, SQLite/PostgreSQL, HTTP testing, Tree-Sitter code intelligence, and BYOK multi-provider AI.",
    overview:
      "DevLab brings an engineer's local toolchain into one desktop shell (io.github.talean414.devlab) with strict, Rust-enforced trust boundaries. Every local capability — filesystem I/O, terminal sessions, Git, Docker, databases, outbound HTTP, test execution, and AI streaming — runs through typed Tauri 2 IPC with explicit user confirmation for destructive or mutating actions. Rather than silently writing AI edits or mocking missing features, DevLab stages generated changes as review-only in-memory drafts with inline Monaco diffs and reports unavailable backends honestly.",
    problem:
      "Browser-based AI workspaces cannot safely reach local shells, Docker daemons, or databases without CORS workarounds and weak sandboxing, while many AI coding tools lock users into a single subscription or mutate files without clear review gates.",
    approach:
      "Pair a fast React 19 + Monaco + xterm.js renderer with 24 focused Rust backend modules behind restricted Tauri 2 capabilities, OS-native credential storage (keyring + zeroize), bounded I/O budgets, compiled-in Tree-Sitter grammars, and bring-your-own-key (BYOK) provider routing including offline loopback Ollama.",
    highlights: [
      {
        title: "Scoped Workspace & Reviewed AI Drafts",
        detail:
          "Workspaces open only via the native folder picker; Rust holds the canonical root, blocks path traversal and symlinks, watches changes via notify, checks content revisions against silent overwrites, and stages AI outputs in memory with inline Monaco diff review and audit logs.",
      },
      {
        title: "Multi-Provider BYOK AI & Native Streaming",
        detail:
          "Supports Google Gemini, local loopback-only Ollama (with model health, VRAM, and context-window probes), DeepSeek, OpenAI, Anthropic, and custom OpenAI-compatible endpoints — with per-task routing, Rust SSE/NDJSON streaming, cancellation, and OS keychain storage.",
      },
      {
        title: "Tree-Sitter Code Map & Hybrid Search",
        detail:
          "Compiles Tree-Sitter 0.25 grammars (TS, JS, Rust, Python, Go) directly into the binary for symbol outlines, workspace code maps ranked by damped PageRank, dependency graphs, Mermaid architecture summaries, in-memory SQLite FTS5 (BM25) search, and local Ollama embedding hybrid search (RRF).",
      },
      {
        title: "Safe-by-Default SQLite & PostgreSQL",
        detail:
          "Bundled rusqlite enforces read-only defaults, timeouts, and row/byte caps. Native PostgreSQL uses explicit TLS policy (verify-full or disable) and probes every statement in a read-only transaction (SQLSTATE 25006) so the server itself classifies mutations before separate confirmation.",
      },
      {
        title: "Native PTY, Git, Docker & HTTP Client",
        detail:
          "Multi-session PTY terminal (portable-pty + xterm.js), native Git with hooks disabled and confirmed fetch/FF-pull/non-force push, bounded Docker CLI/daemon inspection with loopback-only port creation, and a Rust HTTP/1.1 API client unaffected by browser CORS.",
      },
      {
        title: "Test Runner & Self-Repair Loop",
        detail:
          "Discovers npm, Cargo, Go, and pytest profiles and runs them without a shell under a 60-second timeout. Failing test output feeds reviewed single-file repair drafts and spec-first Project Builder task DAG batches.",
      },
    ],
    architecture: [
      {
        layer: "Desktop Renderer",
        tech: "React 19 · TypeScript · Vite 7 · Tailwind v4",
        summary:
          "21 workspace panels (Editor, Agent, Builder, Terminal, Git, Docker, Database, API, Healer, Canvas, Vision, Migrate, CI/CD, Deploy, Preview, LiveShare, and more) powered by Monaco Editor and xterm.js.",
      },
      {
        layer: "IPC & Security Boundary",
        tech: "Tauri 2 · CSP · OS Keyring · zeroize",
        summary:
          "Typed Rust-to-React commands, restricted main-window capabilities, strict CSP, and presence-only credential metadata backed by macOS Keychain, Windows Credential Manager, or Linux Secret Service.",
      },
      {
        layer: "Context & AI Engine",
        tech: "Tree-Sitter 0.25 · SQLite FTS5 · Ollama · SSE",
        summary:
          "In-memory lexical + vector hybrid search, PageRank-weighted symbol maps, module dependency graphs, and up to 8 concurrent bounded Rust streaming connections with per-stream cancellation.",
      },
      {
        layer: "Native Toolchain Core",
        tech: "Rust 2021 · portable-pty · rusqlite · postgres",
        summary:
          "24 Rust source modules handling canonical workspace I/O, PTY streaming, Git/Docker subprocesses, TLS-verified PostgreSQL and HTTP/1.1, shell-free test execution, and bounded audit trails.",
      },
    ],
    modulesLabel: "Key Rust Backend Modules (src-tauri/src)",
    modules: [
      { name: "workspace.rs", kind: "Rust", detail: "Canonical root scoping, symlink blocking, notify watcher, revision-checked writes" },
      { name: "postgres.rs & database.rs", kind: "Rust", detail: "TLS PostgreSQL with SQLSTATE 25006 probe transactions & bounded bundled SQLite" },
      { name: "code_outline / map / graph / rank.rs", kind: "Rust", detail: "Tree-Sitter parsing for 5 languages, import resolution, damped PageRank & module graphs" },
      { name: "search_index.rs", kind: "Rust", detail: "In-memory SQLite FTS5 (BM25) + Ollama local embeddings with reciprocal-rank fusion" },
      { name: "ai_providers / ai_stream / ollama.rs", kind: "Rust", detail: "Multi-provider BYOK adapters, SSE/NDJSON streaming, and loopback model health probes" },
      { name: "terminal.rs & git.rs", kind: "Rust", detail: "Multi-session PTY byte streaming and hook-disabled Git operations with OS-stored tokens" },
      { name: "docker.rs & http.rs", kind: "Rust", detail: "Constrained Docker CLI lifecycle/stats/logs and CORS-free verified HTTP/1.1 client" },
      { name: "test_runner.rs & audit.rs", kind: "Rust", detail: "Shell-free npm/Cargo/Go/pytest runner (60s cap) and bounded test/repair audit trail" },
    ],
    tech: [
      "Tauri 2",
      "Rust",
      "TypeScript",
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Monaco Editor",
      "xterm.js",
      "Tree-Sitter",
      "PostgreSQL",
      "SQLite FTS5",
      "Docker",
      "Ollama / Gemini / OpenAI / Anthropic",
    ],
    languages: [
      { name: "TypeScript", percent: 60.6, color: "#38bdf8" },
      { name: "Rust", percent: 39.3, color: "#f97316" },
      { name: "CSS / HTML", percent: 0.1, color: "#a3e635" },
    ],
    image: "/images/project-devlab.svg",
    imageCaption:
      "Desktop shell preview of DevLab v1.77.0 showing Tree-Sitter PageRank code map, staged Monaco AI diff review, SQLSTATE 25006 PostgreSQL guard, and Cargo test runner.",
    icon: "/images/devlab-icon.svg",
    github: "https://github.com/Talean414/devlab",
    live: null,
    featured: true,
    flagship: true,
    metrics: [
      { label: "Source Code", value: "41.6k LOC" },
      { label: "Rust Modules", value: "24" },
      { label: "UI Panels", value: "21" },
      { label: "Rust Unit Tests", value: "142" },
    ],
    repoMeta: {
      commits: 103,
      defaultBranch: "main",
      createdAt: "2026-09-15",
      pushedAt: "2026-09-29",
      openPrs: 2,
      note: "Main branch is at v1.77.0 (22.5k TS/TSX + 19.1k Rust LOC in devlab/). Two open PRs (#4 and #5) track Phases 9Q–10C up to v1.86.0.",
    },
  },
  {
    id: "nexlify",
    slug: "nexlify",
    repoName: "Nexlify",
    fullName: "Talean414/Nexlify",
    title: "Nexlify",
    subtitle: "Multi-Role Delivery & Marketplace Microservices Monorepo",
    category: "Microservices",
    year: "2025",
    period: "Jun — Oct 2025",
    status: "Monorepo · Architecture",
    license: null,
    role: "Full-Stack & Backend Engineer",
    description:
      "An on-demand delivery and marketplace platform organized as a pnpm monorepo with 8 TypeScript/Express microservices, 3 client apps, PostgreSQL + Knex, Kafka events, multi-channel notifications, and Nginx/APISIX gateway configs.",
    overview:
      "Nexlify (\"Revolutionizing deliveries, one tap at a time\") is a distributed platform connecting customers, vendors, couriers, and admins. Structured under pnpm workspaces (apps/*, services/*, shared), it splits authentication, catalog, vendor onboarding, orders, courier dispatch, location tracking, and notifications into independently deployable Express + TypeScript services backed by PostgreSQL, Redis, Kafka, and Docker Compose.",
    problem:
      "On-demand delivery platforms combine very different workloads — stateful order and inventory mutations, high-frequency courier location updates, role-scoped auth, and asynchronous SMS/email/push alerts — that quickly couple together inside a single monolith.",
    approach:
      "Decompose the domain into 8 focused services sharing JWT auth, logging, and messaging utilities via a workspace package, fronted by an Nginx reverse proxy with an Express fallback gateway (plus APISIX and Gloo Edge configs), and instrumented with Prometheus and OpenTelemetry.",
    highlights: [
      {
        title: "8 Domain Microservices + Shared Package",
        detail:
          "Separates api-gateway, auth, order, product, vendor, courier, location, and notification services, reusing shared JWT middleware, Winston logging, email/SMS helpers, and UI theme primitives.",
      },
      {
        title: "Auth, 2FA, Google OAuth & RBAC",
        detail:
          "Supports signup/login, 6-digit 2FA verification, refresh tokens, device tracking, logout-all, password resets, Passport Google OAuth 2.0, and customer/vendor/courier/admin role checks.",
      },
      {
        title: "Marketplace, Dispatch & Live Tracking",
        detail:
          "Vendor application/approval flows, product CRUD with publish/unpublish and stock adjustments, order lifecycle transitions (action, assign, delivered), courier onboarding, and location push/history APIs.",
      },
      {
        title: "Event-Driven Multi-Channel Alerts",
        detail:
          "Kafka (kafkajs) producers/consumers and Redis-backed, rate-limited notification routes delivering email (Nodemailer), SMS (Africa's Talking), and push notifications (Firebase Admin).",
      },
      {
        title: "Gateway, Caching & Observability",
        detail:
          "Docker Compose stack pairing Nginx (proxy caching + keepalive upstreams), an Express fallback proxy, Redis 7, and Prometheus, plus OpenTelemetry tracing and APISIX / Gloo Edge / Render configs.",
      },
      {
        title: "Multilingual Web & Mobile Clients",
        detail:
          "Next.js 15 + React 19 customer-web app configured with next-intl in English, French, and Arabic (en, fr, ar), alongside a React Native customer-mobile scaffold and a pwa-shell workspace.",
      },
    ],
    architecture: [
      {
        layer: "Client Workspaces (apps/*)",
        tech: "Next.js 15 · React 19 · next-intl · React Native",
        summary:
          "customer-web (auth, 2FA, dashboard, EN/FR/AR i18n), customer-mobile (Home & Orders screens with navigator), and pwa-shell (service worker scaffold).",
      },
      {
        layer: "Edge & API Gateway",
        tech: "Nginx · Express Proxy · APISIX · Gloo Edge",
        summary:
          "Reverse-proxy routing with proxy caching, JWT-aware fallback proxy service (http-proxy-middleware + Redis), and declarative APISIX/Gloo Edge route configs.",
      },
      {
        layer: "Core Services (services/*)",
        tech: "Node.js · Express · TypeScript · Zod · Socket.IO",
        summary:
          "8 modular services covering auth, vendors, products, orders, couriers, locations, notifications, and gateway routing, coordinated by a shared pnpm workspace.",
      },
      {
        layer: "Data, Events & Telemetry",
        tech: "PostgreSQL · Knex · Redis 7 · Kafka · Prometheus · OTel",
        summary:
          "15 Knex SQL migrations across service databases, Kafka event streaming for courier and notification workflows, Prometheus scraping, and OpenTelemetry tracing.",
      },
    ],
    modulesLabel: "Monorepo Services & Client Apps",
    modules: [
      { name: "auth-service", kind: "Service", detail: "JWT + refresh tokens, 2FA codes, user devices, password reset, Google OAuth, 7 migrations" },
      { name: "order-service", kind: "Service", detail: "Order creation, state actions, courier assignment, and delivery completion endpoints" },
      { name: "product-service", kind: "Service", detail: "Catalog CRUD, publish/unpublish toggles, stock adjustment, and indexed product schema" },
      { name: "vendor-service", kind: "Service", detail: "Vendor onboarding applications, directory lookup, and approval status updates" },
      { name: "courier-service", kind: "Service", detail: "Courier apply/approve, order assignment, location updates, Kafka, Socket.IO & OTel" },
      { name: "location-service", kind: "Service", detail: "Courier coordinate ingestion, real-time PATCH updates, and historical position queries" },
      { name: "notification-service", kind: "Service", detail: "Rate-limited Email (Nodemailer), SMS (Africa's Talking), Push (Firebase) & Kafka events" },
      { name: "customer-web / mobile / pwa", kind: "Apps", detail: "Next.js 15 (EN/FR/AR i18n), React Native navigation scaffold, and PWA shell" },
    ],
    tech: [
      "TypeScript",
      "Node.js",
      "Express",
      "Next.js 15",
      "React 19",
      "React Native",
      "PostgreSQL",
      "Knex.js",
      "Redis",
      "Kafka",
      "Socket.IO",
      "Docker",
      "Nginx",
      "Apache APISIX",
      "Prometheus",
      "OpenTelemetry",
      "Firebase Admin",
      "Africa's Talking",
      "next-intl",
      "Zod",
    ],
    languages: [
      { name: "TypeScript", percent: 93.6, color: "#38bdf8" },
      { name: "JavaScript", percent: 5.5, color: "#facc15" },
      { name: "Dockerfile", percent: 0.5, color: "#22d3ee" },
      { name: "CSS", percent: 0.4, color: "#a78bfa" },
    ],
    image: "/images/project-nexlify.png",
    imageCaption:
      "Tailored developer architecture visualization of Nexlify's API gateway, Kafka telemetry pipelines, 8 microservices, and mobile courier dispatch.",
    github: "https://github.com/Talean414/Nexlify",
    live: null,
    featured: true,
    metrics: [
      { label: "Services", value: "8" },
      { label: "Client Apps", value: "3" },
      { label: "Migrations", value: "15" },
      { label: "Source Code", value: "8.9k LOC" },
    ],
    repoMeta: {
      commits: 22,
      defaultBranch: "main",
      createdAt: "2025-06-25",
      pushedAt: "2025-10-20",
      note: "157 TS/TSX/JS source files across apps/, services/, shared/, and gateway/, managed with pnpm workspaces.",
    },
  },
  {
    id: "medbook-queue",
    slug: "medbook-queue",
    repoName: "medbook-queue",
    fullName: "Talean414/medbook-queue",
    title: "Medbook Queue",
    subtitle: "Priority-Escalating Queue Management System",
    category: "Full-Stack",
    year: "2026",
    period: "Aug — Sep 2026",
    status: "Complete · Tested",
    license: null,
    role: "Full-Stack Developer",
    description:
      "A full-stack clinic and customer service queue manager pairing a Laravel 13 (PHP 8.3) REST API with an Angular 22 standalone SPA — featuring automatic wait-time priority escalation and pessimistic row-locked state transitions.",
    overview:
      "Medbook Queue organizes, prioritizes, and tracks waiting customers in real time without letting lower-priority visitors starve. A dedicated Laravel QueueService computes each waiting customer's effective priority dynamically from their original arrival timestamp, while QueueController guards every lifecycle transition inside a database transaction with pessimistic locking so two staff members can never pull two customers into consultation simultaneously.",
    problem:
      "Strict FIFO queues delay urgent cases, while naive static-priority queues starve normal-priority visitors indefinitely. Concurrent front-desk updates can also violate single-counter invariants.",
    approach:
      "Encode deterministic, time-based escalation rules and 3-level tie-breaking in an injectable-clock service, enforce a strict 4-state transition map inside DB::transaction with lockForUpdate(), validate inputs via Form Requests and DB enums, and verify the rules with PHPUnit feature tests.",
    highlights: [
      {
        title: "Automatic Priority Escalation",
        detail:
          "Elapsed wait time runs continuously from original_arrival_time without resetting: Normal escalates to Priority at 60 min and Emergency at 90 min; Priority escalates to Emergency at 45 min.",
      },
      {
        title: "Deterministic 3-Tier Tie-Breaking",
        detail:
          "Orders waiting customers by effective_priority weight (Emergency → Priority → Normal), then earliest original_arrival_time, then ascending database ID as the final tie-breaker.",
      },
      {
        title: "Transactional Row-Level Locking",
        detail:
          "Wraps status updates in DB::transaction with lockForUpdate() on both the target customer and any active 'Being Served' row, returning HTTP 422 if another customer is already being served.",
      },
      {
        title: "Strict 4-State Lifecycle Machine",
        detail:
          "Enforces valid transitions at the API layer and enum constraints in the schema: Waiting → Being Served / Cancelled, Being Served → Completed / Waiting; Completed and Cancelled are terminal.",
      },
      {
        title: "Injectable Clock & PHPUnit Suite",
        detail:
          "QueueService::getOrderedQueue accepts an optional Carbon timestamp for deterministic testing. QueueBusinessRulesTest covers escalation ordering, single-active-customer locking, and invalid transitions.",
      },
      {
        title: "Angular Standalone SPA & Laravel Sail",
        detail:
          "Reactive-forms Angular frontend with RxJS QueueService for intake, calling next, and completing visits, paired with a Dockerized Laravel Sail compose.yaml (MySQL 8.4, Redis, Meilisearch, Mailpit, Selenium).",
      },
    ],
    architecture: [
      {
        layer: "Frontend SPA",
        tech: "Angular 22 · TypeScript · RxJS · Reactive Forms",
        summary:
          "Standalone Angular application consuming the REST API to add customers, inspect prioritized queues, call the next customer, complete/cancel visits, and surface 422 errors.",
      },
      {
        layer: "REST API & Validation",
        tech: "Laravel 13 · PHP 8.3 · Form Requests",
        summary:
          "CORS-configured /api/queue routes backed by StoreCustomerRequest, UpdateCustomerStatusRequest, and QueueController.",
      },
      {
        layer: "Domain & Concurrency Layer",
        tech: "QueueService · Carbon · DB::transaction",
        summary:
          "Pure escalation & sorting logic decoupled from HTTP, plus lockForUpdate() pessimistic locking and explicit state-transition guards.",
      },
      {
        layer: "Persistence & Local Stack",
        tech: "MySQL 8.4 / PostgreSQL / SQLite · Laravel Sail",
        summary:
          "Database-level enum columns for original_priority and status, compatible with MySQL, PostgreSQL, or SQLite, with Docker Compose via Sail.",
      },
    ],
    modulesLabel: "API Endpoints & Core Components",
    modules: [
      { name: "GET /api/queue", kind: "REST", detail: "Returns waiting customers enriched with waiting_minutes & effective_priority, strictly sorted" },
      { name: "POST /api/queue", kind: "REST", detail: "Validates and enqueues a new customer with name, service_required, and priority" },
      { name: "PATCH /api/queue/{customer}/status", kind: "REST", detail: "Transactionally transitions status with lockForUpdate(); enforces 1 active customer" },
      { name: "QueueService.php", kind: "PHP", detail: "45 / 60 / 90-min escalation rules, injectable Carbon clock, 3-tier comparator" },
      { name: "QueueBusinessRulesTest.php", kind: "Test", detail: "PHPUnit feature tests for escalation scenario, concurrent serving, and invalid transitions" },
      { name: "frontend/src/app/app.ts", kind: "Angular", detail: "Standalone root component + RxJS queue.service.ts & typed customer.model.ts" },
    ],
    tech: [
      "PHP 8.3",
      "Laravel 13",
      "Angular 22",
      "TypeScript",
      "RxJS",
      "MySQL",
      "SQLite",
      "Docker (Sail)",
      "PHPUnit",
      "REST API",
    ],
    languages: [
      { name: "Blade", percent: 47.3, color: "#f43f5e" },
      { name: "PHP", percent: 45.0, color: "#a78bfa" },
      { name: "TypeScript", percent: 4.1, color: "#38bdf8" },
      { name: "HTML / CSS / JS", percent: 3.6, color: "#a3e635" },
    ],
    image: "/images/project-medbook.svg",
    imageCaption:
      "UI & domain preview of Medbook Queue showing the active consultation lock, 45/60/90-minute priority escalation rules, and strictly ordered patient list.",
    github: "https://github.com/Talean414/medbook-queue",
    live: null,
    featured: true,
    metrics: [
      { label: "REST Routes", value: "3" },
      { label: "States", value: "4" },
      { label: "Priority Tiers", value: "3" },
      { label: "Escalation", value: "45/60/90m" },
    ],
    repoMeta: {
      commits: 4,
      defaultBranch: "main",
      createdAt: "2026-08-25",
      pushedAt: "2026-09-15",
      note: "Language breakdown reflects the medbook-queue/ application directory (Laravel ^13.17 / PHP ^8.3 + Angular ^22.1 standalone SPA).",
    },
  },
  {
    id: "ecommerce-system",
    slug: "ecommerce-system",
    repoName: "ecommerce-system",
    fullName: "Talean414/ecommerce-system",
    title: "StepStyle E-Commerce",
    subtitle: "Full-Stack Footwear Storefront, M-Pesa Checkout & Admin Suite",
    category: "E-Commerce",
    year: "2025",
    period: "Dec 2024 — Feb 2025",
    status: "Full-Stack Build",
    license: null,
    role: "Full-Stack Developer",
    description:
      "A full-stack footwear e-commerce platform built with Next.js 15, TypeScript, Prisma ORM, and MySQL — featuring Safaricom M-Pesa Daraja STK Push payments, NextAuth + OTP email verification, 24 API routes, and a Chart.js admin dashboard.",
    overview:
      "Built in the ecommerce-system repository (and branded StepStyle in its storefront header), this application handles the full online retail lifecycle: browsing featured and new-arrival footwear, managing a persistent cart and wishlist, verifying accounts with expiring email OTPs, initiating mobile-money checkout via Safaricom's M-Pesa Daraja API, and operating inventory, orders, users, and newsletters from an admin console.",
    problem:
      "Local and regional online storefronts need more than a static product catalog — they require mobile-money payment callbacks (M-Pesa), verified customer accounts, relational order/shipping state, and back-office visibility into stock and sales.",
    approach:
      "Combine Next.js 15 App Router UI and 24 backend route handlers over a normalized 14-model Prisma + MySQL schema (evolved across 14 migrations), pairing NextAuth + Nodemailer OTP verification with M-Pesa OAuth, STK Push, and webhook endpoints.",
    highlights: [
      {
        title: "M-Pesa Daraja Payment Integration",
        detail:
          "Implements Safaricom OAuth token generation (/api/mpesa/token), STK Push initiation (/api/mpesa/stkpush), async callback parsing (/api/mpesa/callback), plus payment validation and confirmation endpoints.",
      },
      {
        title: "Authentication & OTP Email Verification",
        detail:
          "NextAuth.js with the Prisma adapter, bcryptjs password hashing, JWT, ADMIN/CUSTOMER roles, and UUID-keyed expiring OTP codes sent via Nodemailer to verify new accounts.",
      },
      {
        title: "Storefront, Cart, Wishlist & Reviews",
        detail:
          "Includes hero showcase, featured products, new arrivals, search, categories, product details, ratings/reviews, persistent cart mutations (increment, decrement, delete), wishlist, and checkout.",
      },
      {
        title: "Admin Console & Chart.js Analytics",
        detail:
          "Dedicated /admin and /admin/orders pages with DashboardMetrics, Chart.js visualizations, inventory overview, product and user management, order lifecycle controls, and newsletter broadcasting.",
      },
      {
        title: "Normalized 14-Model MySQL Schema",
        detail:
          "Models users, products, categories, carts, cart items, wishlists, orders, order items, payments, shipping, reviews, notifications, OTPs, and newsletter subscribers with typed status enums.",
      },
      {
        title: "Customer Account & Order Tracking",
        detail:
          "Authenticated /dashboard, /orders, and /profile views covering order history (PENDING through SHIPPED, DELIVERED, COMPLETED, CANCELLED), shipping details, and profile updates.",
      },
    ],
    architecture: [
      {
        layer: "Storefront & Admin UI",
        tech: "Next.js 15 · React 18 · Tailwind · Radix UI · MUI · Framer Motion",
        summary:
          "40+ modular components across customer storefront, auth/OTP, checkout, user dashboard, and admin analytics (react-chartjs-2).",
      },
      {
        layer: "App Router API Layer",
        tech: "24 Next.js Route Handlers · TypeScript · Axios",
        summary:
          "REST endpoints grouped across auth, products, categories, cart, wishlist, orders, reviews, users, admin, mpesa, and payment webhooks.",
      },
      {
        layer: "Auth, Mail & Payments",
        tech: "NextAuth.js · bcryptjs · Nodemailer · M-Pesa Daraja",
        summary:
          "Role-based sessions, expiring email OTP verification, and Safaricom sandbox OAuth + STK Push + callback/confirmation flows.",
      },
      {
        layer: "Database Layer",
        tech: "MySQL · Prisma ORM 6 · 14 Migrations",
        summary:
          "14 relational models with foreign-key indexes, unique constraints (user cart, wishlist pairs, OTP email), and strict status enums.",
      },
    ],
    modulesLabel: "Key API Route Groups & Schema",
    modules: [
      { name: "/api/mpesa/*", kind: "API", detail: "token (Safaricom OAuth), stkpush (checkout trigger), and callback (ResultCode & metadata)" },
      { name: "/api/payment/*", kind: "API", detail: "validation and confirmation webhook handlers for payment lifecycle tracking" },
      { name: "/api/auth/*", kind: "API", detail: "[...nextauth], register, send-otp, and verifyOtp backed by Prisma & Nodemailer" },
      { name: "/api/cart/* & /api/wishlist", kind: "API", detail: "Persistent cart CRUD with increment, decrement, delete, and unique wishlist items" },
      { name: "/api/products/* & /api/reviews", kind: "API", detail: "Catalog listing, [id] detail/management, categories, and customer product reviews" },
      { name: "/api/admin/* & /api/orders", kind: "API", detail: "Admin dashboard metrics, bulk send-newsletter, user metrics, and order management" },
    ],
    tech: [
      "Next.js 15",
      "TypeScript",
      "React 18",
      "Prisma ORM",
      "MySQL",
      "NextAuth.js",
      "M-Pesa Daraja API",
      "Nodemailer",
      "Tailwind CSS",
      "Radix UI",
      "Material UI",
      "Chart.js",
      "Framer Motion",
      "React Hook Form",
    ],
    languages: [
      { name: "TypeScript", percent: 93.3, color: "#38bdf8" },
      { name: "SQL", percent: 4.2, color: "#a3e635" },
      { name: "JavaScript", percent: 1.4, color: "#facc15" },
      { name: "CSS", percent: 1.1, color: "#a78bfa" },
    ],
    image: "/images/project-ecommerce.png",
    imageCaption:
      "Tailored product showcase illustration of StepStyle's footwear storefront card, M-Pesa Daraja STK Push checkout prompt, and revenue analytics.",
    github: "https://github.com/Talean414/ecommerce-system",
    live: null,
    liveNote:
      "Full source code, 14 Prisma migrations, and M-Pesa Daraja webhook handlers available on GitHub (requires MySQL + Daraja sandbox keys to run).",
    featured: true,
    metrics: [
      { label: "API Routes", value: "24" },
      { label: "Prisma Models", value: "14" },
      { label: "Migrations", value: "14" },
      { label: "Source Code", value: "7.3k LOC" },
    ],
    repoMeta: {
      commits: 27,
      defaultBranch: "main",
      createdAt: "2025-02-06",
      pushedAt: "2025-02-17",
      note: "Initial Prisma migration dates to Dec 2024; pushed to this repo in Feb 2025 after succeeding ecommerce-system.old-1.",
    },
  },
];

export const OTHER_REPOS: OtherRepo[] = [
  {
    name: "portfolio",
    fullName: "Talean414/portfolio",
    url: "https://github.com/Talean414/portfolio",
    status: "Portfolio",
    language: "TypeScript",
    date: "Dec 2026",
    summary:
      "This engineering portfolio — built with Next.js 16 App Router, React 19, Drizzle ORM, PostgreSQL, live GitHub sync, and an interactive Command Palette.",
    details: "Next.js 16 · Drizzle ORM · RSC + Islands",
  },
  {
    name: "ecommerce-system.old-1",
    fullName: "Talean414/ecommerce-system.old-1",
    url: "https://github.com/Talean414/ecommerce-system.old-1",
    status: "Archive",
    language: "TypeScript",
    date: "Feb 2025",
    summary:
      "Earlier iteration of the Next.js, Prisma, and MySQL e-commerce application kept as an archive prior to moving to ecommerce-system.",
    details: "13 Prisma models · 7 migrations · 18 API routes",
  },
  {
    name: "playwrite-sandbox",
    fullName: "Talean414/playwrite-sandbox",
    url: "https://github.com/Talean414/playwrite-sandbox",
    status: "Sandbox",
    language: null,
    date: "Jun 2025",
    summary:
      "Initialized sandbox repository created for end-to-end browser automation experiments.",
    details: "Sandbox repository",
  },
  {
    name: "oasisfootwear",
    fullName: "Talean414/oasisfootwear",
    url: "https://github.com/Talean414/oasisfootwear",
    status: "Reserved",
    language: null,
    date: "Mar 2025",
    summary:
      "Reserved namespace repository superseded by the active multi-service Talean414/oasis-platform monorepo.",
    details: "Superseded by oasis-platform",
  },
];

export const GITHUB_SNAPSHOT: {
  profile: {
    login: string;
    htmlUrl: string;
    avatarUrl: string;
    publicRepos: number;
    followers: number;
    following: number;
    createdAt: string;
    updatedAt: string;
  };
  repos: GitHubRepoSummary[];
} = {
  profile: {
    login: "Talean414",
    htmlUrl: "https://github.com/Talean414",
    avatarUrl: "https://avatars.githubusercontent.com/u/186149758?v=4",
    publicRepos: 9,
    followers: 0,
    following: 0,
    createdAt: "2024-10-24T08:16:55Z",
    updatedAt: "2026-12-15T08:14:57Z",
  },
  repos: [
    {
      name: "portfolio",
      fullName: "Talean414/portfolio",
      htmlUrl: "https://github.com/Talean414/portfolio",
      description: "Engineering portfolio — Next.js 16, TypeScript, Drizzle ORM & PostgreSQL",
      homepage: null,
      language: "TypeScript",
      stars: 0,
      forks: 0,
      openIssues: 0,
      sizeKb: 512,
      license: null,
      defaultBranch: "main",
      createdAt: "2026-12-15T08:14:50Z",
      pushedAt: "2026-12-15T08:14:57Z",
      updatedAt: "2026-12-15T08:14:57Z",
    },
    {
      name: "oasis-platform",
      fullName: "Talean414/oasis-platform",
      htmlUrl: "https://github.com/Talean414/oasis-platform",
      description: "inventory management, pos and employee management system ",
      homepage: "https://oasis-admin-woad.vercel.app",
      language: "TypeScript",
      stars: 0,
      forks: 0,
      openIssues: 0,
      sizeKb: 122764,
      license: null,
      defaultBranch: "main",
      createdAt: "2026-05-18T12:05:33Z",
      pushedAt: "2026-11-25T11:20:24Z",
      updatedAt: "2026-12-15T05:52:57Z",
    },
    {
      name: "devlab",
      fullName: "Talean414/devlab",
      htmlUrl: "https://github.com/Talean414/devlab",
      description: "Native Tauri 2 + Rust developer control plane",
      homepage: null,
      language: "TypeScript",
      stars: 0,
      forks: 0,
      openIssues: 2,
      sizeKb: 2024,
      license: "MIT",
      defaultBranch: "main",
      createdAt: "2026-09-15T09:27:33Z",
      pushedAt: "2026-09-29T05:19:47Z",
      updatedAt: "2026-09-23T08:53:22Z",
    },
    {
      name: "medbook-queue",
      fullName: "Talean414/medbook-queue",
      htmlUrl: "https://github.com/Talean414/medbook-queue",
      description: "Priority-escalating queue system (Laravel 13 + Angular 22)",
      homepage: null,
      language: "TypeScript",
      stars: 0,
      forks: 0,
      openIssues: 0,
      sizeKb: 271,
      license: null,
      defaultBranch: "main",
      createdAt: "2026-08-25T09:33:34Z",
      pushedAt: "2026-09-15T09:37:02Z",
      updatedAt: "2026-09-15T09:37:08Z",
    },
    {
      name: "Nexlify",
      fullName: "Talean414/Nexlify",
      htmlUrl: "https://github.com/Talean414/Nexlify",
      description: "8-service delivery & marketplace monorepo",
      homepage: null,
      language: "TypeScript",
      stars: 0,
      forks: 0,
      openIssues: 0,
      sizeKb: 20162,
      license: null,
      defaultBranch: "main",
      createdAt: "2025-06-25T03:43:13Z",
      pushedAt: "2025-10-20T07:22:17Z",
      updatedAt: "2025-10-20T07:22:21Z",
    },
    {
      name: "playwrite-sandbox",
      fullName: "Talean414/playwrite-sandbox",
      htmlUrl: "https://github.com/Talean414/playwrite-sandbox",
      description: null,
      homepage: null,
      language: null,
      stars: 0,
      forks: 0,
      openIssues: 0,
      sizeKb: 0,
      license: null,
      defaultBranch: "main",
      createdAt: "2025-06-27T05:56:26Z",
      pushedAt: "2025-06-27T05:56:26Z",
      updatedAt: "2025-06-27T05:56:30Z",
    },
    {
      name: "oasisfootwear",
      fullName: "Talean414/oasisfootwear",
      htmlUrl: "https://github.com/Talean414/oasisfootwear",
      description: null,
      homepage: null,
      language: null,
      stars: 0,
      forks: 0,
      openIssues: 0,
      sizeKb: 0,
      license: null,
      defaultBranch: "main",
      createdAt: "2025-03-15T16:24:31Z",
      pushedAt: "2025-03-15T16:24:32Z",
      updatedAt: "2025-03-15T16:24:32Z",
    },
    {
      name: "ecommerce-system",
      fullName: "Talean414/ecommerce-system",
      htmlUrl: "https://github.com/Talean414/ecommerce-system",
      description: "StepStyle Next.js 15 + Prisma + M-Pesa e-commerce platform",
      homepage: null,
      language: "TypeScript",
      stars: 0,
      forks: 0,
      openIssues: 0,
      sizeKb: 2497,
      license: null,
      defaultBranch: "main",
      createdAt: "2025-02-06T11:57:49Z",
      pushedAt: "2025-02-17T06:24:15Z",
      updatedAt: "2025-02-17T06:24:19Z",
    },
    {
      name: "ecommerce-system.old-1",
      fullName: "Talean414/ecommerce-system.old-1",
      htmlUrl: "https://github.com/Talean414/ecommerce-system.old-1",
      description: null,
      homepage: null,
      language: "TypeScript",
      stars: 0,
      forks: 0,
      openIssues: 0,
      sizeKb: 1177,
      license: null,
      defaultBranch: "main",
      createdAt: "2025-02-06T08:29:30Z",
      pushedAt: "2025-02-06T08:58:54Z",
      updatedAt: "2025-02-06T11:56:36Z",
    },
  ],
};

export const SKILLS: Record<string, SkillItem[]> = {
  "Frontend, Mobile & Desktop": [
    {
      name: "TypeScript",
      tier: "Primary",
      detail: "74.4% of core codebase bytes — strict typing across web, mobile, desktop, and backend services.",
      usedIn: [
        { label: "OASIS", slug: "oasis-platform" },
        { label: "DevLab", slug: "devlab" },
        { label: "Nexlify", slug: "nexlify" },
        { label: "StepStyle", slug: "ecommerce-system" },
        { label: "Medbook", slug: "medbook-queue" },
      ],
    },
    {
      name: "React & Next.js",
      tier: "Primary",
      detail: "React 18/19, Next.js 15/16 App Router, RSC islands, Zustand, Vite 7, and next-intl i18n (EN/FR/AR).",
      usedIn: [
        { label: "OASIS", slug: "oasis-platform" },
        { label: "DevLab", slug: "devlab" },
        { label: "Nexlify", slug: "nexlify" },
        { label: "StepStyle", slug: "ecommerce-system" },
      ],
    },
    {
      name: "React Native & Expo",
      tier: "Core",
      detail: "Expo 52 Android POS app with MMKV, NetInfo offline queueing, SecureStore, and kiosk mode.",
      usedIn: [
        { label: "OASIS", slug: "oasis-platform" },
        { label: "Nexlify", slug: "nexlify" },
      ],
    },
    {
      name: "Tauri 2 Desktop",
      tier: "Core",
      detail: "Native desktop shell, typed Rust-to-React IPC, restricted capabilities, and CSP hardening.",
      usedIn: [{ label: "DevLab", slug: "devlab" }],
    },
    {
      name: "Angular & RxJS",
      tier: "Applied",
      detail: "Angular 22 standalone components, reactive forms, and RxJS HTTP/stream integration.",
      usedIn: [
        { label: "Medbook", slug: "medbook-queue" },
        { label: "OASIS", slug: "oasis-platform" },
      ],
    },
    {
      name: "UI Systems, Monaco & xterm.js",
      tier: "Core",
      detail: "Tailwind CSS v3/v4, CSS Modules, Radix, MUI, Chart.js, JsBarcode, Monaco diffs, and xterm.js.",
      usedIn: [
        { label: "DevLab", slug: "devlab" },
        { label: "OASIS", slug: "oasis-platform" },
        { label: "StepStyle", slug: "ecommerce-system" },
      ],
    },
  ],
  "Backend & Systems": [
    {
      name: "NestJS & Node.js / Express",
      tier: "Primary",
      detail: "15 microservices across OASIS (7 NestJS) and Nexlify (8 Express), gateways, throttling, Pino & Zod.",
      usedIn: [
        { label: "OASIS", slug: "oasis-platform" },
        { label: "Nexlify", slug: "nexlify" },
        { label: "StepStyle", slug: "ecommerce-system" },
      ],
    },
    {
      name: "Rust (2021 Edition)",
      tier: "Primary",
      detail: "19.1k LOC across 24 modules — PTY, TLS networking, OS keyring, Tree-Sitter, and 142 unit tests.",
      usedIn: [{ label: "DevLab", slug: "devlab" }],
    },
    {
      name: "PHP 8.3 & Laravel 13",
      tier: "Core",
      detail: "Service-layer REST APIs, Form Requests, transactional locking, and PHPUnit feature tests.",
      usedIn: [{ label: "Medbook", slug: "medbook-queue" }],
    },
    {
      name: "Auth, RBAC & Security",
      tier: "Core",
      detail: "JWT + branch scoping, Passport, Google OAuth 2.0, 2FA, email OTP, NextAuth, and OS keyring.",
      usedIn: [
        { label: "OASIS", slug: "oasis-platform" },
        { label: "DevLab", slug: "devlab" },
        { label: "Nexlify", slug: "nexlify" },
        { label: "StepStyle", slug: "ecommerce-system" },
      ],
    },
    {
      name: "Socket.IO & Kafka",
      tier: "Core",
      detail: "JWT-gated NestJS WebSocket gateways for live POS updates plus Kafka (kafkajs) event pipelines.",
      usedIn: [
        { label: "OASIS", slug: "oasis-platform" },
        { label: "Nexlify", slug: "nexlify" },
      ],
    },
    {
      name: "Tree-Sitter & Code Analysis",
      tier: "Applied",
      detail: "Compiled-in AST grammars (TS, JS, Rust, Python, Go), import graphs, and PageRank scoring.",
      usedIn: [{ label: "DevLab", slug: "devlab" }],
    },
  ],
  "Data & Storage": [
    {
      name: "PostgreSQL",
      tier: "Primary",
      detail: "5 isolated OASIS service DBs, Nexlify Knex DBs, Drizzle ORM, and DevLab native Rust TLS + read-only probes.",
      usedIn: [
        { label: "OASIS", slug: "oasis-platform" },
        { label: "DevLab", slug: "devlab" },
        { label: "Nexlify", slug: "nexlify" },
      ],
    },
    {
      name: "Prisma ORM, Drizzle & Knex",
      tier: "Primary",
      detail: "73 Prisma models & 69 migrations across OASIS and StepStyle, Drizzle ORM, plus 15 Knex migrations in Nexlify.",
      usedIn: [
        { label: "OASIS", slug: "oasis-platform" },
        { label: "StepStyle", slug: "ecommerce-system" },
        { label: "Nexlify", slug: "nexlify" },
      ],
    },
    {
      name: "MySQL",
      tier: "Core",
      detail: "Normalized 14-model e-commerce schema and Laravel Sail MySQL 8.4 queue persistence.",
      usedIn: [
        { label: "StepStyle", slug: "ecommerce-system" },
        { label: "Medbook", slug: "medbook-queue" },
      ],
    },
    {
      name: "SQLite & FTS5",
      tier: "Core",
      detail: "Bundled rusqlite with bounded read/write guards and in-memory FTS5 BM25 workspace search.",
      usedIn: [
        { label: "DevLab", slug: "devlab" },
        { label: "Medbook", slug: "medbook-queue" },
      ],
    },
    {
      name: "Redis & MMKV",
      tier: "Core",
      detail: "Auth/session state, caching, and container stacks in Redis, plus fast on-device MMKV storage.",
      usedIn: [
        { label: "OASIS", slug: "oasis-platform" },
        { label: "Nexlify", slug: "nexlify" },
        { label: "Medbook", slug: "medbook-queue" },
      ],
    },
  ],
  "Infra, APIs & AI": [
    {
      name: "Docker, Caddy & Cloudflare",
      tier: "Primary",
      detail: "Segmented Docker Compose stacks, Caddy TLS proxy, Laravel Sail, and native Docker CLI tooling.",
      usedIn: [
        { label: "OASIS", slug: "oasis-platform" },
        { label: "DevLab", slug: "devlab" },
        { label: "Nexlify", slug: "nexlify" },
        { label: "Medbook", slug: "medbook-queue" },
      ],
    },
    {
      name: "Observability & Gateways",
      tier: "Core",
      detail: "Prometheus, Grafana, Loki, Promtail, DB/node exporters, OpenTelemetry, Nginx, and APISIX.",
      usedIn: [
        { label: "OASIS", slug: "oasis-platform" },
        { label: "Nexlify", slug: "nexlify" },
      ],
    },
    {
      name: "Testing, Monorepos & CI/CD",
      tier: "Primary",
      detail: "Turborepo & pnpm workspaces, GitHub Actions CI/deploy, 142 Rust tests, 40 OASIS test files, PHPUnit.",
      usedIn: [
        { label: "OASIS", slug: "oasis-platform" },
        { label: "DevLab", slug: "devlab" },
        { label: "Medbook", slug: "medbook-queue" },
      ],
    },
    {
      name: "Multi-Provider AI & Embeddings",
      tier: "Core",
      detail: "BYOK adapters for Gemini, Ollama, OpenAI, Anthropic, DeepSeek, SSE streaming, and RRF search.",
      usedIn: [{ label: "DevLab", slug: "devlab" }],
    },
    {
      name: "M-Pesa Daraja & Payments",
      tier: "Applied",
      detail: "Safaricom OAuth, STK Push, callbacks & webhooks, plus idempotent IPN ledger prototypes in OASIS.",
      usedIn: [
        { label: "StepStyle", slug: "ecommerce-system" },
        { label: "OASIS", slug: "oasis-platform" },
      ],
    },
    {
      name: "Messaging & Notifications",
      tier: "Applied",
      detail: "Africa's Talking SMS, Firebase Admin push, Nodemailer email, and WhatsApp draft links.",
      usedIn: [
        { label: "Nexlify", slug: "nexlify" },
        { label: "StepStyle", slug: "ecommerce-system" },
        { label: "OASIS", slug: "oasis-platform" },
      ],
    },
  ],
};

export const BUILD_TIMELINE: TimelineEntry[] = [
  {
    period: "May — Nov 2026",
    title: "OASIS Platform — Multi-Branch Retail ERP & POS",
    repo: "Talean414/oasis-platform",
    repoUrl: "https://github.com/Talean414/oasis-platform",
    projectSlug: "oasis-platform",
    badge: "Live · 183 commits",
    current: true,
    summary:
      "Built a Turborepo + pnpm retail platform for a 3-branch footwear business in Kenya: 7 NestJS services, 5 Prisma 7/PostgreSQL schemas (59 models, 55 migrations), 40 test files, Next.js 15 admin portal (live on Vercel), Expo 52 Android staff POS app, WIP storefront, and Caddy + Prometheus/Grafana/Loki observability.",
    tags: ["NestJS", "Next.js 15", "Expo / RN", "Prisma 7", "PostgreSQL", "Grafana / Loki"],
  },
  {
    period: "Sep 2026 — Active",
    title: "DevLab — Native Developer Control Plane",
    repo: "Talean414/devlab",
    repoUrl: "https://github.com/Talean414/devlab",
    projectSlug: "devlab",
    badge: "v1.77.0 · 103 commits",
    current: true,
    summary:
      "Migrated DevLab into a native Tauri 2 + Rust desktop app (MIT) with 24 Rust modules, 21 UI panels, 142 unit tests, scoped workspaces, PTY, Git, Docker, SQLite/PostgreSQL, Tree-Sitter code maps, hybrid search, and multi-provider BYOK AI streaming. Active PRs (#4–#5) progress toward v1.86.0.",
    tags: ["Tauri 2", "Rust", "React 19", "Tree-Sitter", "PostgreSQL", "BYOK AI"],
  },
  {
    period: "Aug — Sep 2026",
    title: "Medbook Queue — Priority Queue System",
    repo: "Talean414/medbook-queue",
    repoUrl: "https://github.com/Talean414/medbook-queue",
    projectSlug: "medbook-queue",
    badge: "Laravel 13 · Angular 22",
    summary:
      "Built a full-stack queue management system featuring 45/60/90-minute priority escalation, deterministic 3-tier tie-breaking, pessimistic lockForUpdate() single-active-customer enforcement, PHPUnit business-rule tests, and a standalone Angular SPA.",
    tags: ["PHP 8.3", "Laravel", "Angular", "MySQL", "PHPUnit", "Docker Sail"],
  },
  {
    period: "Jun — Oct 2025",
    title: "Nexlify — Delivery Microservices Monorepo",
    repo: "Talean414/Nexlify",
    repoUrl: "https://github.com/Talean414/Nexlify",
    projectSlug: "nexlify",
    badge: "8 services · 22 commits",
    summary:
      "Architected a pnpm monorepo for an on-demand delivery marketplace spanning 8 Express/TypeScript services, 15 Knex migrations, Kafka, Redis, Africa's Talking/Firebase/Nodemailer notifications, Nginx/APISIX/Prometheus, and an EN/FR/AR Next.js 15 web app.",
    tags: ["TypeScript", "Express", "PostgreSQL", "Kafka", "Docker", "Next.js 15"],
  },
  {
    period: "Dec 2024 — Feb 2025",
    title: "StepStyle — Full-Stack E-Commerce System",
    repo: "Talean414/ecommerce-system",
    repoUrl: "https://github.com/Talean414/ecommerce-system",
    projectSlug: "ecommerce-system",
    badge: "24 APIs · 27 commits",
    summary:
      "Built and iterated on a footwear storefront (migrating from ecommerce-system.old-1) with 14 Prisma/MySQL models, 14 migrations, NextAuth + OTP email verification, M-Pesa Daraja STK Push & callbacks, and a Chart.js admin console.",
    tags: ["Next.js 15", "Prisma", "MySQL", "M-Pesa API", "NextAuth", "Chart.js"],
  },
  {
    period: "Oct 2024",
    title: "Started Publishing on GitHub",
    repo: "github.com/Talean414",
    repoUrl: "https://github.com/Talean414",
    badge: "9 public repos",
    summary:
      "Created @Talean414 and began building full-stack TypeScript applications, progressing from monolithic Next.js commerce into distributed microservices, PHP/Angular systems, and native Rust desktop software.",
    tags: ["GitHub", "Open Source", "Full-Stack"],
  },
];

export const ENGINEERING_NOTES: EngineeringNote[] = [
  {
    id: "oasis-retail-invariants",
    slug: "oasis-retail-invariants",
    title: "Fail-Closed Wholesale Pairing & Server-Authoritative Pricing in OASIS",
    tag: "NestJS · Domain Logic",
    project: "OASIS Platform",
    projectSlug: "oasis-platform",
    date: "Nov 2026",
    readTime: "4 min read",
    excerpt:
      "Modeling multi-run footwear size groups, enforcing mirror-size wholesale pairing before stock reservation, and rolling out POS features branch-by-branch without rebuilds.",
    sections: [
      {
        heading: "Why size runs are not a flat size column",
        body: "A single shoe model can carry multiple size groups (such as 36–41 and 40–45). In OASIS, size 40 in group 36–41 and size 40 in group 40–45 are distinct ProductVariant rows with independent SKUs, stock, and separate retail and wholesale prices. Supplier sacks arrive pre-labeled by size group and pair count, and crack-open supports either an even split or a server-validated custom per-size breakdown that must sum exactly to the unpacked total.",
      },
      {
        heading: "Moving pairing and pricing invariants to the server",
        body: "Wholesale orders pair sizes inward from the edges of a single size group, with leniency only when the mirror size is out of stock. Moving this check from the mobile client into order-service ensures it fails closed before stock reservation. Likewise, order-service resolves authoritative prices from ProductVariant (logging any client mismatch) after decommissioning the unused legacy pricing-service.",
        code: "Size group 36–41:  36 <-> 41  |  37 <-> 40  |  38 <-> 39\nRule: mirror required unless mirror variant stock == 0\nOrder: validate pairing -> resolve server price -> reserve stock",
      },
      {
        heading: "Safe branch-by-branch rollouts",
        body: "Feature flags in config/features.json resolve branches[branchId] with a default-OFF fallback and reload within roughly 30 seconds without rebuilding containers — letting features like discounts, exchange-only returns, and printable receipts pilot in the boutique branch before reaching Kisii and Oyugis.",
      },
    ],
  },
  {
    id: "devlab-postgres-probe",
    slug: "devlab-postgres-probe",
    title: "Letting PostgreSQL Classify Writes: Safe-by-Default Native Queries in DevLab",
    tag: "Rust · Security",
    project: "DevLab",
    projectSlug: "devlab",
    date: "Sep 2026",
    readTime: "4 min read",
    excerpt:
      "Why DevLab avoids fragile regex SQL parsers and instead probes every statement inside a read-only PostgreSQL transaction (SQLSTATE 25006) before asking to confirm a mutation.",
    sections: [
      {
        heading: "Why string-parsing SQL is a trap",
        body: "When building a desktop database panel with AI-assisted workflows, it is tempting to inspect whether a query starts with SELECT to decide if it is safe. CTEs (WITH ... DELETE), writable functions, and comments quickly defeat naive prefix checks.",
      },
      {
        heading: "Server-classified probe transactions",
        body: "In DevLab's native Rust PostgreSQL module (src-tauri/src/postgres.rs), sessions default to read-only with explicit TLS policy (verify-full or disable) and server-enforced timeouts. Every single parameter-free statement is first attempted inside a read-only transaction. Reads return directly without running twice; any mutation is rejected by PostgreSQL itself with SQLSTATE 25006 before touching data.",
        code: "1. Run statement inside READ ONLY transaction\n2. If read -> stream bounded rows (time/row/col/cell/byte caps)\n3. If SQLSTATE 25006 -> block unless session writes are ON\n   AND user explicitly confirms that exact statement\n4. Re-run confirmed mutation inside a bounded write transaction",
      },
      {
        heading: "Honest bounds over silent fallbacks",
        body: "Even RETURNING clauses pass through the same row, column, cell, and encoded-output budgets. Because PostgreSQL forbids CALL and MERGE inside a FROM subquery or WITH body, DevLab explicitly refuses result-returning CALL/MERGE statements with postgres_result_set_unbounded instead of running them unbounded.",
      },
    ],
  },
  {
    id: "medbook-queue-locking",
    slug: "medbook-queue-locking",
    title: "Preventing Queue Starvation & Race Conditions in Laravel",
    tag: "Laravel · Concurrency",
    project: "Medbook Queue",
    projectSlug: "medbook-queue",
    date: "Aug 2026",
    readTime: "3 min read",
    excerpt:
      "Combining continuous wait-time priority escalation (45/60/90 minutes) with pessimistic lockForUpdate() transactions and a strict 4-state transition map.",
    sections: [
      {
        heading: "Dynamic escalation without resetting the clock",
        body: "In QueueService, waiting time is always measured from original_arrival_time to an injectable Carbon timestamp (defaulting to now()). Normal visits escalate to Priority at 60 minutes and Emergency at 90 minutes; Priority visits escalate to Emergency at 45 minutes. Keeping the clock injectable makes escalation rules trivial to verify in PHPUnit.",
        code: "Normal   -> Priority (>= 60 min) -> Emergency (>= 90 min)\nPriority -> Emergency (>= 45 min)\nSort by: effective_priority DESC, original_arrival_time ASC, id ASC",
      },
      {
        heading: "Guaranteeing a single active consultation",
        body: "QueueController::updateStatus executes inside DB::transaction and calls lockForUpdate() on both the target customer row and the check for any existing 'Being Served' record. If two requests race to call the next patient, the second blocks and then receives a clean HTTP 422 response instead of leaving two active consultations.",
      },
      {
        heading: "Explicit state-machine transitions",
        body: "Only Waiting → (Being Served | Cancelled) and Being Served → (Completed | Waiting) are allowed; Completed and Cancelled are terminal states. Database-level enum columns back up the controller guard.",
      },
    ],
  },
  {
    id: "nexlify-monorepo-arch",
    slug: "nexlify-monorepo-arch",
    title: "Structuring Nexlify: 8 Delivery Microservices & Multi-Channel Alerts",
    tag: "Architecture · Node.js",
    project: "Nexlify",
    projectSlug: "nexlify",
    date: "Oct 2025",
    readTime: "4 min read",
    excerpt:
      "How a pnpm workspace separates auth, catalog, orders, couriers, location updates, and Kafka-backed SMS/email/push notifications behind an Nginx + fallback proxy layer.",
    sections: [
      {
        heading: "Workspace boundaries",
        body: "Nexlify groups three client apps (customer-web in Next.js 15 with EN/FR/AR next-intl, customer-mobile in React Native, and pwa-shell), eight Express/TypeScript services, and a shared package containing JWT verification middleware, Winston logging, and messaging helpers.",
        code: "apps/     -> customer-web, customer-mobile, pwa-shell\nservices/ -> api-gateway, auth, vendor, product, order,\n             courier, location, notification\nshared/   -> auth/jwt, logging, email, sms, frontend/theme",
      },
      {
        heading: "Decoupled notifications & regional integrations",
        body: "Rather than coupling order and courier handlers directly to third-party messaging SDKs, notification-service exposes rate-limited email (Nodemailer), SMS (Africa's Talking), and push (Firebase Admin) services wired to Redis and Kafka (kafkajs) producers/consumers.",
      },
      {
        heading: "Edge routing and observability",
        body: "Local orchestration via Docker Compose places Nginx (with keepalive upstreams and authorization-bypassed proxy caching) in front of the services alongside an Express fallback gateway, Redis 7, and Prometheus, complemented by OpenTelemetry tracing in courier-service and notification-service.",
      },
    ],
  },
];

export const CAPABILITIES = [
  {
    id: "fullstack",
    title: "Full-Stack Web & Mobile",
    desc: "End-to-end apps with Next.js, React, Expo/React Native, Angular, and Laravel — from admin consoles and mobile POS to relational schemas and auth.",
    badge: "Web & Mobile",
    features: ["Next.js / React / Expo RN", "Prisma 7, Drizzle, Knex & Eloquent", "Role-based auth, 2FA & OTP"],
  },
  {
    id: "backend",
    title: "Backend & Microservices",
    desc: "Modular REST APIs and distributed services in NestJS, Express, and Laravel with transactional integrity, branch scoping, and observability.",
    badge: "APIs & Systems",
    features: ["PostgreSQL, MySQL & Redis", "Socket.IO & Kafka events", "Docker, Caddy, Grafana & Loki"],
  },
  {
    id: "desktop",
    title: "Desktop & AI DevTools",
    desc: "Cross-platform native tooling with Tauri 2 and Rust, scoped IPC security boundaries, Tree-Sitter code indexing, and BYOK multi-provider AI integrations.",
    badge: "Rust & Tauri 2",
    features: ["Typed Rust-to-React IPC", "OS keyring & safe defaults", "Gemini, Ollama, OpenAI, Claude"],
  },
  {
    id: "integrations",
    title: "Payments & Integrations",
    desc: "Practical third-party integrations for regional and global products — mobile money checkout, webhook handling, and multi-channel user notifications.",
    badge: "APIs & Webhooks",
    features: ["M-Pesa Daraja STK Push", "Africa's Talking SMS & FCM", "Nodemailer & OAuth 2.0"],
  },
];

export const TECH_MARQUEE = [
  "TypeScript",
  "NestJS",
  "Rust",
  "Tauri 2",
  "React 19",
  "Next.js 16",
  "React Native",
  "Expo",
  "Node.js",
  "Express",
  "PHP 8.3",
  "Laravel 13",
  "Angular 22",
  "PostgreSQL",
  "Prisma 7",
  "Drizzle ORM",
  "MySQL",
  "SQLite FTS5",
  "Redis",
  "Socket.IO",
  "Kafka",
  "Docker",
  "Caddy",
  "Grafana & Loki",
  "Prometheus",
  "Turborepo",
  "Tree-Sitter",
  "M-Pesa API",
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PROJECTS.find((p) => p.slug.toLowerCase() === slug.toLowerCase());
}

export function getNoteBySlug(slug: string): EngineeringNote | undefined {
  return ENGINEERING_NOTES.find((n) => n.slug.toLowerCase() === slug.toLowerCase());
}
