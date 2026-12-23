import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/cms-auth";

export const runtime = "nodejs";

// GET /api/cms/activity — recent 20 activity log entries
export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await db.activityLog.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
    include: {
      admin: { select: { name: true, email: true } },
    },
  });

  return NextResponse.json({ data, total: data.length });
}
