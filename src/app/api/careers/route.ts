import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 5) return false;
  entry.count += 1;
  return true;
}

const careerSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(190),
  phone: z.string().trim().min(7).max(24),
  subject: z.string().trim().max(120).optional().or(z.literal("")),
  cnic: z.string().trim().max(24).optional().or(z.literal("")),
  address: z.string().trim().max(300).optional().or(z.literal("")),
  experience: z.string().trim().max(4000).optional().or(z.literal("")),
  cvName: z.string().trim().max(240).nullable().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";
    if (!rateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again shortly." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }
    const parsed = careerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your information and try again." },
        { status: 400 }
      );
    }

    await db.careerApplication.create({
      data: {
        fullName: parsed.data.fullName,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone,
        subject: parsed.data.subject || null,
        cnic: parsed.data.cnic || null,
        address: parsed.data.address || null,
        experience: parsed.data.experience || null,
        cvName: parsed.data.cvName || null,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[careers] error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
