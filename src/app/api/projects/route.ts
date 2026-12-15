import { getDb } from "@/db";
import { projectStats } from "@/db/schema";
import { PROJECTS } from "@/data/portfolio";
import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { checkRateLimit } from "@/lib/rate-limit";

const VALID_PROJECT_IDS = new Set(PROJECTS.map((p) => p.id));
const memoryStats: Record<string, { likes: number; views: number }> = {};

function buildDefaultMap() {
  const map: Record<string, { likes: number; views: number }> = {};
  for (const p of PROJECTS) {
    map[p.id] = memoryStats[p.id] ? { ...memoryStats[p.id] } : { likes: 0, views: 0 };
  }
  return map;
}

export async function GET() {
  const map = buildDefaultMap();
  const db = getDb();
  if (!db) {
    return NextResponse.json({ stats: map, storage: "memory" });
  }

  try {
    const stats = await db.select().from(projectStats);
    for (const s of stats) {
      if (VALID_PROJECT_IDS.has(s.projectId)) {
        map[s.projectId] = { likes: s.likes, views: s.views };
      }
    }
    return NextResponse.json({ stats: map, storage: "postgres" });
  } catch {
    return NextResponse.json({ stats: map, storage: "fallback" });
  }
}

export async function POST(req: Request) {
  const rl = checkRateLimit("project-stats", req, 30, 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  try {
    const body = await req.json();
    const projectId = typeof body?.projectId === "string" ? body.projectId.trim() : "";
    const action = body?.action;

    if (!projectId || !VALID_PROJECT_IDS.has(projectId)) {
      return NextResponse.json({ error: "Valid projectId required" }, { status: 400 });
    }
    if (action !== "like" && action !== "view") {
      return NextResponse.json({ error: "Action must be 'like' or 'view'" }, { status: 400 });
    }

    const db = getDb();
    if (!db) {
      const curr = memoryStats[projectId] || { likes: 0, views: 0 };
      const next = {
        likes: curr.likes + (action === "like" ? 1 : 0),
        views: curr.views + (action === "view" ? 1 : 0),
      };
      memoryStats[projectId] = next;
      return NextResponse.json({ success: true, stats: next });
    }

    const [row] = await db
      .insert(projectStats)
      .values({
        projectId,
        likes: action === "like" ? 1 : 0,
        views: action === "view" ? 1 : 0,
        updatedAt: new Date(),
      })
      .onConflictDoUpdate({
        target: projectStats.projectId,
        set:
          action === "like"
            ? { likes: sql`${projectStats.likes} + 1`, updatedAt: new Date() }
            : { views: sql`${projectStats.views} + 1`, updatedAt: new Date() },
      })
      .returning();

    return NextResponse.json({ success: true, stats: row });
  } catch {
    const fallback = memoryStats[PROJECTS[0].id] || { likes: 0, views: 0 };
    return NextResponse.json({ success: false, stats: fallback }, { status: 200 });
  }
}
