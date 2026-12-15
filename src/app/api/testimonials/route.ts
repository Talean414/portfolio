import { getDb } from "@/db";
import { testimonials } from "@/db/schema";
import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { isRequestAdminAuthorized } from "@/lib/admin-auth";
import { checkRateLimit } from "@/lib/rate-limit";

interface MemoryTestimonial {
  id: number;
  name: string;
  role: string;
  company: string | null;
  content: string;
  rating: number;
  approved: boolean;
  createdAt: string;
}

const memoryTestimonials: MemoryTestimonial[] = [];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const includePending = searchParams.get("all") === "1";

  if (includePending && !(await isRequestAdminAuthorized(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  if (!db) {
    const list = includePending
      ? memoryTestimonials
      : memoryTestimonials.filter((t) => t.approved);
    return NextResponse.json({ testimonials: list });
  }

  try {
    const rows = includePending
      ? await db.select().from(testimonials).orderBy(desc(testimonials.createdAt))
      : await db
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
  const rl = checkRateLimit("testimonials-post", req, 3, 15 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Please wait ${rl.retryAfterSec}s before submitting again.` },
      { status: 429 }
    );
  }

  try {
    const { name, role, company, content, rating, website } = await req.json();
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json({ success: true, pendingModeration: true }, { status: 201 });
    }

    if (!name || !String(name).trim() || !content || !String(content).trim()) {
      return NextResponse.json({ error: "Name and endorsement content are required" }, { status: 400 });
    }

    const clean = {
      name: String(name).trim().slice(0, 100),
      role: String(role || "Collaborator").trim().slice(0, 100),
      company: company && String(company).trim() ? String(company).trim().slice(0, 100) : null,
      content: String(content).trim().slice(0, 1000),
      rating: Math.min(5, Math.max(1, Number(rating) || 5)),
      approved: false, // Moderated by admin before going public
    };

    const db = getDb();
    if (!db) {
      const item: MemoryTestimonial = {
        id: memoryTestimonials.length + 1,
        ...clean,
        createdAt: new Date().toISOString(),
      };
      memoryTestimonials.unshift(item);
      return NextResponse.json(
        {
          success: true,
          pendingModeration: true,
          message: "Thank you! Your endorsement has been submitted for review.",
        },
        { status: 201 }
      );
    }

    const [row] = await db.insert(testimonials).values(clean).returning();
    return NextResponse.json(
      {
        success: true,
        pendingModeration: true,
        testimonial: row,
        message: "Thank you! Your endorsement has been submitted for review.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Failed to save endorsement" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  if (!(await isRequestAdminAuthorized(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, approved } = await req.json();
    const numId = Number(id);
    if (!Number.isInteger(numId) || numId <= 0 || typeof approved !== "boolean") {
      return NextResponse.json({ error: "Valid id and boolean approved required" }, { status: 400 });
    }

    const db = getDb();
    if (!db) {
      const found = memoryTestimonials.find((t) => t.id === numId);
      if (!found) return NextResponse.json({ error: "Not found" }, { status: 404 });
      found.approved = approved;
      return NextResponse.json({ success: true, testimonial: found });
    }

    const [updated] = await db
      .update(testimonials)
      .set({ approved })
      .where(eq(testimonials.id, numId))
      .returning();
    if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ success: true, testimonial: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update endorsement" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  if (!(await isRequestAdminAuthorized(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const numId = Number(searchParams.get("id"));
    if (!Number.isInteger(numId) || numId <= 0) {
      return NextResponse.json({ error: "Valid id required" }, { status: 400 });
    }

    const db = getDb();
    if (!db) {
      const idx = memoryTestimonials.findIndex((t) => t.id === numId);
      if (idx >= 0) memoryTestimonials.splice(idx, 1);
      return NextResponse.json({ success: true });
    }

    await db.delete(testimonials).where(eq(testimonials.id, numId));
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete endorsement" }, { status: 500 });
  }
}
