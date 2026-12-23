import type { Metadata } from "next";
import { AdminShell } from "@/components/cms/admin-shell";

export const metadata: Metadata = {
  title: "Content Command Center",
  description: "Pine Hills INAHS — administrative content management system.",
  robots: { index: false, follow: false },
};

export default function CmsLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
