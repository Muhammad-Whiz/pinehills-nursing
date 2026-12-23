import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin, logActivity } from "@/lib/cms-auth";

export const runtime = "nodejs";

const CATEGORIES = ["Campus", "Clinical", "Facilities", "Students", "Events", "People"];
const RATIOS = ["landscape", "portrait", "square"];

// GET /api/cms/gallery — list images
export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const data = await db.galleryImage.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ data, total: data.length });
}

// POST /api/cms/gallery — create image
export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => null);
  if (
    !body ||
    typeof body.title !== "string" ||
    body.title.trim().length < 2 ||
    typeof body.url !== "string" ||
    !body.url.trim()
  ) {
    return NextResponse.json(
      { error: "Title and image URL are required." },
      { status: 400 }
    );
  }

  const image = await db.galleryImage.create({
    data: {
      title: body.title.trim(),
      caption: typeof body.caption === "string" ? body.caption.trim() || null : null,
      url: body.url.trim(),
      category: typeof body.category === "string" && CATEGORIES.includes(body.category)
        ? body.category
        : "Campus",
      aspectRatio: typeof body.aspectRatio === "string" && RATIOS.includes(body.aspectRatio)
        ? body.aspectRatio
        : "landscape",
      sortOrder: Number.isFinite(Number(body.sortOrder)) ? Math.round(Number(body.sortOrder)) : 0,
    },
  });

  await logActivity({
    adminId: admin.id,
    action: "create",
    entity: "gallery",
    entityId: image.id,
    detail: `Added gallery image “${image.title}” (${image.category})`,
  });

  return NextResponse.json({ data: image }, { status: 201 });
}
