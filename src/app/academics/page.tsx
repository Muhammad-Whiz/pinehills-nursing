import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { AcademicsPage } from "@/components/pages/academics-page";

export const metadata: Metadata = {
  title: "Academics — All Programs",
  description:
    "Explore Pine Hills INAHS programs: BS Nursing (4 Years), Post RN BSN (2 Years), CNA, LHV, BS Radiology Technology, BS Anesthesia Technology, BS Surgical Technology & B-Pharmacy.",
};

export default function Academics() {
  return (
    <SiteShell>
      <AcademicsPage />
    </SiteShell>
  );
}
