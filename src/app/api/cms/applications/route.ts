import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/cms-auth";

export const runtime = "nodejs";

const PAGE_SIZE = 15;

// GET /api/cms/applications?status=&q=&page=
export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "";
  const q = (searchParams.get("q") || "").trim();
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);

  const where: Record<string, unknown> = {};
  if (status && ["new", "reviewing", "accepted", "rejected", "waitlisted"].includes(status)) {
    where.status = status;
  }
  if (q) {
    where.OR = [
      { fullName: { contains: q } },
      { email: { contains: q } },
      { applicationNo: { contains: q } },
      { programTitle: { contains: q } },
      { phone: { contains: q } },
    ];
  }

  const [data, total] = await Promise.all([
    db.application.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
    db.application.count({ where }),
  ]);

  return NextResponse.json({ data, total, page, pageSize: PAGE_SIZE });
}
