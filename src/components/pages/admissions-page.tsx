"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  XCircle,
  AlertCircle,
  FileText,
  CalendarDays,
  Banknote,
  Sparkles,
} from "lucide-react";
import { Reveal, TextReveal, SectionHeading, EASE } from "@/components/motion";
import {
  ADMISSION_STEPS,
  REQUIRED_DOCUMENTS,
  PROGRAMS,
  SITE,
} from "@/lib/site-content";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

/* ═══════════════════════════════════════════════
   ELIGIBILITY CHECKER — interactive command center
   ═══════════════════════════════════════════════ */
type CheckResult = {
  status: "eligible" | "maybe" | "ineligible";
  program?: (typeof PROGRAMS)[number];
  reason: string;
};

const QUALIFICATIONS = [
  { value: "fsc-premed", label: "F.Sc Pre-Medical", marksRange: [40, 100] },
  { value: "matric-science", label: "Matric (Science)", marksRange: [40, 100] },
  { value: "matric-arts", label: "Matric (Arts)", marksRange: [40, 100] },
  { value: "rn-diploma", label: "Registered Nurse Diploma", marksRange: [0, 100] },
];

function EligibilityChecker() {
  const [qualification, setQualification] = React.useState<string>("");
  const [marks, setMarks] = React.useState<number>(60);
  const [age, setAge] = React.useState<number>(20);
  const [gender, setGender] = React.useState<string>("");
  const [result, setResult] = React.useState<CheckResult | null>(null);
  const [checking, setChecking] = React.useState(false);

  function check() {
    if (!qualification || !gender) return;
    setChecking(true);
    setResult(null);
    setTimeout(() => {
      setChecking(false);
      // ── Real admission logic from pinehills.edu.pk ──
      const isFemale = gender === "female";
      const q = qualification;

      if (q === "fsc-premed") {
        if (marks >= 60) {
          setResult({
            status: "eligible",
            program: PROGRAMS.find((p) => p.slug === "b-pharmacy"),
            reason: `With F.Sc (Pre-Medical) and ${marks}% marks, you exceed the 60% requirement for B-Pharmacy — and you also qualify for every program requiring 50% or 45%.`,
          });
        } else if (marks >= 50) {
          setResult({
            status: "eligible",
            program: PROGRAMS.find((p) => p.slug === "bs-nursing"),
            reason: `With F.Sc (Pre-Medical) and ${marks}% marks you meet the 50% requirement for BS Nursing (4 Years) and all Allied Health BS programs (Radiology, Anesthesia, Surgical Technology).`,
          });
        } else if (marks >= 45) {
          setResult({
            status: isFemale ? "maybe" : "maybe",
            program: PROGRAMS.find((p) => p.slug === "cna"),
            reason: `With ${marks}% marks you qualify for CNA (45% required)${isFemale ? " and LHV" : ""} diploma programs. BS degree programs require 50%.`,
          });
        } else {
          setResult({
            status: "ineligible",
            reason: `With ${marks}% marks, most programs require minimum 45%. Please contact the admissions office to discuss your options.`,
          });
        }
      } else if (q === "matric-science") {
        if (marks >= 45 && isFemale) {
          setResult({
            status: "eligible",
            program: PROGRAMS.find((p) => p.slug === "lhv"),
            reason: `With Matric (Science) and ${marks}% marks, you qualify for the LHV diploma (45% required, females only) and CNA.`,
          });
        } else if (marks >= 45) {
          setResult({
            status: "eligible",
            program: PROGRAMS.find((p) => p.slug === "cna"),
            reason: `With Matric (Science) and ${marks}% marks, you qualify for the CNA diploma (45% required). BS degree programs require F.Sc Pre-Medical.`,
          });
        } else {
          setResult({
            status: "ineligible",
            reason: `With ${marks}% marks, diploma programs require minimum 45% (Science subjects). Please contact the admissions office.`,
          });
        }
      } else if (q === "matric-arts") {
        if (marks >= 50 && isFemale) {
          setResult({
            status: "maybe",
            program: PROGRAMS.find((p) => p.slug === "cna"),
            reason: `With Matric (Arts) and ${marks}% marks you may qualify for CNA (50% required for Arts students, females only). Science-track programs require Science subjects.`,
          });
        } else {
          setResult({
            status: "ineligible",
            reason: `Matric (Arts) qualifies only for select diploma programs at 50%+ marks (CNA, female applicants). Consider improving your science subjects.`,
          });
        }
      } else if (q === "rn-diploma") {
        setResult({
          status: "eligible",
          program: PROGRAMS.find((p) => p.slug === "post-rn-bsn"),
          reason: `As a Registered Nurse with a diploma${""}, you qualify for Post RN BSN (2 Years) — upgrade your qualification to a bachelor's degree.`,
        });
      }

      // Age adjustments
      if (age > 35) {
        setResult((r) =>
          r
            ? {
                ...r,
                status: "ineligible",
                reason: `Age limit for most programs is 17–35 years (14–35 for some diplomas). At ${age}, please contact the admissions office directly.`,
              }
            : r
        );
      }
    }, 900);
  }

  const reset = () => {
    setQualification("");
    setMarks(60);
    setAge(20);
    setGender("");
    setResult(null);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-border/50 bg-warm-sand shadow-deep dark:bg-forest-deep">
      {/* Panel header */}
      <div className="relative overflow-hidden bg-forest-pine px-7 py-8 text-ivory md:px-10 md:py-10">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 85% 0%, rgba(201,169,110,0.22), transparent)",
          }}
        />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow text-gold">Admissions Command Center</p>
            <p className="mt-2 font-display text-3xl text-ivory md:text-4xl">
              Check your eligibility
            </p>
            <p className="mt-2 text-sm text-sage/75">
              Answer three questions. Get an instant, honest answer.
            </p>
          </div>
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/30 bg-forest-obsidian/40">
            <Sparkles className="h-6 w-6 text-gold" />
          </span>
        </div>
      </div>

      {/* Form */}
      <div className="grid gap-10 p-7 md:p-10 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-7">
          <div>
            <label className="label-xs mb-3 block text-muted-foreground">
              01 — Your Qualification
            </label>
            <Select value={qualification} onValueChange={setQualification}>
              <SelectTrigger className="h-12 rounded-xl border-border/60 bg-background text-sm">
                <SelectValue placeholder="Select your qualification" />
              </SelectTrigger>
              <SelectContent>
                {QUALIFICATIONS.map((q) => (
                  <SelectItem key={q.value} value={q.value}>
                    {q.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="label-xs mb-3 block text-muted-foreground">
              02 — Your Marks (%)
            </label>
            <div className="flex items-center gap-5">
              <Slider
                value={[marks]}
                min={30}
                max={100}
                step={1}
                onValueChange={(v) => setMarks(v[0])}
                className="flex-1"
                aria-label="Marks percentage"
              />
              <span className="w-16 rounded-lg border border-border/60 bg-background py-2 text-center font-display text-2xl text-foreground">
                {marks}%
              </span>
            </div>
          </div>

          <div>
            <label className="label-xs mb-3 block text-muted-foreground">
              03 — Your Age
            </label>
            <div className="flex items-center gap-5">
              <Slider
                value={[age]}
                min={14}
                max={40}
                step={1}
                onValueChange={(v) => setAge(v[0])}
                className="flex-1"
                aria-label="Age"
              />
              <span className="w-16 rounded-lg border border-border/60 bg-background py-2 text-center font-display text-2xl text-foreground">
                {age}
              </span>
            </div>
          </div>

          <div>
            <label className="label-xs mb-3 block text-muted-foreground">
              04 — Gender (for gender-specific programs)
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "female", label: "Female" },
                { value: "male", label: "Male" },
              ].map((g) => (
                <button
                  key={g.value}
                  type="button"
                  onClick={() => setGender(g.value)}
                  className={cn(
                    "h-12 rounded-xl border text-sm font-semibold transition-all duration-300",
                    gender === g.value
                      ? "border-gold bg-gold/10 text-gold shadow-gold-glow"
                      : "border-border/60 bg-background text-foreground/70 hover:border-gold/40"
                  )}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={check}
              disabled={!qualification || !gender || checking}
              className="h-12 flex-1 rounded-full bg-forest-pine text-sm font-bold text-ivory shadow-apple transition-all hover:shadow-gold-glow disabled:opacity-40 dark:bg-gold dark:text-forest-obsidian"
            >
              {checking ? "Checking…" : "Check Eligibility"}
            </Button>
            {result && (
              <Button
                onClick={reset}
                variant="outline"
                className="h-12 rounded-full border-border/60 text-sm"
              >
                Reset
              </Button>
            )}
          </div>
        </div>

        {/* Result panel */}
        <div className="relative min-h-[300px] rounded-2xl border border-border/50 bg-muted/25 p-7 md:p-8">
          <AnimatePresence mode="wait">
            {checking ? (
              <motion.div
                key="checking"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex h-full min-h-[240px] flex-col items-center justify-center"
              >
                <motion.div
                  className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold/30 border-t-gold"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                />
                <p className="label-xs mt-6 text-muted-foreground">Evaluating against real criteria…</p>
              </motion.div>
            ) : result ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="flex h-full flex-col"
              >
                {result.status === "eligible" && (
                  <>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-emerald/15 dark:bg-gold/15">
                        <CheckCircle2 className="h-6 w-6 text-forest-emerald dark:text-gold" />
                      </span>
                      <div>
                        <p className="label-xs text-forest-emerald dark:text-gold">Result</p>
                        <p className="font-display text-2xl text-foreground">You may be eligible</p>
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{result.reason}</p>
                    {result.program && (
                      <Link
                        href={`/programs/${result.program.slug}`}
                        className="group mt-5 flex items-center justify-between rounded-xl border border-gold/30 bg-gold/5 p-5 transition-all hover:bg-gold/10"
                      >
                        <div>
                          <p className="label-xs text-gold">Recommended program</p>
                          <p className="mt-1 font-display text-xl text-foreground">
                            {result.program.title}
                          </p>
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    )}
                    <div className="mt-auto flex flex-wrap gap-3 pt-6">
                      <Link
                        href="/admissions/apply"
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-forest-pine px-6 text-xs font-bold text-ivory dark:bg-gold dark:text-forest-obsidian"
                      >
                        Start Application
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/admissions/fees"
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-border/60 px-6 text-xs font-semibold text-foreground hover:border-gold hover:text-gold"
                      >
                        <Banknote className="h-3.5 w-3.5" />
                        Estimate Fees
                      </Link>
                      <Link
                        href="/admissions/criteria"
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-border/60 px-6 text-xs font-semibold text-foreground hover:border-gold hover:text-gold"
                      >
                        View Requirements
                      </Link>
                    </div>
                  </>
                )}
                {result.status === "maybe" && (
                  <>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15">
                        <AlertCircle className="h-6 w-6 text-gold" />
                      </span>
                      <div>
                        <p className="label-xs text-gold">Result</p>
                        <p className="font-display text-2xl text-foreground">Possibly eligible</p>
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{result.reason}</p>
                    <div className="mt-auto pt-6">
                      <Link
                        href="/contact"
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-forest-pine px-6 text-xs font-bold text-ivory dark:bg-gold dark:text-forest-obsidian"
                      >
                        Talk to Admissions
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </>
                )}
                {result.status === "ineligible" && (
                  <>
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-destructive/12">
                        <XCircle className="h-6 w-6 text-destructive" />
                      </span>
                      <div>
                        <p className="label-xs text-destructive">Result</p>
                        <p className="font-display text-2xl text-foreground">Not yet eligible</p>
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{result.reason}</p>
                    <div className="mt-auto pt-6">
                      <Link
                        href="/contact"
                        className="inline-flex h-11 items-center gap-2 rounded-full border border-border/60 px-6 text-xs font-semibold text-foreground hover:border-gold hover:text-gold"
                      >
                        Contact Admissions Office
                      </Link>
                    </div>
                  </>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex h-full min-h-[240px] flex-col items-center justify-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border/50 bg-background">
                  <FileText className="h-7 w-7 text-gold/70" />
                </div>
                <p className="mt-6 max-w-[240px] text-sm leading-relaxed text-muted-foreground">
                  Your result will appear here — evaluated against the actual admission
                  criteria published by Pine Hills.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   MAIN ADMISSIONS PAGE
   ═══════════════════════════════════════════════ */
export function AdmissionsPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-forest-deep text-ivory grain">
        <div className="absolute inset-0">
          { }
          <img
            src="/images/site/criteria.jpg"
            alt=""
            className="h-full w-full object-cover opacity-30 img-editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest-deep/80 to-forest-deep" />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-44">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow flex items-center gap-3 text-gold"
          >
            <span className="h-px w-12 bg-gold/60" />
            Admissions · Fall 2025 Open
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="display-1 mt-6 max-w-4xl text-ivory"
          >
            Start your{" "}
            <span className="italic text-gold-gradient">journey.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-sage/85 md:text-lg"
          >
            At INAHS Abbottabad, we have made the admission process simple and transparent
            so students can easily apply to their desired programs. Seats are limited.
          </motion.p>
        </div>
      </section>

      {/* ── Command Center ── */}
      <section className="relative bg-soft-linen py-20 dark:bg-forest-obsidian md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <EligibilityChecker />
        </div>
      </section>

      {/* ── Steps ── */}
      <section className="bg-botanical-mist py-20 dark:bg-forest-pine md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <SectionHeading
            eyebrow="How to Apply"
            title="Five steps to your seat."
            description="From prospectus to merit list — the complete, transparent process."
          />
          <div className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-5">
            {ADMISSION_STEPS.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.09}>
                <div className="group relative h-full rounded-2xl border border-border/50 bg-card p-6 shadow-apple transition-all duration-500 hover:-translate-y-1 hover:shadow-apple-lg">
                  <span className="font-display text-5xl text-gold/50 transition-colors duration-500 group-hover:text-gold">
                    {step.step}
                  </span>
                  <h3 className="mt-4 font-display text-lg leading-snug text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                  {i < ADMISSION_STEPS.length - 1 && (
                    <span
                      className="absolute -right-3 top-1/2 hidden h-px w-6 bg-gold/40 lg:block"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Documents */}
          <Reveal delay={0.2}>
            <div className="mt-14 overflow-hidden rounded-2xl border border-border/50 bg-card shadow-apple md:mt-16">
              <div className="grid md:grid-cols-[280px_1fr]">
                <div className="bg-forest-obsidian p-7 md:p-8">
                  <FileText className="h-6 w-6 text-gold" />
                  <p className="mt-4 font-display text-2xl text-ivory">Required Documents</p>
                  <p className="mt-2 text-xs leading-relaxed text-sage/70">
                    Attested copies of all documents must accompany your application.
                  </p>
                </div>
                <ul className="grid gap-x-8 gap-y-4 p-7 sm:grid-cols-2 md:p-8">
                  {REQUIRED_DOCUMENTS.map((doc) => (
                    <li key={doc} className="flex items-start gap-3 text-sm text-foreground/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-emerald dark:text-gold" />
                      {doc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Quick links ── */}
      <section className="bg-warm-sand py-20 dark:bg-forest-deep md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: CheckCircle2,
                title: "Admission Criteria",
                desc: "Eligibility requirements for all eight programs, side by side.",
                href: "/admissions/criteria",
              },
              {
                icon: CalendarDays,
                title: "Admission Schedule",
                desc: "Spring & Fall intake dates — opening, deadlines, class start.",
                href: "/admissions/schedule",
              },
              {
                icon: Banknote,
                title: "Fee Structure",
                desc: "Complete semester-wise breakdown for every program.",
                href: "/admissions/fees",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.1}>
                <Link
                  href={card.href}
                  className="group flex h-full flex-col rounded-2xl border border-border/50 bg-soft-linen p-8 shadow-apple transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-apple-lg dark:bg-forest-obsidian"
                >
                  <card.icon className="h-7 w-7 text-gold" strokeWidth={1.5} />
                  <h3 className="mt-5 font-display text-2xl text-foreground">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.desc}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-forest-emerald transition-colors group-hover:text-gold dark:text-gold">
                    Open
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="relative overflow-hidden bg-deep-burgundy py-20 text-ivory grain md:py-28">
        <div className="relative mx-auto max-w-[1440px] px-5 text-center md:px-8">
          <TextReveal
            text="Seats are limited for Fall 2025."
            className="display-2 mx-auto max-w-3xl text-ivory"
          />
          <Reveal delay={0.3}>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-sage/80 md:text-base">
              Secure your future in Nursing &amp; Allied Health Sciences today.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href="/admissions/apply"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-bold text-forest-obsidian shadow-gold-glow transition-transform duration-500 hover:scale-[1.03]"
              >
                Apply Now
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={`tel:${SITE.phone2.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-8 py-4 text-sm font-semibold text-ivory transition-all duration-500 hover:border-gold hover:text-gold"
              >
                Call {SITE.phone2}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
