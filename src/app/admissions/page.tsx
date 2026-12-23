import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { AdmissionsPage } from "@/components/pages/admissions-page";

export const metadata: Metadata = {
  title: "Admissions — How to Apply, Eligibility & Fees",
  description: "Start your journey at Pine Hills INAHS Abbottabad. Five simple steps, transparent criteria, semester-wise fees and online application. Fall 2025 admissions open.",
};

export default function Page() {
  return (
    <SiteShell>
      <AdmissionsPage />
    </SiteShell>
  );
}
