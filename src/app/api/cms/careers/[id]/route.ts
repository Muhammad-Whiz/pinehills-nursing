import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, logActivity } from "@/lib/cms-auth";

export const runtime = "nodejs";

type Params = { params: Promise<{ id: string }> };

// PATCH /api/cms/careers/[id] — { status }
export async function PATCH(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body || typeof body.status !== "string" || !body.status) {
    return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
  }

  try {
    const updated = await db.careerApplication.update({
      where: { id },
      data: { status: body.status },
    });
    await logActivity({
      adminId: admin.id,
      action: "update",
      entity: "career",
      entityId: id,
      detail: `Status → ${body.status} (${updated.fullName})`,
    });
    return NextResponse.json({ data: updated });
  } catch {
    return NextResponse.json({ error: "Career application not found." }, { status: 404 });
  }
}

// DELETE /api/cms/careers/[id]
export async function DELETE(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  try {
    const deleted = await db.careerApplication.delete({ where: { id } });
    await logActivity({
      adminId: admin.id,
      action: "delete",
      entity: "career",
      entityId: id,
      detail: `Deleted career application · ${deleted.fullName}`,
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Career application not found." }, { status: 404 });
  }
}
