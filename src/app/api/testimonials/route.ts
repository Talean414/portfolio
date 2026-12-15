import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";

export async function GET() {
  try {
    const rows = await db
      .select()
      .from(testimonials)
      .where(eq(testimonials.approved, true))
      .orderBy(desc(testimonials.createdAt));
    return NextResponse.json({ testimonials: rows });
  } catch {
    return NextResponse.json({ testimonials: [] });
  }
}

export async function POST(req: Request) {
  try {
    const { name, role, company, content, rating } = await req.json();
    if (!name || !String(name).trim() || !content || !String(content).trim()) {
      return NextResponse.json({ error: "Name and content required" }, { status: 400 });
    }
    const [row] = await db
      .insert(testimonials)
      .values({
        name: String(name).trim().slice(0, 100),
        role: String(role || "Collaborator").trim().slice(0, 100),
        company: company && String(company).trim() ? String(company).trim().slice(0, 100) : null,
        content: String(content).trim().slice(0, 1000),
        rating: Math.min(5, Math.max(1, Number(rating) || 5)),
        approved: true,
      })
      .returning();
    return NextResponse.json({ success: true, testimonial: row }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to save testimonial" }, { status: 500 });
  }
}
