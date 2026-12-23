import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { CriteriaPage } from "@/components/pages/criteria-page";

export const metadata: Metadata = {
  title: "Admission Criteria — Eligibility for All Programs",
  description: "Admission criteria for all Pine Hills programs: BS Nursing (F.Sc Pre-Medical 50%), Post RN BSN, CNA, LHV, and Allied Health programs.",
};

export default function Page() {
  return (
    <SiteShell>
      <CriteriaPage />
    </SiteShell>
  );
}
