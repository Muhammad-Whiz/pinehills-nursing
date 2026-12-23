"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays, ArrowUpRight, Info } from "lucide-react";
import { Reveal, TextReveal, EASE } from "@/components/motion";
import { ADMISSION_SCHEDULE } from "@/lib/site-content";

export function SchedulePage() {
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
            Admissions · Schedule
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="display-1 mt-6 max-w-4xl text-ivory"
          >
            Two intakes.{" "}
            <span className="italic text-gold-gradient">Plan your moment.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-sage/85"
          >
            The admission schedule at INAHS Abbottabad is announced every year through
            official notifications, website, and social media channels.
          </motion.p>
        </div>
      </section>

      <section className="bg-botanical-mist py-20 dark:bg-forest-obsidian md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {[ADMISSION_SCHEDULE.spring, ADMISSION_SCHEDULE.fall].map((intake, i) => (
              <Reveal key={intake.title} delay={i * 0.12}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-border/50 bg-card shadow-apple transition-all duration-500 hover:shadow-apple-lg">
                  <div className="relative overflow-hidden bg-forest-pine px-7 py-8 md:px-9">
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "radial-gradient(ellipse 80% 120% at 90% -20%, rgba(201,169,110,0.25), transparent)",
                      }}
                    />
                    <div className="relative flex items-center justify-between">
                      <div>
                        <p className="eyebrow text-gold">Intake</p>
                        <p className="mt-2 font-display text-3xl text-ivory">{intake.title}</p>
                      </div>
                      <CalendarDays className="h-8 w-8 text-gold/70" strokeWidth={1.4} />
                    </div>
                  </div>
                  <div className="divide-y divide-border/40">
                    {intake.items.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between px-7 py-5 md:px-9"
                      >
                        <span className="text-sm text-muted-foreground">{item.label}</span>
                        <span className="font-display text-xl text-foreground">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25}>
            <div className="mt-12 overflow-hidden rounded-2xl border border-gold/30 bg-gold/5 p-7 md:p-9">
              <div className="flex items-start gap-4">
                <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <div>
                  <p className="font-display text-xl text-foreground">Important Notes</p>
                  <ul className="mt-4 space-y-2.5">
                    {ADMISSION_SCHEDULE.notes.map((note) => (
                      <li key={note} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden="true" />
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-deep-burgundy py-20 text-ivory grain">
        <div className="relative mx-auto max-w-[1440px] px-5 text-center md:px-8">
          <TextReveal
            text="The next intake is closer than you think."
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
