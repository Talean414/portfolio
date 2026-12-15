import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";
import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const { email, name } = await req.json();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }
    const existing = await db.select().from(newsletterSubscribers).where(eq(newsletterSubscribers.email, email));
    if (existing.length > 0) {
      return NextResponse.json({ error: "Already subscribed" }, { status: 409 });
    }
    await db.insert(newsletterSubscribers).values({ email, name: name || null });
    return NextResponse.json({ success: true, message: "Subscribed! Welcome to the newsletter." }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }
}

export async function GET() {
  const subs = await db.select().from(newsletterSubscribers);
  return NextResponse.json({ subscribers: subs, total: subs.length });
}
