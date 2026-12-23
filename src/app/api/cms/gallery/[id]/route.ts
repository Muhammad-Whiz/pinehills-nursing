import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, logActivity } from "@/lib/cms-auth";

export const runtime = "nodejs";

type Params = { params: Promise<{ id: string }> };

// PATCH /api/cms/gallery/[id] — partial update
export async function PATCH(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const data: Record<string, unknown> = {};
  if (typeof body.title === "string" && body.title.trim()) data.title = body.title.trim();
  if (typeof body.caption === "string") data.caption = body.caption.trim() || null;
  if (typeof body.url === "string" && body.url.trim()) data.url = body.url.trim();
  if (typeof body.category === "string" && body.category) data.category = body.category;
  if (typeof body.aspectRatio === "string" && body.aspectRatio) data.aspectRatio = body.aspectRatio;
  if (body.sortOrder !== undefined && Number.isFinite(Number(body.sortOrder))) {
    data.sortOrder = Math.round(Number(body.sortOrder));
  }
  if (typeof body.published === "boolean") data.published = body.published;

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: "Nothing to update." }, { status: 400 });
  }

  try {
    const updated = await db.galleryImage.update({ where: { id }, data });
    await logActivity({
      adminId: admin.id,
      action: "update",
      entity: "gallery",
      entityId: id,
      detail: `Updated gallery image “${updated.title}”`,
    });
    return NextResponse.json({ data: updated });
  } catch {
    return NextResponse.json({ error: "Image not found." }, { status: 404 });
  }
}

// DELETE /api/cms/gallery/[id]
export async function DELETE(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  try {
    const deleted = await db.galleryImage.delete({ where: { id } });
    await logActivity({
      adminId: admin.id,
      action: "delete",
      entity: "gallery",
      entityId: id,
      detail: `Deleted gallery image “${deleted.title}”`,
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Image not found." }, { status: 404 });
  }
}
