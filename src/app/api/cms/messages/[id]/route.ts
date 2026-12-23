import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, logActivity } from "@/lib/cms-auth";

export const runtime = "nodejs";

const STATUSES = ["new", "read", "replied", "archived"];

type Params = { params: Promise<{ id: string }> };

// PATCH /api/cms/messages/[id] — { status }
export async function PATCH(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body || typeof body.status !== "string" || !STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
  }

  try {
    const updated = await db.contactMessage.update({
      where: { id },
      data: { status: body.status },
    });
    await logActivity({
      adminId: admin.id,
      action: "update",
      entity: "message",
      entityId: id,
      detail: `Status → ${body.status} (${updated.name})`,
    });
    return NextResponse.json({ data: updated });
  } catch {
    return NextResponse.json({ error: "Message not found." }, { status: 404 });
  }
}

// DELETE /api/cms/messages/[id]
export async function DELETE(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  try {
    const deleted = await db.contactMessage.delete({ where: { id } });
    await logActivity({
      adminId: admin.id,
      action: "delete",
      entity: "message",
      entityId: id,
      detail: `Deleted message from ${deleted.name}`,
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Message not found." }, { status: 404 });
  }
}
