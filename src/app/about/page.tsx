import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { AboutPage } from "@/components/pages/about-page";

export const metadata: Metadata = {
  title: "About Us — Leadership, Mission & Vision",
  description:
    "Pine Hills Institute of Nursing & Allied Health Sciences Abbottabad — founded 2021. Meet our leadership: Mr. Mushtaq Ahmed Ghani (Founder), Mrs. Farzana Mushtaq (CEO), Mr. Harmain Ghani (Executive Director).",
};

export default function About() {
  return (
    <SiteShell>
      <AboutPage />
    </SiteShell>
  );
}
