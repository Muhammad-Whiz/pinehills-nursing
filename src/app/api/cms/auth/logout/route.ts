import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getAdminFromRequest, logActivity, SESSION_COOKIE } from "@/lib/cms-auth";

export const runtime = "nodejs";

// POST /api/cms/auth/logout — deletes session, clears cookie
export async function POST(req: NextRequest) {
  try {
    const admin = await getAdminFromRequest(req);
    const token = req.cookies.get(SESSION_COOKIE)?.value;

    if (token) {
      await db.session.deleteMany({ where: { token } });
    }

    if (admin) {
      await logActivity({
        adminId: admin.id,
        action: "logout",
        entity: "session",
      });
    }

    const res = NextResponse.json({ success: true });
    res.cookies.set(SESSION_COOKIE, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 0,
      path: "/",
    });
    return res;
  } catch (error) {
    console.error("[cms-logout]", error);
    return NextResponse.json({ error: "Logout failed." }, { status: 500 });
  }
}
