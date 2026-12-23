import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { ContactPage } from "@/components/pages/contact-page";

export const metadata: Metadata = {
  title: "Contact Us — Get in Touch",
  description: "Contact Pine Hills INAHS Abbottabad: 0992-390409, pinehillsahs@gmail.com, Pine Hills Kalapul Murree Rd, Abbottabad 22010. Monday-Saturday 8AM-3PM.",
};

export default function Page() {
  return (
    <SiteShell>
      <ContactPage />
    </SiteShell>
  );
}
