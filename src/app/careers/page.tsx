import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { CareersPage } from "@/components/pages/careers-page";

export const metadata: Metadata = {
  title: "Careers — Join Our Faculty",
  description: "Join Pine Hills Institute of Nursing & Allied Health Sciences. Teaching positions in Biology, Chemistry, Maths, Islamiyat and Urdu. Apply now.",
};

export default function Page() {
  return (
    <SiteShell>
      <CareersPage />
    </SiteShell>
  );
}
