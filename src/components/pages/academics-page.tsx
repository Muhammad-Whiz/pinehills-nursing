"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, GraduationCap, CheckCircle2 } from "lucide-react";
import { Reveal, TextReveal, SectionHeading, ImageReveal, EASE } from "@/components/motion";
import { PROGRAMS } from "@/lib/site-content";
import { cn } from "@/lib/utils";

export function AcademicsPage() {
  const nursing = PROGRAMS.filter((p) => p.department === "nursing");
  const allied = PROGRAMS.filter((p) => p.department === "allied-health");

  const ProgramCard = ({
    program,
    i,
    variant = "sand",
  }: {
    program: (typeof PROGRAMS)[number];
    i: number;
    variant?: "sand" | "linen";
  }) => (
    <Reveal delay={(i % 2) * 0.1}>
      <Link
        href={`/programs/${program.slug}`}
        className={cn(
          "group grid h-full overflow-hidden rounded-2xl border border-border/50 shadow-apple transition-all duration-500 hover:-translate-y-1 hover:shadow-apple-lg sm:grid-cols-[240px_1fr]",
          variant === "sand"
            ? "bg-soft-linen dark:bg-forest-deep"
            : "bg-warm-sand dark:bg-forest-pine"
        )}
      >
        <div className="relative h-48 overflow-hidden sm:h-full">
          { }
          <img
            src={program.cardImage}
            alt={program.title}
            className="h-full w-full object-cover img-editorial transition-transform duration-[1.1s] group-hover:scale-[1.06]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-emerald/55 to-transparent sm:bg-gradient-to-r" />
          <span className="absolute left-4 top-4 rounded-full bg-forest-emerald/80 px-3 py-1 text-[10px] font-bold tracking-wider text-gold backdrop-blur-sm">
            {program.index} — {program.category}
          </span>
        </div>
        <div className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <h3 className="font-display text-2xl text-foreground transition-colors duration-300 group-hover:text-forest-emerald dark:group-hover:text-gold md:text-3xl">
                {program.title}
              </h3>
            </div>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
              {program.overview}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-gold" />
                {program.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5 text-gold" />
                {program.degreeType}
              </span>
              {program.totalFee && (
                <span className="rounded-full bg-muted px-3 py-1 font-semibold text-foreground/70">
                  PKR {program.totalFee.toLocaleString()} total
                </span>
              )}
            </div>
          </div>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest-emerald dark:text-gold">
            Explore program
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </Reveal>
  );

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-forest-emerald text-ivory grain">
        <div className="absolute inset-0">
          { }
          <img
            src="/images/site/nurses.jpg"
            alt=""
            className="h-full w-full object-cover opacity-35 img-editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-emerald/70 via-forest-emerald/80 to-forest-emerald" />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-44">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow flex items-center gap-3 text-gold"
          >
            <span className="h-px w-12 bg-gold/60" />
            Academics
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="display-1 mt-6 max-w-4xl text-ivory"
          >
            Eight paths.{" "}
            <span className="italic text-gold-gradient">One standard of excellence.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-sage/85 md:text-lg"
          >
            From the Bachelor of Science in Nursing to Radiology, Anesthesia, Surgical
            Technology and Pharmacy — every Pine Hills program pairs academic rigor with
            clinical reality.
          </motion.p>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
            className="mt-12 grid max-w-2xl grid-cols-2 gap-6 border-t border-ivory/15 pt-8 sm:grid-cols-4"
          >
            {[
              { v: "08", l: "Programs" },
              { v: "02", l: "Faculties" },
              { v: "KMU", l: "Affiliation" },
              { v: "03+", l: "Clinical Sites" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-display text-4xl text-gold">{s.v}</p>
                <p className="label-xs mt-1 text-sage/60">{s.l}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Nursing ── */}
      <section className="bg-warm-sand py-24 dark:bg-forest-pine md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Faculty 01"
              title="Nursing"
              description="BS Nursing, Post RN BSN, CNA and LHV — trained through clinical rotations at Ayub Medical Complex, DHQ Hospital and IDC, and recognized by the Pakistan Nursing & Midwifery Council."
            />
            <Reveal delay={0.2}>
              <span className="rounded-full border border-border/60 bg-soft-linen px-5 py-2.5 text-xs font-bold text-foreground/70 shadow-apple dark:bg-forest-deep">
                {nursing.length} programs
              </span>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {nursing.map((p, i) => (
              <ProgramCard key={p.slug} program={p} i={i} variant="sand" />
            ))}
          </div>
        </div>
      </section>

      {/* ── Allied Health ── */}
      <section className="bg-soft-linen py-24 dark:bg-forest-deep md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Faculty 02"
              title="Allied Health Sciences"
              description="Radiology, Anesthesia, Surgical Technology and B-Pharmacy — KMU-affiliated programs built around laboratory training and hospital-based clinical practice."
            />
            <Reveal delay={0.2}>
              <span className="rounded-full border border-border/60 bg-warm-sand px-5 py-2.5 text-xs font-bold text-foreground/70 shadow-apple dark:bg-forest-pine">
                {allied.length} programs
              </span>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {allied.map((p, i) => (
              <ProgramCard key={p.slug} program={p} i={i} variant="linen" />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative overflow-hidden border-t-2 border-pine-red/50 bg-forest-emerald py-20 text-ivory grain md:py-28">
        <div className="relative mx-auto max-w-[1440px] px-5 text-center md:px-8">
          <TextReveal
            text="Not sure which path fits you?"
            className="display-2 mx-auto max-w-2xl text-ivory"
            align="center"
          />
          <Reveal delay={0.25}>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-sage/80 md:text-base">
              Check your eligibility against every program in seconds — then apply.
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/admissions/criteria"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-forest-obsidian shadow-gold-glow transition-transform duration-500 hover:scale-[1.03]"
              >
                Check Eligibility
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/admissions/fees"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-7 py-3.5 text-sm font-semibold text-ivory transition-all duration-500 hover:border-pine-red hover:text-gold"
              >
                View Fee Structure
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
