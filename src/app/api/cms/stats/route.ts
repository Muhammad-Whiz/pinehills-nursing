import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/cms-auth";

export const runtime = "nodejs";

// GET /api/cms/stats — dashboard aggregates
export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const now = new Date();
  const since14 = new Date(now.getTime() - 13 * 24 * 60 * 60 * 1000);
  since14.setHours(0, 0, 0, 0);

  const [
    applicationsTotal,
    applicationsNew,
    messagesTotal,
    messagesNew,
    careersTotal,
    newsCount,
    galleryCount,
    recentApplications,
    recentMessages,
    appsLast14,
  ] = await Promise.all([
    db.application.count(),
    db.application.count({ where: { status: "new" } }),
    db.contactMessage.count(),
    db.contactMessage.count({ where: { status: "new" } }),
    db.careerApplication.count(),
    db.newsArticle.count(),
    db.galleryImage.count(),
    db.application.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        applicationNo: true,
        fullName: true,
        email: true,
        programTitle: true,
        status: true,
        createdAt: true,
      },
    }),
    db.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        name: true,
        email: true,
        subject: true,
        message: true,
        status: true,
        createdAt: true,
      },
    }),
    db.application.findMany({
      where: { createdAt: { gte: since14 } },
      select: { createdAt: true },
    }),
  ]);

  // Bucket applications per day for the last 14 days
  const perDay: { date: string; count: number }[] = [];
  for (let i = 0; i < 14; i++) {
    const day = new Date(since14.getTime() + i * 24 * 60 * 60 * 1000);
    const key = day.toISOString().slice(0, 10);
    perDay.push({ date: key, count: 0 });
  }
  for (const app of appsLast14) {
    const key = app.createdAt.toISOString().slice(0, 10);
    const bucket = perDay.find((d) => d.date === key);
    if (bucket) bucket.count += 1;
  }

  return NextResponse.json({
    counts: {
      applicationsTotal,
      applicationsNew,
      messagesTotal,
      messagesNew,
      careersTotal,
      newsCount,
      galleryCount,
    },
    recentApplications,
    recentMessages,
    applicationsPerDay: perDay,
  });
}
