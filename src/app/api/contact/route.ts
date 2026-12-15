import { getDb } from "@/db";
import { contactMessages } from "@/db/schema";
import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { isRequestAdminAuthorized } from "@/lib/admin-auth";
import { checkRateLimit } from "@/lib/rate-limit";

interface MemoryMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  budget: string | null;
  message: string;
  read: boolean;
  createdAt: string;
}

const memoryFallbackMessages: MemoryMessage[] = [];

async function notifyContactWebhook(payload: {
  name: string;
  email: string;
  subject: string;
  budget: string | null;
  message: string;
}) {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl) return;
  try {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: `New Portfolio Inquiry — **${payload.subject}** from **${payload.name}** (${payload.email})${
          payload.budget ? ` · Scope: ${payload.budget}` : ""
        }\n\n${payload.message}`,
        ...payload,
      }),
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    // Non-blocking notification
  }
}

export async function POST(req: Request) {
  const rl = checkRateLimit("contact-post", req, 5, 10 * 60 * 1000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Please wait ${rl.retryAfterSec}s before sending another message.` },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const { name, email, subject, budget, message, website } = body;

    // Silent bot honeypot check
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json(
        { success: true, id: 0, message: "Message received! Thanks for reaching out." },
        { status: 201 }
      );
    }

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message are required." }, { status: 400 });
    }

    const cleanEmail = String(email).trim().slice(0, 150);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    const cleanPayload = {
      name: String(name).trim().slice(0, 100),
      email: cleanEmail,
      subject: String(subject || "General Inquiry").trim().slice(0, 150),
      budget: budget ? String(budget).trim().slice(0, 50) : null,
      message: String(message).trim().slice(0, 5000),
    };

    const db = getDb();
    if (db) {
      const [inserted] = await db.insert(contactMessages).values(cleanPayload).returning();
      void notifyContactWebhook(cleanPayload);
      return NextResponse.json(
        {
          success: true,
          id: inserted.id,
          message: "Message received! Joseph will get back to you shortly.",
        },
        { status: 201 }
      );
    }

    // Graceful fallback when DATABASE_URL is not attached yet
    const fallbackItem: MemoryMessage = {
      id: memoryFallbackMessages.length + 1,
      ...cleanPayload,
      read: false,
      createdAt: new Date().toISOString(),
    };
    memoryFallbackMessages.unshift(fallbackItem);
    void notifyContactWebhook(cleanPayload);

    return NextResponse.json(
      {
        success: true,
        id: fallbackItem.id,
        storage: "memory",
        message: "Message received! Feel free to also email josephngige411@gmail.com directly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact POST error:", err);
    const devHint =
      process.env.NODE_ENV !== "production" && err instanceof Error
        ? ` (${err.message})`
        : "";
    return NextResponse.json(
      {
        error: `Could not save message right now${devHint} — please email josephngige411@gmail.com directly.`,
      },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  if (!(await isRequestAdminAuthorized(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json({
      messages: memoryFallbackMessages,
      total: memoryFallbackMessages.length,
      storage: "memory",
    });
  }

  try {
    const messages = await db
      .select()
      .from(contactMessages)
      .orderBy(desc(contactMessages.createdAt));
    return NextResponse.json({ messages, total: messages.length, storage: "postgres" });
  } catch {
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  if (!(await isRequestAdminAuthorized(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, read } = await req.json();
    const numId = Number(id);
    if (!Number.isInteger(numId) || numId <= 0 || typeof read !== "boolean") {
      return NextResponse.json({ error: "Valid id and boolean read required" }, { status: 400 });
    }

    const db = getDb();
    if (!db) {
      const target = memoryFallbackMessages.find((m) => m.id === numId);
      if (!target) return NextResponse.json({ error: "Message not found" }, { status: 404 });
      target.read = read;
      return NextResponse.json({ success: true, message: target });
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
