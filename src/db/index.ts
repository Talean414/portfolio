import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

export type PortfolioDatabase = NodePgDatabase<typeof schema>;

const globalForDb = globalThis as typeof globalThis & {
  __portfolioPgPool?: Pool;
  __portfolioDrizzle?: PortfolioDatabase;
};

/**
 * Lazy, resilient PostgreSQL accessor.
 * Unlike top-level `throw new Error("DATABASE_URL is required")`, this allows
 * Next.js static builds, preview environments, and read-only sandboxes without
 * a database attached to render cleanly and degrade gracefully.
 */
export function getDb(): PortfolioDatabase | null {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    return null;
  }

  if (globalForDb.__portfolioDrizzle) {
    return globalForDb.__portfolioDrizzle;
  }

  const pool =
    globalForDb.__portfolioPgPool ??
    new Pool({
      connectionString: databaseUrl,
      connectionTimeoutMillis: 4000,
      max: 10,
    });

  const instance = drizzle(pool, { schema });

  if (process.env.NODE_ENV !== "production") {
    globalForDb.__portfolioPgPool = pool;
    globalForDb.__portfolioDrizzle = instance;
  }

  return instance;
}
