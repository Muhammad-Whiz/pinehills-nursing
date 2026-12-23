import Link from "next/link";
import { SiteShell } from "@/components/site-shell";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="flex min-h-[70vh] flex-col items-center justify-center bg-forest-obsidian px-6 text-center text-ivory grain">
        <p className="font-display text-[120px] leading-none text-gold md:text-[200px]">404</p>
        <h1 className="display-2 mt-4 text-ivory">This page went for a clinical rotation.</h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-sage/75">
          The page you're looking for doesn't exist — but your future in healthcare does.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-bold text-forest-obsidian shadow-gold-glow transition-transform duration-500 hover:scale-[1.03]"
        >
          Return Home
        </Link>
      </section>
    </SiteShell>
  );
}
