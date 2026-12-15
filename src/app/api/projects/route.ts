import { db } from "@/db";
import { projectStats } from "@/db/schema";
import { PROJECTS } from "@/data/portfolio";
import { NextResponse } from "next/server";
import { sql } from "drizzle-orm";

const VALID_PROJECT_IDS = new Set(PROJECTS.map((p) => p.id));

export async function GET() {
  try {
    const stats = await db.select().from(projectStats);
    const map: Record<string, { likes: number; views: number }> = {};
    for (const p of PROJECTS) {
      map[p.id] = { likes: 0, views: 0 };
    }
    for (const s of stats) {
      if (VALID_PROJECT_IDS.has(s.projectId)) {
        map[s.projectId] = { likes: s.likes, views: s.views };
      }
    }
    return NextResponse.json({ stats: map });
  } catch {
    return NextResponse.json({ stats: {} });
  }
}

export async function POST(req: Request) {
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
  } catch (e) {
    console.error("Project stats error", e);
    return NextResponse.json({ error: "Failed to update project stats" }, { status: 500 });
  }
}
