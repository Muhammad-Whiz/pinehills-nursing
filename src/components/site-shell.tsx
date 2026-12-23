"use client";

import * as React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

/* ─── Sub-page hero: editorial, cinematic ─── */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  compact = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  compact?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-forest-obsidian text-ivory grain">
      {image && (
        <div className="absolute inset-0">
          { }
          <img
            src={image}
            alt=""
            className="h-full w-full object-cover opacity-40 img-editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-obsidian/60 via-forest-obsidian/75 to-forest-obsidian" />
        </div>
      )}
      {!image && (
        <div
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 70% 10%, rgba(28,107,89,0.25), transparent), radial-gradient(ellipse 60% 50% at 20% 90%, rgba(201,169,110,0.12), transparent)",
          }}
          aria-hidden="true"
        />
      )}
      <div className={`relative mx-auto max-w-[1440px] px-5 md:px-8 ${compact ? "pb-14 pt-28 md:pb-20 md:pt-36" : "pb-20 pt-32 md:pb-28 md:pt-44"}`}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="eyebrow flex items-center gap-3 text-gold"
        >
          <span className="h-px w-12 bg-gold/60" aria-hidden="true" />
          {eyebrow}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="display-1 mt-6 max-w-4xl text-balance text-ivory"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-sage/85 md:text-lg"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
}
