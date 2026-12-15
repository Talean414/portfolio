import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "jn_portfolio_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getAdminSecret(): string | null {
  const pw = process.env.ADMIN_PASSWORD?.trim();
  if (!pw) return null;
  const extra = process.env.ADMIN_SESSION_SECRET?.trim() || "jn-portfolio-hmac-v2";
  return `${pw}:${extra}`;
}

export function isAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD?.trim());
}

export function verifyAdminPassword(candidate: string): boolean {
  const expected = process.env.ADMIN_PASSWORD?.trim();
  if (!expected || !candidate) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function createAdminSessionToken(): string | null {
  const secret = getAdminSecret();
  if (!secret) return null;
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = `admin.${exp}`;
  const sig = createHmac("sha256", secret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifyAdminSessionToken(token: string | undefined | null): boolean {
  const secret = getAdminSecret();
  if (!secret || !token) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== "admin") return false;
  const exp = Number(parts[1]);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;

  const payload = `${parts[0]}.${parts[1]}`;
  const expectedSig = createHmac("sha256", secret).update(payload).digest("hex");
  const a = Buffer.from(parts[2]);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isRequestAdminAuthorized(req?: Request): Promise<boolean> {
  // Support Bearer header for programmatic access if needed
  const authHeader = req?.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const raw = authHeader.slice(7).trim();
    if (verifyAdminPassword(raw) || verifyAdminSessionToken(raw)) {
      return true;
    }
  }
  const store = await cookies();
  const cookieVal = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(cookieVal);
}

export const ADMIN_COOKIE_MAX_AGE = SESSION_TTL_SECONDS;
