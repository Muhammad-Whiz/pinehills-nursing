import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { SchedulePage } from "@/components/pages/schedule-page";

export const metadata: Metadata = {
  title: "Admission Schedule — Spring & Fall Intakes",
  description: "Pine Hills INAHS admission schedule: Spring intake opens January, Fall intake opens July. Deadlines and class start dates.",
};

export default function Page() {
  return (
    <SiteShell>
      <SchedulePage />
    </SiteShell>
  );
}
