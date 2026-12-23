import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import type { NextRequest } from "next/server";
import { db } from "@/lib/db";

// ─── Constants ────────────────────────────────────────────────
export const SESSION_COOKIE = "ph_cms_session";
export const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// ─── Password hashing (scrypt) ────────────────────────────────

/**
 * Hash a password with scrypt.
 * Returns format: `salt:hash` (both hex).
 */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

/**
 * Verify a password against a stored `salt:hash` string.
 */
export function verifyPassword(password: string, stored: string): boolean {
  try {
    const [salt, hash] = stored.split(":");
    if (!salt || !hash) return false;
    const hashBuf = Buffer.from(hash, "hex");
    const testBuf = scryptSync(password, salt, hashBuf.length);
    return hashBuf.length === testBuf.length && timingSafeEqual(hashBuf, testBuf);
  } catch {
    return false;
  }
}

// ─── Sessions ─────────────────────────────────────────────────

/**
 * Create a new session for an admin. Returns the raw token
 * (to be stored in an httpOnly cookie).
 */
export async function createSession(
  adminId: string,
  ip: string | null,
  userAgent: string | null
): Promise<string> {
  // Opportunistic cleanup of expired sessions
  await db.session.deleteMany({
    where: { expiresAt: { lt: new Date() } },
  });

  const token = randomBytes(48).toString("hex");
  await db.session.create({
    data: {
      token,
      adminId,
      expiresAt: new Date(Date.now() + SESSION_TTL_MS),
      ip,
      userAgent,
    },
  });
  return token;
}

export type CmsAdmin = {
  id: string;
  email: string;
  name: string;
  role: string;
  avatarUrl: string | null;
};

/**
 * Resolve the current admin from the request's session cookie.
 * Returns null when unauthenticated / expired.
 */
export async function getAdminFromRequest(
  req: NextRequest
): Promise<CmsAdmin | null> {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const session = await db.session.findUnique({
    where: { token },
    include: { admin: true },
  });

  if (!session) return null;
  if (session.expiresAt.getTime() < Date.now()) {
    await db.session.delete({ where: { id: session.id } }).catch(() => null);
    return null;
  }

  return {
    id: session.admin.id,
    email: session.admin.email,
    name: session.admin.name,
    role: session.admin.role,
    avatarUrl: session.admin.avatarUrl,
  };
}

/**
 * Require an authenticated admin — returns the admin or null.
 * API routes respond with 401 when null.
 */
export async function requireAdmin(req: NextRequest): Promise<CmsAdmin | null> {
  return getAdminFromRequest(req);
}

// ─── Activity logging ─────────────────────────────────────────

export async function logActivity(opts: {
  adminId: string | null;
  action: string;
  entity?: string;
  entityId?: string;
  detail?: string;
}): Promise<void> {
  await db.activityLog
    .create({
      data: {
        adminId: opts.adminId,
        action: opts.action,
        entity: opts.entity ?? null,
        entityId: opts.entityId ?? null,
        detail: opts.detail ?? null,
      },
    })
    .catch((err) => console.error("[activity-log]", err));
}

// ─── Client IP helper ─────────────────────────────────────────

export function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

// ─── In-memory rate limiter ───────────────────────────────────

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(key);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) return false;
  entry.count += 1;
  return true;
}
