"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Banknote, ShieldCheck } from "lucide-react";
import { Reveal, TextReveal, EASE } from "@/components/motion";
import { FEE_STRUCTURES, FEE_TABLE_COVERAGE, PROGRAMS } from "@/lib/site-content";
import { cn } from "@/lib/utils";

const FEE_TABS = [
  { key: "bs-nursing", label: "BS Nursing (Generic)" },
  { key: "bs-anesthesia-technology", label: "BS Anesthesia · Radiology · Surgical" },
  { key: "post-rn-bsn", label: "Post RN BSN" },
  { key: "b-pharmacy", label: "B-Pharmacy" },
  { key: "cna", label: "CNA · LHV" },
];

export function FeesPage() {
  const [active, setActive] = React.useState("bs-nursing");
  const fee = FEE_STRUCTURES[active];
  const hasSemesters = fee.semesters.length > 0;

  // Anesthesia table covers 3 programs — grand totals
  const totalCards: Record<string, { label: string; value: string; sub: string }[]> = {
    "bs-nursing": [
      { label: "Admission", value: "PKR 80,000", sub: "One-time" },
      { label: "Tuition", value: "PKR 840,000", sub: "8 semesters" },
      { label: "Clinical Training", value: "PKR 60,000", sub: "Across program" },
      { label: "Complete Program", value: "PKR 1,083,500", sub: "All inclusive*" },
    ],
    "bs-anesthesia-technology": [
      { label: "Admission", value: "PKR 30,000", sub: "One-time" },
      { label: "Tuition", value: "PKR 400,000", sub: "8 semesters" },
      { label: "Security (Refundable)", value: "PKR 20,000", sub: "One-time" },
      { label: "Complete Program", value: "PKR 564,500", sub: "All inclusive*" },
    ],
    "post-rn-bsn": [
      { label: "Admission", value: "PKR 50,000", sub: "One-time" },
      { label: "Tuition", value: "PKR 240,000", sub: "4 semesters" },
      { label: "Exam & Registration", value: "PKR 13,500", sub: "KMU + PNC" },
      { label: "Complete Program", value: "PKR 318,500", sub: "All inclusive*" },
    ],
    "b-pharmacy": [
      { label: "Admission", value: "PKR 20,000", sub: "One-time" },
      { label: "1st Year Tuition", value: "PKR 60,000", sub: "Annual" },
      { label: "2nd Year Tuition", value: "PKR 60,000", sub: "Annual" },
      { label: "Examination", value: "Pharmacy Council", sub: "Notified rate" },
    ],
    cna: [
      { label: "Admission", value: "PKR 20,000", sub: "One-time" },
      { label: "Monthly Tuition", value: "PKR 6,000", sub: "12 months" },
      { label: "Exam Fee", value: "Nursing Board", sub: "Notified rate" },
      { label: "Registration", value: "PNC", sub: "Notified rate" },
    ],
  };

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
            Admissions · Fees
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="display-1 mt-6 max-w-4xl text-ivory"
          >
            Invest in your{" "}
            <span className="italic text-gold-gradient">future.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-sage/85"
          >
            Every rupee, published in advance. The complete fee structure for every Pine
            Hills program — semester by semester.
          </motion.p>
        </div>
      </section>

      <section className="bg-warm-sand py-20 dark:bg-forest-pine md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          {/* Tabs */}
          <Reveal>
            <div className="flex flex-wrap gap-2">
              {FEE_TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActive(tab.key)}
                  className={cn(
                    "rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-300",
                    active === tab.key
                      ? "bg-forest-pine text-ivory shadow-apple dark:bg-gold dark:text-forest-obsidian"
                      : "border border-border/60 bg-card text-foreground/70 hover:border-gold/40 hover:text-gold"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Summary cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {totalCards[active].map((card, i) => (
              <Reveal key={card.label} delay={i * 0.07}>
                <div
                  className={cn(
                    "h-full rounded-2xl border p-6 shadow-apple transition-all duration-500 hover:-translate-y-0.5 hover:shadow-apple-lg",
                    i === 3
                      ? "border-gold/40 bg-gold/5"
                      : "border-border/50 bg-card"
                  )}
                >
                  <p className="label-xs text-muted-foreground">{card.label}</p>
                  <p
                    className={cn(
                      "mt-3 font-display text-2xl md:text-[26px]",
                      i === 3 ? "text-gold" : "text-foreground"
                    )}
                  >
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{card.sub}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Detail table */}
          <Reveal delay={0.2}>
            <div className="mt-12 overflow-hidden rounded-2xl border border-border/50 bg-card shadow-apple-lg">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/50 bg-muted/30 px-6 py-5 md:px-8">
                <div>
                  <p className="font-display text-2xl text-foreground">{fee.title}</p>
                  <p className="label-xs mt-1 text-muted-foreground">Pine Hills INAHS Abbottabad</p>
                </div>
                <Banknote className="h-6 w-6 text-gold" strokeWidth={1.5} />
              </div>
              <div className="overflow-x-auto scroll-area-thin">
                <table className="w-full min-w-[760px]">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="px-6 py-4 text-left label-xs text-muted-foreground">Particulars</th>
                      {hasSemesters &&
                        fee.semesters.map((s) => (
                          <th key={s} className="px-4 py-4 text-center label-xs text-muted-foreground">
                            {s} Sem
                          </th>
                        ))}
                      <th className="px-6 py-4 text-right label-xs text-muted-foreground">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fee.rows.map((row) => (
                      <tr
                        key={row.particular}
                        className="border-b border-border/30 transition-colors last:border-0 hover:bg-muted/25"
                      >
                        <td className="px-6 py-3.5 text-sm font-medium text-foreground/90">
                          {row.particular}
                        </td>
                        {hasSemesters &&
                          row.values.map((v, i) => (
                            <td key={i} className="px-4 py-3.5 text-center text-sm text-muted-foreground">
                              {v}
                            </td>
                          ))}
                        <td className="px-6 py-3.5 text-right font-display text-base text-foreground">
                          {row.total}
                        </td>
                      </tr>
                    ))}
                    {fee.grandTotal !== "—" && (
                      <tr className="bg-forest-pine/95 dark:bg-gold/95">
                        <td
                          className={cn(
                            "px-6 py-4 font-display text-lg",
                            "text-ivory dark:text-forest-obsidian"
                          )}
                        >
                          Grand Total
                        </td>
                        {hasSemesters && (
                          <td
                            colSpan={fee.semesters.length}
                            className="px-4 py-4 text-center text-sm text-ivory/70 dark:text-forest-obsidian/70"
                          >
                            —
                          </td>
                        )}
                        <td
                          className={cn(
                            "px-6 py-4 text-right font-display text-xl",
                            "text-ivory dark:text-forest-obsidian"
                          )}
                        >
                          PKR {fee.grandTotal}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-border/50 bg-muted/25 p-6">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest-emerald dark:text-gold" />
              <p className="text-xs leading-relaxed text-muted-foreground">
                * Semester examination fees are charged at actual KMU-notified rates.
                Affiliation retention fees follow actual KMU-notified amounts. This fee
                structure is published by Pine Hills INAHS and subject to university
                notifications. For the most current figures, please contact the admissions
                office at 0992-390409.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep-burgundy py-20 text-ivory grain">
        <div className="relative mx-auto max-w-[1440px] px-5 text-center md:px-8">
          <TextReveal
            text="Scholarships available for deserving students."
            className="display-2 mx-auto max-w-2xl text-ivory"
          />
          <Reveal delay={0.3}>
            <Link
              href="/admissions/apply"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-bold text-forest-obsidian shadow-gold-glow transition-transform duration-500 hover:scale-[1.03]"
            >
              Apply Now
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
