"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  GraduationCap,
  CheckCircle2,
  Briefcase,
  Sparkles,
  FileText,
  Banknote,
} from "lucide-react";
import { Reveal, TextReveal, Parallax, EASE } from "@/components/motion";
import { PROGRAMS, FEE_STRUCTURES, FEE_TABLE_COVERAGE, type ProgramData } from "@/lib/site-content";
import { cn } from "@/lib/utils";

export function ProgramDetailPage({ program }: { program: ProgramData }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "34%"]);

  const others = PROGRAMS.filter((p) => p.slug !== program.slug).slice(0, 4);
  const feeKey = FEE_TABLE_COVERAGE[program.slug];
  const fee = feeKey ? FEE_STRUCTURES[feeKey] : null;

  return (
    <>
      {/* ── Cinematic hero ── */}
      <section ref={ref} className="relative flex h-[86svh] min-h-[560px] items-end overflow-hidden bg-forest-emerald">
        <motion.div className="absolute inset-0" style={{ y: bgY }}>
          { }
          <img
            src={program.heroImage}
            alt={program.title}
            className="h-full w-full scale-110 object-cover img-editorial"
            fetchPriority="high"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-forest-emerald/60 via-forest-emerald/40 to-forest-emerald" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-emerald/50 to-transparent" />

        <motion.div
          className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-16 md:px-8 md:pb-24"
          style={{ opacity: contentOpacity, y: contentY }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            className="flex flex-wrap items-center gap-3"
          >
            <Link href="/academics" className="label-xs text-sage/70 transition-colors hover:text-gold">
              ← All Programs
            </Link>
            <span className="h-1 w-1 rounded-full bg-gold/60" />
            <span className="label-xs text-gold">{program.category}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.42, ease: EASE }}
            className="display-hero mt-5 max-w-4xl text-ivory"
          >
            {program.title}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <span className="flex items-center gap-2 text-sm text-sage/85">
              <Clock className="h-4 w-4 text-gold" />
              {program.duration}
            </span>
            <span className="flex items-center gap-2 text-sm text-sage/85">
              <GraduationCap className="h-4 w-4 text-gold" />
              {program.degreeType}
            </span>
            {program.qualification && (
              <span className="flex items-center gap-2 text-sm text-sage/85">
                <CheckCircle2 className="h-4 w-4 text-gold" />
                {program.qualification}
              </span>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <Link
              href="/admissions/apply"
              className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-forest-obsidian shadow-gold-glow transition-transform duration-500 hover:scale-[1.03]"
            >
              Apply for this program
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/admissions/fees"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-7 py-3.5 text-sm font-semibold text-ivory transition-all duration-500 hover:border-gold hover:text-gold"
            >
              <Banknote className="h-4 w-4" />
              View fee structure
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Overview + highlights ── */}
      <section className="bg-warm-sand py-20 dark:bg-forest-pine md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
            <div>
              <Reveal>
                <p className="eyebrow text-gold">Overview</p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 text-lg leading-relaxed text-foreground/90 md:text-xl md:leading-relaxed">
                  {program.overview}
                </p>
              </Reveal>

              <Reveal delay={0.25}>
                <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/50 bg-border/50 shadow-apple sm:grid-cols-4">
                  {program.highlights.map((h) => (
                    <div key={h.label} className="bg-soft-linen p-5 text-center dark:bg-forest-deep md:p-6">
                      <p className="font-display text-xl text-forest-emerald dark:text-gold md:text-2xl">
                        {h.value}
                      </p>
                      <p className="label-xs mt-2 text-muted-foreground">{h.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Eligibility panel */}
            <Reveal delay={0.2}>
              <div className="sticky top-24 overflow-hidden rounded-2xl border border-border/50 bg-soft-linen shadow-apple-lg dark:bg-forest-deep">
                <div className="border-b-2 border-pine-red/40 bg-forest-emerald p-6 md:p-7">
                  <p className="eyebrow text-gold">Eligibility</p>
                  <p className="mt-2 font-display text-2xl text-ivory">Can you apply?</p>
                </div>
                <div className="p-6 md:p-7">
                  <ul className="space-y-3.5">
                    {program.eligibility.map((e, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/85">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-emerald dark:text-gold" />
                        {e}
                      </li>
                    ))}
                  </ul>
                  {program.genderNote && (
                    <p className="mt-5 rounded-xl bg-gold/10 px-4 py-3 text-xs font-semibold leading-relaxed text-gold">
                      Note: {program.genderNote}
                    </p>
                  )}
                  <div className="mt-7 flex flex-col gap-3">
                    <Link
                      href="/admissions/apply"
                      className="flex h-12 items-center justify-center gap-2 rounded-full bg-forest-emerald text-sm font-bold text-ivory shadow-apple transition-all duration-500 hover:shadow-gold-glow dark:bg-gold dark:text-forest-obsidian"
                    >
                      Start Application
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/admissions/criteria"
                      className="flex h-12 items-center justify-center gap-2 rounded-full border border-border/60 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
                    >
                      Compare all criteria
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Careers + Why ── */}
      <section className="bg-soft-linen py-20 dark:bg-forest-deep md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <p className="eyebrow flex items-center gap-2 text-gold">
                  <Briefcase className="h-4 w-4" />
                  Career Opportunities
                </p>
              </Reveal>
              <div className="mt-8 space-y-3">
                {program.careers.map((career, i) => (
                  <Reveal key={career} delay={i * 0.07}>
                    <div className="group flex items-center gap-4 rounded-xl border border-border/50 bg-warm-sand p-5 shadow-apple transition-all duration-500 hover:-translate-y-0.5 hover:shadow-apple-lg dark:bg-forest-pine">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest-emerald/10 font-display text-lg text-forest-emerald dark:bg-gold/10 dark:text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm font-medium leading-relaxed text-foreground/90">{career}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <div>
              <Reveal>
                <p className="eyebrow flex items-center gap-2 text-gold">
                  <Sparkles className="h-4 w-4" />
                  Why Choose {program.shortTitle}?
                </p>
              </Reveal>
              <div className="mt-8 grid gap-3 sm:grid-cols-1">
                {program.whyChoose.map((why, i) => (
                  <Reveal key={why} delay={i * 0.07}>
                    <div className="flex items-start gap-4 rounded-xl border border-gold/25 bg-warm-sand p-5 shadow-apple dark:bg-forest-pine">
                      <span className="mt-1 h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                      <p className="text-sm font-medium leading-relaxed text-foreground/90">{why}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Fee summary ── */}
      {program.feeSummary.length > 0 && (
        <section className="bg-warm-sand py-20 dark:bg-forest-pine md:py-28">
          <div className="mx-auto max-w-[1440px] px-5 md:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <Reveal>
                  <p className="eyebrow flex items-center gap-2 text-gold">
                    <Banknote className="h-4 w-4" />
                    Investment in Your Future
                  </p>
                </Reveal>
                <TextReveal
                  text="Transparent fees. No surprises."
                  className="display-2 mt-5 text-foreground"
                />
                <Reveal delay={0.3}>
                  <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                    Every rupee, published in advance. View the complete semester-by-semester
                    breakdown for full clarity before you commit.
                  </p>
                </Reveal>
                <Reveal delay={0.4}>
                  <Link
                    href="/admissions/fees"
                    className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-forest-emerald transition-colors hover:text-gold dark:text-gold"
                  >
                    View complete fee structure
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              </div>
              <Reveal delay={0.15}>
                <div className="overflow-hidden rounded-2xl border border-border/50 bg-soft-linen shadow-apple-lg dark:bg-forest-deep">
                  <div className="border-b border-border/50 bg-muted/30 px-7 py-5">
                    <p className="font-display text-2xl text-foreground">{program.shortTitle}</p>
                    <p className="label-xs mt-1 text-muted-foreground">{program.duration}</p>
                  </div>
                  <div className="divide-y divide-border/40">
                    {program.feeSummary.map((row) => (
                      <div key={row.label} className="flex items-center justify-between px-7 py-4">
                        <span className="text-sm text-muted-foreground">{row.label}</span>
                        <span className="font-display text-lg text-foreground">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* ── Other programs ── */}
      <section className="relative overflow-hidden border-t-2 border-pine-red/40 bg-forest-emerald py-20 text-ivory grain md:py-28">
        <div className="relative mx-auto max-w-[1440px] px-5 md:px-8">
          <Reveal>
            <p className="eyebrow text-gold">Continue Exploring</p>
          </Reveal>
          <TextReveal text="Other programs" className="display-2 mt-4 text-ivory" />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <Link
                  href={`/programs/${p.slug}`}
                  className="group block h-full rounded-2xl border border-ivory/10 bg-forest-obsidian/40 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-pine-red/40"
                >
                  <span className="label-xs text-gold/70">{p.index}</span>
                  <p className="mt-3 font-display text-xl leading-tight text-ivory transition-colors group-hover:text-gold">
                    {p.shortTitle}
                  </p>
                  <p className="mt-2 text-xs text-sage/60">{p.duration}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
