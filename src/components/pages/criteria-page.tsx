"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Reveal, TextReveal, EASE } from "@/components/motion";
import { PROGRAMS } from "@/lib/site-content";

function CriteriaSection({ title, programs }: { title: string; programs: typeof PROGRAMS }) {
  return (
    <div>
      <Reveal>
        <p className="eyebrow text-gold">{title}</p>
      </Reveal>
      <div className="mt-8 space-y-4">
        {programs.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.07}>
            <div className="group overflow-hidden rounded-2xl border border-border/50 bg-card shadow-apple transition-all duration-500 hover:shadow-apple-lg">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/40 bg-muted/25 px-6 py-4 md:px-8">
                <Link
                  href={`/programs/${p.slug}`}
                  className="font-display text-xl text-foreground transition-colors hover:text-forest-emerald dark:hover:text-gold md:text-2xl"
                >
                  {p.title}
                </Link>
                <span className="rounded-full bg-gold/12 px-4 py-1.5 text-[11px] font-bold text-gold">
                  {p.duration}
                </span>
              </div>
              <div className="grid gap-6 px-6 py-6 md:grid-cols-[1.4fr_1fr] md:px-8">
                <ul className="space-y-2.5">
                  {p.eligibility.map((e, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-emerald dark:text-gold" />
                      {e}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-2.5">
                  {p.totalFee && (
                    <div className="rounded-xl border border-border/50 bg-muted/30 px-4 py-3">
                      <p className="label-xs text-muted-foreground">Complete Program Fee</p>
                      <p className="mt-1 font-display text-lg text-foreground">
                        PKR {p.totalFee.toLocaleString()}
                      </p>
                    </div>
                  )}
                  <Link
                    href="/admissions/apply"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-pine px-5 py-2.5 text-xs font-bold text-ivory transition-shadow hover:shadow-gold-glow dark:bg-gold dark:text-forest-obsidian"
                  >
                    Apply for {p.shortTitle}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export function CriteriaPage() {
  const nursing = PROGRAMS.filter((p) => p.department === "nursing");
  const allied = PROGRAMS.filter((p) => p.department === "allied-health");

  return (
    <>
      <section className="relative overflow-hidden bg-forest-deep text-ivory grain">
        <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-32 md:px-8 md:pb-20 md:pt-40">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow flex items-center gap-3 text-gold"
          >
            <span className="h-px w-12 bg-gold/60" />
            Admissions · Criteria
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="display-1 mt-6 max-w-4xl text-ivory"
          >
            Admissions are{" "}
            <span className="italic text-gold-gradient">strictly merit-based.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-sage/85"
          >
            At INAHS Abbottabad, admissions are strictly based on merit in line with the
            standards of nursing and allied health education.
          </motion.p>
        </div>
      </section>

      <section className="bg-botanical-mist py-20 dark:bg-forest-pine md:py-28">
        <div className="mx-auto max-w-[1440px] space-y-20 px-5 md:px-8">
          <CriteriaSection title="Nursing Programs" programs={nursing} />
          <CriteriaSection title="Allied Health Programs" programs={allied} />
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep-burgundy py-20 text-ivory grain">
        <div className="relative mx-auto max-w-[1440px] px-5 text-center md:px-8">
          <TextReveal
            text="Still deciding? Let us check for you."
            className="display-2 mx-auto max-w-2xl text-ivory"
          />
          <Reveal delay={0.3}>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-bold text-forest-obsidian shadow-gold-glow transition-transform duration-500 hover:scale-[1.03]"
              >
                Open Eligibility Checker
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
