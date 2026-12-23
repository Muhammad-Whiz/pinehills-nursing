import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { CampusPage } from "@/components/pages/campus-page";

export const metadata: Metadata = {
  title: "Campus Life — Facilities, Hostel, Library & Labs",
  description: "Discover Pine Hills campus life: separate hostels for boys and girls, library with digital resources, fully equipped labs, and a green peaceful environment in Abbottabad.",
};

export default function Page() {
  return (
    <SiteShell>
      <CampusPage />
    </SiteShell>
  );
}
