"use client";

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  ClipboardCheck,
  Users,
  FileCheck2,
  Phone,
  Mail,
  Globe,
  MapPin,
} from "lucide-react";
import { Reveal, TextReveal, SectionHeading, EASE } from "@/components/motion";
import { QEC_CONTENT, QEC_STAFF, SITE } from "@/lib/site-content";

export function QecPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest-medical text-ivory grain">
        <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-44">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow flex items-center gap-3 text-gold"
          >
            <span className="h-px w-12 bg-gold/60" />
            Quality Enhancement Cell
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="display-1 mt-6 max-w-4xl text-ivory"
          >
            Quality is not an act.{" "}
            <span className="italic text-gold-gradient">It is a system.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-sage/85 md:text-lg"
          >
            Established in 2024 under the umbrella of the Quality Assurance Agency of
            Khyber Medical University, Peshawar and the Higher Education Commission.
          </motion.p>
        </div>
      </section>

      {/* About */}
      <section className="bg-soft-linen py-20 dark:bg-midnight-blue md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
            <div>
              <Reveal>
                <p className="eyebrow text-gold">About QEC Pine Hills</p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-6 text-base leading-relaxed text-foreground/85 md:text-lg md:leading-[1.85]">
                  {QEC_CONTENT.about}
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                  Quality Enhancement Cell of Pine Hills Institute of Nursing &amp; Allied
                  Health Sciences is engaged in accomplishments of targets set to create
                  quality culture with the advanced practices of quality enhancement.
                </p>
              </Reveal>
            </div>
            <div className="space-y-5">
              <Reveal delay={0.2}>
                <div className="rounded-2xl border border-border/50 bg-card p-7 shadow-apple">
                  <div className="flex items-center gap-3">
                    <Eye className="h-5 w-5 text-gold" />
                    <p className="label-xs text-muted-foreground">Vision</p>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                    {QEC_CONTENT.vision}
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="rounded-2xl border border-border/50 bg-card p-7 shadow-apple">
                  <div className="flex items-center gap-3">
                    <Target className="h-5 w-5 text-gold" />
                    <p className="label-xs text-muted-foreground">Mission</p>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-foreground/85">
                    {QEC_CONTENT.mission}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives + Functions */}
      <section className="bg-deep-burgundy py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <Reveal>
                <p className="eyebrow flex items-center gap-2 text-gold">
                  <ClipboardCheck className="h-4 w-4" />
                  Objectives
                </p>
              </Reveal>
              <ul className="mt-8 space-y-4">
                {QEC_CONTENT.objectives.map((obj, i) => (
                  <Reveal key={i} delay={i * 0.07}>
                    <li className="flex gap-4 rounded-xl border border-border/50 bg-card p-5 shadow-apple">
                      <span className="font-display text-2xl text-gold/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm leading-relaxed text-foreground/85">{obj}</p>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
            <div>
              <Reveal>
                <p className="eyebrow flex items-center gap-2 text-gold">
                  <FileCheck2 className="h-4 w-4" />
                  Functions of QEC
                </p>
              </Reveal>
              <ul className="mt-8 space-y-4">
                {QEC_CONTENT.functions.map((fn, i) => (
                  <Reveal key={i} delay={i * 0.07}>
                    <li className="flex gap-4 rounded-xl border border-border/50 bg-card p-5 shadow-apple">
                      <span className="font-display text-2xl text-gold/60">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm leading-relaxed text-foreground/85">{fn}</p>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Staff */}
      <section className="bg-botanical-mist py-20 dark:bg-forest-pine md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <SectionHeading
            eyebrow="Team"
            title="QEC Staff"
            description="The people responsible for quality at Pine Hills."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {QEC_STAFF.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.06}>
                <div className="group flex items-center gap-4 rounded-2xl border border-border/50 bg-card p-5 shadow-apple transition-all duration-500 hover:-translate-y-0.5 hover:shadow-apple-lg">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-pine/10 font-display text-lg text-forest-emerald dark:bg-gold/10 dark:text-gold">
                    {member.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-foreground">{member.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{member.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Survey proformas */}
          <Reveal delay={0.2}>
            <div className="mt-16 overflow-hidden rounded-2xl border border-border/50 bg-card shadow-apple">
              <div className="border-b border-border/50 bg-muted/30 px-7 py-5">
                <p className="font-display text-2xl text-foreground">Survey Proformas</p>
              </div>
              <div className="grid gap-x-8 gap-y-3 p-7 sm:grid-cols-2 lg:grid-cols-4">
                {QEC_CONTENT.surveyProformas.map((form) => (
                  <div key={form} className="flex items-center gap-2.5 text-sm text-foreground/80">
                    <FileCheck2 className="h-4 w-4 shrink-0 text-gold" />
                    {form}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Contact */}
          <Reveal delay={0.25}>
            <div className="mt-12 grid gap-5 md:grid-cols-4">
              {[
                { icon: Phone, label: "Phone", value: "0992-390409" },
                { icon: Mail, label: "Email", value: SITE.email },
                { icon: MapPin, label: "Address", value: "QEC, Pine Hills INAHS, Abbottabad" },
                { icon: Globe, label: "Website", value: SITE.website },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-border/50 bg-card p-6 shadow-apple"
                >
                  <item.icon className="h-5 w-5 text-gold" />
                  <p className="label-xs mt-4 text-muted-foreground">{item.label}</p>
                  <p className="mt-1.5 text-sm font-semibold text-foreground">{item.value}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
