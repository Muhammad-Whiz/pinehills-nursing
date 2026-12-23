import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, logActivity } from "@/lib/cms-auth";

export const runtime = "nodejs";

const STATUSES = ["new", "reviewing", "accepted", "rejected", "waitlisted"];

type Params = { params: Promise<{ id: string }> };

// GET /api/cms/applications/[id]
export async function GET(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const application = await db.application.findUnique({ where: { id } });
  if (!application) {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }
  return NextResponse.json({ data: application });
}

// PATCH /api/cms/applications/[id] — { status }
export async function PATCH(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body || typeof body.status !== "string" || !STATUSES.includes(body.status)) {
    return NextResponse.json({ error: "Invalid status value." }, { status: 400 });
  }

  try {
    const updated = await db.application.update({
      where: { id },
      data: { status: body.status },
    });
    await logActivity({
      adminId: admin.id,
      action: "update",
      entity: "application",
      entityId: id,
      detail: `Status → ${body.status} (${updated.applicationNo} · ${updated.fullName})`,
    });
    return NextResponse.json({ data: updated });
  } catch {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }
}

// DELETE /api/cms/applications/[id]
export async function DELETE(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  try {
    const deleted = await db.application.delete({ where: { id } });
    await logActivity({
      adminId: admin.id,
      action: "delete",
      entity: "application",
      entityId: id,
      detail: `Deleted ${deleted.applicationNo} · ${deleted.fullName}`,
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Application not found." }, { status: 404 });
  }
}
