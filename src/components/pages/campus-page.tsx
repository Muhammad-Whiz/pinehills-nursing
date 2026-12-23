"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BedDouble, BookOpen, FlaskConical, Shirt, Trees, CheckCircle2 } from "lucide-react";
import { Reveal, TextReveal, ImageReveal, Parallax, SectionHeading, EASE } from "@/components/motion";
import { CAMPUS_SECTIONS } from "@/lib/site-content";

const SECTION_ICONS = [BedDouble, BookOpen, FlaskConical, Shirt, Trees];

/* Campus color story: botanical sage/mist + forest, with a single small
   architectural-red accent (Dress Code icon) echoing the building's red
   facade. Each entry is a genuinely distinct light/dark surface pair so
   no two consecutive sections ever resolve to the same background. */
const SECTION_SURFACES = [
  "bg-soft-linen dark:bg-forest-pine", // 0 Dress Code
  "bg-botanical-mist dark:bg-forest-deep", // 1 Hostel Facilities
  "bg-warm-sand dark:bg-forest-pine", // 2 Library
  "bg-soft-linen dark:bg-forest-medical", // 3 Labs & Practical Training (deep teal = clinical)
  "bg-botanical-mist dark:bg-forest-deep", // 4 Campus Environment (green, nature-forward)
];

/* One section ("Campus Environment") still points at an AI-generated
   placeholder (/images/gen/campus-life-students.png). Swap it for a
   real Pine Hills classroom photo without touching the shared data. */
const CAMPUS_REAL_PHOTO_OVERRIDES: Record<string, string> = {
  "/images/gen/campus-life-students.png": "/images/site/college-nursing.jpg",
};

const REAL_CAMPUS_SECTIONS = CAMPUS_SECTIONS.map((section) => ({
  ...section,
  image: CAMPUS_REAL_PHOTO_OVERRIDES[section.image] ?? section.image,
}));

export function CampusPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-forest-deep text-ivory grain">
        <div className="absolute inset-0">
          { }
          <img
            src="/images/site/campus-main.jpg"
            alt=""
            className="h-full w-full object-cover opacity-40 img-editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest-deep/75 to-forest-deep" />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-44">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow flex items-center gap-3 text-gold"
          >
            <span className="h-px w-12 bg-gold/60" />
            Campus Life
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="display-1 mt-6 max-w-4xl text-ivory"
          >
            Everything you need to{" "}
            <span className="italic text-gold-gradient">learn, grow, and succeed.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-sage/85 md:text-lg"
          >
            At our campus, we believe in creating a balanced environment where students can
            focus on their academics while also enjoying a vibrant student life. From
            state-of-the-art facilities to a supportive community.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
            className="mt-12 flex flex-wrap gap-4"
          >
            <Link
              href="/academics"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-forest-obsidian shadow-gold-glow transition-transform duration-500 hover:scale-[1.03]"
            >
              Explore Programs
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/admissions/apply"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-7 py-3.5 text-sm font-semibold text-ivory transition-all duration-500 hover:border-gold hover:text-gold"
            >
              Apply to Pine Hills
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Alternating sections ── */}
      {REAL_CAMPUS_SECTIONS.map((section, i) => {
        const Icon = SECTION_ICONS[i % SECTION_ICONS.length];
        const reversed = i % 2 === 1;
        const isDressCode = i === 0;
        const iconClass = isDressCode
          ? "flex h-12 w-12 items-center justify-center rounded-xl bg-pine-red/10 text-pine-red"
          : "flex h-12 w-12 items-center justify-center rounded-xl bg-forest-pine/10 text-forest-emerald dark:bg-gold/10 dark:text-gold";
        const checkClass = isDressCode
          ? "mt-0.5 h-4 w-4 shrink-0 text-pine-red"
          : "mt-0.5 h-4 w-4 shrink-0 text-forest-emerald dark:text-gold";
        return (
          <section
            key={section.title}
            className={`${SECTION_SURFACES[i % SECTION_SURFACES.length]} py-20 md:py-28`}
          >
            <div className="mx-auto max-w-[1440px] px-5 md:px-8">
              <div
                className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${reversed ? "lg:[&>*:first-child]:order-2" : ""}`}
              >
                <Parallax strength={36}>
                  <ImageReveal direction={reversed ? "right" : "left"}>
                    <div className="relative overflow-hidden rounded-2xl shadow-deep">
                      { }
                      <img
                        src={section.image}
                        alt={section.title}
                        className="aspect-[4/3] w-full object-cover img-editorial"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/35 to-transparent" />
                    </div>
                  </ImageReveal>
                </Parallax>
                <div>
                  <Reveal>
                    <div className={iconClass}>
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                  </Reveal>
                  <Reveal delay={0.1}>
                    <h2 className="mt-6 font-display text-4xl text-forest-deep dark:text-ivory md:text-5xl">
                      {section.title}
                    </h2>
                  </Reveal>
                  <Reveal delay={0.18}>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground dark:text-forest-sage/80">
                      {section.description}
                    </p>
                  </Reveal>
                  <ul className="mt-7 space-y-3">
                    {section.items.map((item, j) => (
                      <Reveal key={item} delay={0.22 + j * 0.06}>
                        <li className="flex items-start gap-3 text-sm leading-relaxed text-forest-deep/85 dark:text-ivory/70">
                          <CheckCircle2 className={checkClass} />
                          {item}
                        </li>
                      </Reveal>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ── Apply CTA ── */}
      <section className="relative overflow-hidden border-t-2 border-pine-red bg-forest-pine py-20 text-ivory grain md:py-28">
        <div className="relative mx-auto max-w-[1440px] px-5 text-center md:px-8">
          <TextReveal
            text="Come see it for yourself."
            className="display-2 mx-auto max-w-2xl text-ivory"
          />
          <Reveal delay={0.3}>
            <Link
              href="/admissions/apply"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-bold text-forest-obsidian shadow-gold-glow transition-transform duration-500 hover:scale-[1.03]"
            >
              Begin Your Application
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
