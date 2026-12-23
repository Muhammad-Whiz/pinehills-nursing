import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { ApplyPage } from "@/components/pages/apply-page";

export const metadata: Metadata = {
  title: "Apply Online — Begin Your Application",
  description: "Apply online to Pine Hills Institute of Nursing & Allied Health Sciences Abbottabad. Fall 2025 admissions open — seats are limited.",
};

export default function Page() {
  return (
    <SiteShell>
      <ApplyPage />
    </SiteShell>
  );
}
