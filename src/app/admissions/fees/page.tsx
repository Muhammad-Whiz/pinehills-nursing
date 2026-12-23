import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { FeesPage } from "@/components/pages/fees-page";

export const metadata: Metadata = {
  title: "Fee Structure — Transparent Semester-Wise Fees",
  description: "Complete Pine Hills fee structure: BS Nursing PKR 1,083,500 total, Allied Health BS programs, Post RN BSN, B-Pharmacy, CNA and LHV fees.",
};

export default function Page() {
  return (
    <SiteShell>
      <FeesPage />
    </SiteShell>
  );
}
