import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { HomePage } from "@/components/home-sections";

export const metadata: Metadata = {
  title: "Pine Hills Institute of Nursing & Allied Health Sciences — Abbottabad | KMU Affiliated",
  description:
    "KMU-affiliated nursing & allied health training in Abbottabad. BSN, Post-RN, CNA, LHV & allied programs. Apply now — clinical training at Ayub Medical Complex.",
};

export default function Home() {
  return (
    <SiteShell>
      <HomePage />
    </SiteShell>
  );
}
