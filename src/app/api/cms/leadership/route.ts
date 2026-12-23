import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, logActivity } from "@/lib/cms-auth";

export const runtime = "nodejs";

const GROUPS = ["leadership", "bogs", "qec", "faculty"];

// GET /api/cms/leadership — list members
export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await db.leadershipMember.findMany({
    orderBy: [{ roleGroup: "asc" }, { sortOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ data, total: data.length });
}

// POST /api/cms/leadership — create member
export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (
    !body ||
    typeof body.name !== "string" ||
    body.name.trim().length < 2 ||
    typeof body.role !== "string" ||
    body.role.trim().length < 2
  ) {
    return NextResponse.json({ error: "Name and role are required." }, { status: 400 });
  }

  const member = await db.leadershipMember.create({
    data: {
      name: body.name.trim(),
      role: body.role.trim(),
      roleGroup: typeof body.roleGroup === "string" && GROUPS.includes(body.roleGroup)
        ? body.roleGroup
        : "leadership",
      photoUrl: typeof body.photoUrl === "string" ? body.photoUrl.trim() || null : null,
      message: typeof body.message === "string" ? body.message.trim() || null : null,
      sortOrder: Number.isFinite(Number(body.sortOrder)) ? Math.round(Number(body.sortOrder)) : 0,
    },
  });

  await logActivity({
    adminId: admin.id,
    action: "create",
    entity: "leadership",
    entityId: member.id,
    detail: `Added ${member.roleGroup} member “${member.name}”`,
  });

  return NextResponse.json({ data: member }, { status: 201 });
}
