import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, budget, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email and message are required" }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    const [inserted] = await db
      .insert(contactMessages)
      .values({
        name: String(name).trim().slice(0, 100),
        email: String(email).trim().slice(0, 150),
        subject: String(subject || "General Inquiry").trim().slice(0, 150),
        budget: budget ? String(budget).trim().slice(0, 50) : null,
        message: String(message).trim().slice(0, 5000),
      })
      .returning();

    return NextResponse.json(
      { success: true, id: inserted.id, message: "Message received! Thanks for reaching out." },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact error", err);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const messages = await db
      .select()
      .from(contactMessages)
      .orderBy(desc(contactMessages.createdAt));
    return NextResponse.json({ messages, total: messages.length });
  } catch {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { id, read } = await req.json();
    const numId = Number(id);
    if (!Number.isInteger(numId) || numId <= 0 || typeof read !== "boolean") {
      return NextResponse.json({ error: "Valid id and boolean read required" }, { status: 400 });
    }
    const [updated] = await db
      .update(contactMessages)
      .set({ read })
      .where(eq(contactMessages.id, numId))
      .returning();
    if (!updated) {
      return NextResponse.json({ error: "Message not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update message" }, { status: 500 });
  }
}
