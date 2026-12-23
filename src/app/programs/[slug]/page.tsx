import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site-shell";
import { ProgramDetailPage } from "@/components/pages/program-detail";
import { getProgram, PROGRAMS } from "@/lib/site-content";

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) return {};
  return {
    title: `${program.title} — ${program.duration}`,
    description: program.overview.slice(0, 160),
  };
}

export default async function ProgramPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgram(slug);
  if (!program) notFound();
  return (
    <SiteShell>
      <ProgramDetailPage program={program} />
    </SiteShell>
  );
}
