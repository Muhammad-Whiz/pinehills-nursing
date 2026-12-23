import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { z } from "zod";

// ─── In-memory rate limiter ───
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

function rateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQUESTS) return false;
  entry.count += 1;
  return true;
}

const applicationSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(190),
  phone: z.string().trim().min(7).max(24),
  cnic: z.string().trim().max(24).optional().or(z.literal("")),
  dob: z.string().trim().max(24).optional().or(z.literal("")),
  gender: z.enum(["female", "male"]),
  address: z.string().trim().max(300).optional().or(z.literal("")),
  city: z.string().trim().max(90).optional().or(z.literal("")),
  programSlug: z.string().trim().min(2).max(60),
  qualification: z.string().trim().max(120).optional().or(z.literal("")),
  marksObtained: z.number().int().min(0).max(100).optional(),
  guardianName: z.string().trim().max(120).optional().or(z.literal("")),
  guardianPhone: z.string().trim().max(24).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

const PROGRAM_TITLES: Record<string, string> = {
  "bs-nursing": "BS Nursing (Generic)",
  "post-rn-bsn": "Post RN BSN",
  cna: "Certified Nursing Assistant (CNA)",
  lhv: "Lady Health Visitor (LHV)",
  "bs-radiology-technology": "BS Radiology Technology",
  "bs-anesthesia-technology": "BS Anesthesia Technology",
  "bs-surgical-technology": "BS Surgical Technology",
  "b-pharmacy": "B-Pharmacy (Diploma)",
};

function generateAppNo() {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  const seq = Date.now().toString().slice(-5);
  return `PH-${year}-${seq}${rand}`;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";
    if (!rateLimit(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a minute." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }
    const parsed = applicationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check your information and try again." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const programTitle = PROGRAM_TITLES[data.programSlug];
    if (!programTitle) {
      return NextResponse.json({ error: "Unknown program selected." }, { status: 400 });
    }

    const applicationNo = generateAppNo();

    await db.application.create({
      data: {
        applicationNo,
        fullName: data.fullName,
        email: data.email.toLowerCase(),
        phone: data.phone,
        cnic: data.cnic || null,
        dob: data.dob || null,
        gender: data.gender,
        address: data.address || null,
        city: data.city || null,
        programSlug: data.programSlug,
        programTitle,
        qualification: data.qualification || null,
        marksObtained: data.marksObtained ?? null,
        guardianName: data.guardianName || null,
        guardianPhone: data.guardianPhone || null,
        message: data.message || null,
        status: "new",
        source: "website",
      },
    });

    return NextResponse.json({ success: true, applicationNo });
  } catch (error) {
    console.error("[applications] error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
