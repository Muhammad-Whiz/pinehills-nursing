import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, logActivity } from "@/lib/cms-auth";

export const runtime = "nodejs";

type Params = { params: Promise<{ id: string }> };

// GET /api/cms/news/[id]
export async function GET(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const article = await db.newsArticle.findUnique({ where: { id } });
  if (!article) return NextResponse.json({ error: "Article not found." }, { status: 404 });
  return NextResponse.json({ data: article });
}

// PATCH /api/cms/news/[id] — partial update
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
  if (typeof body.slug === "string" && body.slug.trim()) data.slug = body.slug.trim();
  if (typeof body.excerpt === "string") data.excerpt = body.excerpt.trim() || null;
  if (typeof body.content === "string") data.content = body.content;
  if (typeof body.coverImage === "string") data.coverImage = body.coverImage.trim() || null;
  if (typeof body.category === "string" && body.category) data.category = body.category;
  if (body.readMinutes !== undefined && Number.isFinite(Number(body.readMinutes))) {
    data.readMinutes = Math.max(1, Math.round(Number(body.readMinutes)));
  }
  if (typeof body.published === "boolean") data.published = body.published;
  if (typeof body.featured === "boolean") data.featured = body.featured;

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: "Nothing to update." }, { status: 400 });
  }

  try {
    const updated = await db.newsArticle.update({ where: { id }, data });
    await logActivity({
      adminId: admin.id,
      action: "update",
      entity: "news",
      entityId: id,
      detail: `Updated article “${updated.title}”`,
    });
    return NextResponse.json({ data: updated });
  } catch (err) {
    if (String(err).includes("Unique constraint")) {
      return NextResponse.json({ error: "Slug already in use." }, { status: 409 });
    }
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }
}

// DELETE /api/cms/news/[id]
export async function DELETE(req: NextRequest, { params }: Params) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  try {
    const deleted = await db.newsArticle.delete({ where: { id } });
    await logActivity({
      adminId: admin.id,
      action: "delete",
      entity: "news",
      entityId: id,
      detail: `Deleted article “${deleted.title}”`,
    });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Article not found." }, { status: 404 });
  }
}
