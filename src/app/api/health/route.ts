import { getDb } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const db = getDb();
  if (!db) {
    return Response.json({ ok: true, database: "unconfigured" });
  }
  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, database: "connected" });
  } catch (err) {
    const detail = err instanceof Error ? err.message : "Unknown database error";
    console.error("[health] PostgreSQL check failed:", detail);
    return Response.json({
      ok: false,
      database: "unreachable",
      ...(process.env.NODE_ENV !== "production" ? { detail } : {}),
    });
  }
}
