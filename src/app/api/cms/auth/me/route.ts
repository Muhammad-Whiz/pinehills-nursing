import { NextRequest, NextResponse } from "next/server";
import { getAdminFromRequest } from "@/lib/cms-auth";

export const runtime = "nodejs";

// GET /api/cms/auth/me — current admin or 401
export async function GET(req: NextRequest) {
  const admin = await getAdminFromRequest(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ admin });
}
