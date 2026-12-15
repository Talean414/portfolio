import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

export type PortfolioDatabase = NodePgDatabase<typeof schema>;

const globalForDb = globalThis as typeof globalThis & {
  __portfolioPgPool?: Pool;
  __portfolioDrizzle?: PortfolioDatabase;
  __portfolioDbUrl?: string;
};

/**
 * Normalizes PostgreSQL connection strings across local Postgres, Neon, and Supabase:
 * 1. Strips accidental surrounding quotes (`"..."` or `'...'`).
 * 2. Strips `channel_binding=require` which Neon includes in recent connection strings
 *    when `pg` v8 needs standard TLS without SCRAM channel-binding handshake failures.
 */
function normalizeDatabaseUrl(raw: string): { url: string; needsSsl: boolean } {
  const trimmed = raw.trim().replace(/^['"]|['"]$/g, "");
  const isLocal =
    trimmed.includes("127.0.0.1") ||
    trimmed.includes("localhost") ||
    trimmed.includes("@postgres:");

  try {
    const parsed = new URL(trimmed);
    const sslmode = parsed.searchParams.get("sslmode");
    // Remove channel_binding if present to prevent node-postgres handshake errors on Neon
    parsed.searchParams.delete("channel_binding");
    // In pg v8.13+, sslmode=require can conflict with rejectUnauthorized unless normalized
    if (!isLocal && sslmode) {
      parsed.searchParams.delete("sslmode");
    }
    return {
      url: parsed.toString(),
      needsSsl: !isLocal || Boolean(sslmode && sslmode !== "disable"),
    };
  } catch {
    return { url: trimmed, needsSsl: !isLocal };
  }
}

/**
 * Lazy, resilient PostgreSQL accessor.
 * Rebuilds the pool automatically in dev if `DATABASE_URL` in `.env` changed!
 */
export function getDb(): PortfolioDatabase | null {
  const rawUrl = process.env.DATABASE_URL?.trim();
  if (!rawUrl) {
    return null;
  }

  const { url, needsSsl } = normalizeDatabaseUrl(rawUrl);

  // Reuse cached pool ONLY if DATABASE_URL hasn't changed since last hot-reload
  if (globalForDb.__portfolioDrizzle && globalForDb.__portfolioDbUrl === url) {
    return globalForDb.__portfolioDrizzle;
  }

  // Close stale pool if DATABASE_URL was updated while `next dev` was running
  if (globalForDb.__portfolioPgPool && globalForDb.__portfolioDbUrl !== url) {
    void globalForDb.__portfolioPgPool.end().catch(() => {});
  }

  const pool = new Pool({
    connectionString: url,
    // Neon serverless cold-starts take ~1.5s–6s when waking from scale-to-zero;
    // 15s prevents false timeouts on the very first request!
    connectionTimeoutMillis: 15000,
    idleTimeoutMillis: 30000,
    max: 10,
    ...(needsSsl ? { ssl: { rejectUnauthorized: false } } : {}),
  });

  // Prevent idle Neon pool disconnects from crashing the Node process
  pool.on("error", (err) => {
    console.warn("[db pool idle warning]", err.message);
  });

  const instance = drizzle(pool, { schema });

  globalForDb.__portfolioPgPool = pool;
  globalForDb.__portfolioDrizzle = instance;
  globalForDb.__portfolioDbUrl = url;

  return instance;
}
