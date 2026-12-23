import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { QecPage } from "@/components/pages/qec-page";

export const metadata: Metadata = {
  title: "QEC — Quality Enhancement Cell",
  description: "Quality Enhancement Cell of Pine Hills INAHS, established 2024 under KMU Quality Assurance Agency and HEC. Director: Mussarat Shaheen.",
};

export default function Page() {
  return (
    <SiteShell>
      <QecPage />
    </SiteShell>
  );
}
