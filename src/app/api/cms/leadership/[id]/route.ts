import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, logActivity } from "@/lib/cms-auth";

export const runtime = "nodejs";

type Params = { params: Promise<{ id: string }> };

// PATCH /api/cms/leadership/[id] — partial update
export async function PATCH(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const data: Record<string, unknown> = {};
  if (typeof body.name === "string" && body.name.trim()) data.name = body.name.trim();
  if (typeof body.role === "string" && body.role.trim()) data.role = body.role.trim();
  if (typeof body.roleGroup === "string" && body.roleGroup) data.roleGroup = body.roleGroup;
  if (typeof body.photoUrl === "string") data.photoUrl = body.photoUrl.trim() || null;
  if (typeof body.message === "string") data.message = body.message.trim() || null;
  if (body.sortOrder !== undefined && Number.isFinite(Number(body.sortOrder))) {
    data.sortOrder = Math.round(Number(body.sortOrder));
  }
  if (typeof body.published === "boolean") data.published = body.published;

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: "Nothing to update." }, { status: 400 });
  }

  try {
    const updated = await db.leadershipMember.update({ where: { id }, data });
    await logActivity({
      adminId: admin.id,
      action: "update",
      entity: "leadership",
      entityId: id,
      detail: `Updated member “${updated.name}” (${updated.roleGroup})`,
    });
    return NextResponse.json({ data: updated });
  } catch {
    return NextResponse.json({ error: "Member not found." }, { status: 404 });
  }
}

// DELETE /api/cms/leadership/[id]
export async function DELETE(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  try {
    const deleted = await db.leadershipMember.delete({ where: { id } });
    await logActivity({
      adminId: admin.id,
      action: "delete",
      entity: "leadership",
      entityId: id,
      detail: `Deleted member “${deleted.name}”`,
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Member not found." }, { status: 404 });
  }
}
