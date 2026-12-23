import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import {
  verifyPassword,
  createSession,
  logActivity,
  getClientIp,
  rateLimit,
  SESSION_COOKIE,
  SESSION_TTL_MS,
} from "@/lib/cms-auth";

export const runtime = "nodejs";

// POST /api/cms/auth/login — { email, password }
export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);

    // Rate limit: 5 attempts per minute per IP
    if (!rateLimit(`login:${ip}`, 5, 60_000)) {
      return NextResponse.json(
        { error: "Too many login attempts. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body.email !== "string" || typeof body.password !== "string") {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    const email = body.email.trim().toLowerCase();
    const password = body.password;

    const admin = await db.admin.findUnique({ where: { email } });
    if (!admin || !verifyPassword(password, admin.passwordHash)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const userAgent = req.headers.get("user-agent");
    const token = await createSession(admin.id, ip, userAgent);

    await db.admin.update({
      where: { id: admin.id },
      data: { lastLoginAt: new Date() },
    });

    await logActivity({
      adminId: admin.id,
      action: "login",
      entity: "session",
      detail: `Signed in from ${ip}`,
    });

    const res = NextResponse.json({
      success: true,
      admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role },
    });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: SESSION_TTL_MS / 1000,
      path: "/",
    });
    return res;
  } catch (error) {
    console.error("[cms-login]", error);
    return NextResponse.json({ error: "Login failed. Please try again." }, { status: 500 });
  }
}
