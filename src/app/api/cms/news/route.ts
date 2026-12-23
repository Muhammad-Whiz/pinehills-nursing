import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, logActivity } from "@/lib/cms-auth";

export const runtime = "nodejs";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 90);
}

// GET /api/cms/news — list all articles
export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await db.newsArticle.findMany({
    orderBy: [{ published: "desc" }, { publishedAt: "desc" }],
  });
  return NextResponse.json({ data, total: data.length });
}

// POST /api/cms/news — create article
export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (!body || typeof body.title !== "string" || body.title.trim().length < 3) {
    return NextResponse.json({ error: "A title of at least 3 characters is required." }, { status: 400 });
  }

  const title = body.title.trim();
  const slug = (typeof body.slug === "string" && body.slug.trim() ? body.slug : slugify(title)).trim();

  const existing = await db.newsArticle.findUnique({ where: { slug } });
  if (existing) {
    return NextResponse.json(
      { error: `Slug "${slug}" is already in use.` },
      { status: 409 }
    );
  }

  const article = await db.newsArticle.create({
    data: {
      slug,
      title,
      excerpt: typeof body.excerpt === "string" ? body.excerpt.trim() || null : null,
      content: typeof body.content === "string" ? body.content : "",
      coverImage: typeof body.coverImage === "string" ? body.coverImage.trim() || null : null,
      category: typeof body.category === "string" && body.category ? body.category : "Insight",
      readMinutes: Number.isFinite(Number(body.readMinutes)) ? Math.max(1, Math.round(Number(body.readMinutes))) : 4,
      published: body.published === true,
      featured: body.featured === true,
    },
  });

  await logActivity({
    adminId: admin.id,
    action: "create",
    entity: "news",
    entityId: article.id,
    detail: `Created article “${title}”`,
  });

  return NextResponse.json({ data: article }, { status: 201 });
}
