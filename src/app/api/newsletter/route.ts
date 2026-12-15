import { getDb } from "@/db";
import { newsletterSubscribers } from "@/db/schema";
import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { isRequestAdminAuthorized } from "@/lib/admin-auth";
import { checkRateLimit } from "@/lib/rate-limit";

const memorySubscribers: { id: number; email: string; name: string | null; createdAt: string }[] = [];

export async function POST(req: Request) {
  const rl = checkRateLimit("newsletter-post", req, 5, 10 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Try again in ${rl.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const { email, name, website } = await req.json();
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({ success: true, message: "Subscribed!" }, { status: 201 });
    }

    const cleanEmail = String(email || "").trim().toLowerCase().slice(0, 150);
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    const db = getDb();
    if (!db) {
      if (memorySubscribers.some((s) => s.email === cleanEmail)) {
        return NextResponse.json({ error: "Already subscribed" }, { status: 409 });
      }
      memorySubscribers.unshift({
        id: memorySubscribers.length + 1,
        email: cleanEmail,
        name: name ? String(name).trim().slice(0, 100) : null,
        createdAt: new Date().toISOString(),
      });
      return NextResponse.json(
        { success: true, message: "Subscribed to open-source release updates!" },
        { status: 201 }
      );
    }

    const existing = await db
      .select()
      .from(newsletterSubscribers)
      .where(eq(newsletterSubscribers.email, cleanEmail));
    if (existing.length > 0) {
      return NextResponse.json({ error: "Already subscribed" }, { status: 409 });
    }

    await db
      .insert(newsletterSubscribers)
      .values({ email: cleanEmail, name: name ? String(name).trim().slice(0, 100) : null });
    return NextResponse.json(
      { success: true, message: "Subscribed to open-source release updates!" },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  if (!(await isRequestAdminAuthorized(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json({ subscribers: memorySubscribers, total: memorySubscribers.length });
  }

  try {
    const subs = await db
      .select()
      .from(newsletterSubscribers)
      .orderBy(desc(newsletterSubscribers.createdAt));
    return NextResponse.json({ subscribers: subs, total: subs.length });
  } catch {
    return NextResponse.json({ subscribers: [], total: 0 }, { status: 500 });
  }
}
