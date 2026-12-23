import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { NewsPage } from "@/components/pages/news-page";

export const metadata: Metadata = {
  title: "News & Journal — Insights and Updates",
  description: "News and insights from Pine Hills Institute of Nursing & Allied Health Sciences Abbottabad — healthcare education perspectives and updates.",
};

export default function Page() {
  return (
    <SiteShell>
      <NewsPage />
    </SiteShell>
  );
}
