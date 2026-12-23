"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Users,
  Stethoscope,
  Building2,
  Award,
  BookOpen,
  Cpu,
  ChevronDown,
} from "lucide-react";
import { EASE, Reveal, TextReveal, ImageReveal, Parallax, Counter, Magnetic, Marquee, SectionHeading } from "@/components/motion";
import {
  PROGRAMS,
  STATS,
  WHY_PINE_HILLS,
  CLINICAL_PARTNERS,
  LEADERSHIP,
  NEWS,
  SITE,
} from "@/lib/site-content";
import { cn } from "@/lib/utils";

const STAT_ICONS: React.ElementType[] = [Award, BadgeCheck, Stethoscope, BookOpen];

const PARTNER_LOGOS: Record<string, string | undefined> = {
  "Ayub Medical Complex": "/images/site/ath-badge.png",
  // DHQ Hospital Abbottabad has no distinct institutional mark of its own —
  // this is the real KP Government emblem used on its own verified Instagram
  // (@dhq_abbottabad) profile, not a placeholder.
  "DHQ Hospital": "/images/site/dhq-ig.jpg",
  // "IDC" = Islamabad Diagnostic Centre, Abbottabad branch (idc.net.pk).
  IDC: "/images/site/idc-logo.png",
};

const ICONS: Record<string, React.ElementType> = {
  badge: BadgeCheck,
  users: Users,
  stethoscope: Stethoscope,
  building: Building2,
  award: Award,
  book: BookOpen,
  cpu: Cpu,
};

/* ═══════════════════════════════════════════════
   HERO — cinematic brand film
   ═══════════════════════════════════════════════ */
function Hero() {
  const ref = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [1, 1.35]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-forest-obsidian">
      {/* Background image with parallax + ken burns */}
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        { }
        <img
          src="/images/site/campus-building-hero.jpg"
          alt="The Pine Hills Institute of Nursing & Allied Health Sciences campus building in Abbottabad"
          className="h-full w-full object-cover img-editorial"
          fetchPriority="high"
        />
      </motion.div>

      {/* Cinematic grading — a controlled shadow gradient for legibility,
          not a flat color wash. Keeps the real building's red/teal/cream
          visible rather than drowning the photo in a single hue. */}
      <motion.div
        className="absolute inset-0"
        style={{ opacity: overlayOpacity }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-forest-obsidian/65 via-forest-obsidian/20 to-forest-obsidian" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-obsidian/50 via-transparent to-transparent" />
        <div className="absolute inset-0 shadow-[inset_0_0_180px_60px_rgba(7,18,15,0.55)]" />
      </motion.div>

      {/* Side rails — the left rail's red line is a direct echo of the real
          building's vertical "PINE HILLS" tower lettering */}
      <div className="pointer-events-none absolute left-6 top-1/2 hidden -translate-y-1/2 lg:block">
        <div className="flex flex-col items-center gap-4">
          <span className="motif-line-vertical h-16" />
          <span className="label-xs rotate-180 text-ivory/50 [writing-mode:vertical-rl]">
            EST. 2021 — ABBOTTABAD
          </span>
          <span className="motif-line-vertical h-16" />
        </div>
      </div>
      <div className="pointer-events-none absolute right-6 top-1/2 hidden -translate-y-1/2 lg:block">
        <div className="flex flex-col items-center gap-4">
          <span className="h-16 w-px bg-ivory/20" />
          <span className="label-xs text-ivory/50 [writing-mode:vertical-rl]">
            SCROLL TO EXPLORE
          </span>
          <motion.span
            className="h-16 w-px bg-gradient-to-b from-transparent via-gold to-transparent"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-24 md:px-8 md:pb-28"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
          className="eyebrow mb-6 flex items-center gap-3 text-gold"
        >
          <span className="h-px w-12 bg-gold/70" aria-hidden="true" />
          Pine Hills Institute of Nursing &amp; Allied Health Sciences
        </motion.div>

        <h1 className="display-hero max-w-5xl text-ivory">
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: "110%", rotate: 2 }}
              animate={{ y: "0%", rotate: 0 }}
              transition={{ duration: 1.1, delay: 0.65, ease: EASE }}
            >
              Care begins
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block italic text-red-gradient animate-shimmer"
              initial={{ y: "110%", rotate: 2 }}
              animate={{ y: "0%", rotate: 0 }}
              transition={{ duration: 1.1, delay: 0.8, ease: EASE }}
            >
              with knowledge.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
          className="mt-7 max-w-xl text-balance text-base leading-relaxed text-sage/90 md:text-lg"
        >
          Preparing the next generation of healthcare professionals through knowledge,
          clinical excellence and compassion.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic strength={0.25}>
            <Link
              href="/admissions/apply"
              className="group inline-flex h-13 items-center gap-3 rounded-full bg-pine-red px-7 py-3.5 text-sm font-bold tracking-wide text-ivory shadow-apple-lg transition-all duration-500 hover:-translate-y-0.5 hover:shadow-red-glow"
            >
              Begin Your Application
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Magnetic>
          <Magnetic strength={0.25}>
            <Link
              href="/academics"
              className="group inline-flex items-center gap-3 rounded-full border border-ivory/30 px-7 py-3.5 text-sm font-semibold tracking-wide text-ivory backdrop-blur-sm transition-all duration-500 hover:border-gold hover:text-gold"
            >
              Explore Programs
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Magnetic>
        </motion.div>

        {/* Bottom credential strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-ivory/15 pt-6"
        >
          {["KMU Affiliated", "Clinical Training", "Healthcare Education", "PN&MC Recognized"].map((item) => (
            <span key={item} className="label-xs flex items-center gap-2 text-ivory/60">
              <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
              {item}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="h-5 w-5 text-ivory/50" />
      </motion.div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   MARQUEE — institutional credentials
   ═══════════════════════════════════════════════ */
function CredentialMarquee() {
  const items = [
    "Khyber Medical University Affiliated",
    "Pakistan Nursing & Midwifery Council Recognized",
    "Clinical Training — Ayub Medical Complex · DHQ · IDC",
    "Founded 2021 — Abbottabad",
    "Nursing & Allied Health Sciences",
  ];
  return (
    <div className="border-y border-border/50 bg-ivory-deep/60 py-5 dark:bg-forest-deep/60">
      <Marquee slow>
        {items.map((item, i) => (
          <span key={i} className="mx-8 flex items-center gap-8">
            <span className="label-xs text-foreground/60">{item}</span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold/70" aria-hidden="true" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   WHY PINE HILLS — editorial numbers + pillars
   ═══════════════════════════════════════════════ */
function WhyPineHills() {
  return (
    <section className="relative overflow-hidden bg-background py-24 dark:bg-midnight-blue md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <SectionHeading
          eyebrow="Why Pine Hills"
          title="More than a classroom. A foundation for a life of service."
          description="At Pine Hills Institute, we prepare future healthcare leaders with a strong foundation of knowledge, practical skills, and ethical values."
        />

        {/* Enormous numbers */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border/50 bg-border/50 shadow-apple md:mt-24 lg:grid-cols-4">
          {STATS.map((stat, i) => {
            const Icon = STAT_ICONS[i] || Award;
            return (
              <Reveal key={stat.label} delay={i * 0.1} className="bg-card">
                <div className="group relative h-full p-8 transition-colors duration-500 hover:bg-muted/40 md:p-10">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest-pine/10 text-forest-emerald dark:bg-gold/10 dark:text-gold">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <span className="label-xs text-foreground/45">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-6 font-display text-5xl font-light text-foreground md:text-6xl lg:text-7xl">
                    {stat.label === "Founded" ? (
                      stat.value
                    ) : stat.value.includes("KMU") ? (
                      "KMU"
                    ) : (
                      <Counter value={parseInt(stat.value, 10) || 0} />
                    )}
                    {stat.suffix}
                  </p>
                  <p className="mt-3 text-sm font-semibold tracking-wide text-foreground/80">{stat.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{stat.note}</p>
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gold transition-all duration-700 group-hover:w-full" />
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Pillars temporarily hidden per request — WHY_PINE_HILLS data + ICONS map kept below for later reuse */}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   AFFILIATIONS — real recognitions & partners
   ═══════════════════════════════════════════════ */
const REGULATORY_BODIES = [
  { name: "PN&MC", logo: "/images/site/pnmc-logo.png", full: "Pakistan Nursing & Midwifery Council", url: "https://pnmc.gov.pk/" },
  { name: "HERA", logo: "/images/site/hera-logo.png", full: "Higher Education Regulatory Authority, KP", url: "https://herakp.gov.pk/" },
  { name: "AHPC", logo: "/images/site/ahpc-logo.png", full: "Allied Health Professionals Council Pakistan", url: "https://ahpc.org.pk/" },
  { name: "HEC", logo: "/images/site/hec-logo.png", full: "Higher Education Commission, Pakistan", url: "https://www.hec.gov.pk/" },
];

// DHQ Hospital Abbottabad has no standalone official website — its verified
// Instagram is the real, current home for it online.
const PARTNER_URLS: Record<string, string> = {
  "Ayub Medical Complex": "https://ath.gov.pk/",
  "DHQ Hospital": "https://www.instagram.com/dhq_abbottabad/",
  IDC: "https://idc.net.pk/location/idc-abbottabad/",
};

function AffiliationCard({ logo, name, tag, href }: { logo?: string; name: string; tag: string; href?: string }) {
  const content = (
    <>
      {logo && (
        <div className="flex h-12 items-center justify-center rounded-lg bg-white px-3 py-1.5 shadow-sm">
          { }
          <img src={logo} alt={name} className="h-9 w-auto object-contain" />
        </div>
      )}
      <div>
        <p className="text-sm font-bold text-foreground">{name}</p>
        <p className="label-xs text-muted-foreground">{tag}</p>
      </div>
    </>
  );
  const className =
    "flex h-full flex-col items-center justify-center gap-3 rounded-xl border border-border/50 bg-card px-6 py-6 text-center shadow-apple transition-all duration-500 hover:-translate-y-1 hover:shadow-apple-lg hover:border-gold/40";

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }
  return <div className={className}>{content}</div>;
}

function Affiliations() {
  return (
    <section className="relative bg-botanical-mist py-20 dark:bg-forest-pine md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <Reveal>
          <p className="eyebrow text-center text-gold">Recognized &amp; Affiliated</p>
        </Reveal>

        <Reveal delay={0.1}>
          <a
            href="https://kmu.edu.pk/"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto flex max-w-md flex-col items-center gap-5 rounded-2xl border border-border/50 bg-card p-10 text-center shadow-apple-lg transition-all duration-500 hover:-translate-y-1 hover:border-gold/40"
          >
            <div className="flex h-20 items-center justify-center rounded-xl bg-white px-8 shadow-sm">
              { }
              <img
                src="/images/site/kmu-logo.png"
                alt="Khyber Medical University"
                className="h-14 w-auto object-contain"
              />
            </div>
            <div>
              <p className="font-display text-xl text-foreground">Khyber Medical University</p>
              <p className="label-xs mt-1 text-muted-foreground">Degree-Affiliating University</p>
            </div>
          </a>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="label-xs mt-14 text-center text-muted-foreground">Regulatory &amp; Professional Recognition</p>
        </Reveal>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REGULATORY_BODIES.map((b, i) => (
            <Reveal key={b.name} delay={0.15 + i * 0.05}>
              <AffiliationCard logo={b.logo} name={b.name} tag="Recognized" href={b.url} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="label-xs mt-12 text-center text-muted-foreground">Clinical Training Partners</p>
        </Reveal>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {CLINICAL_PARTNERS.map((p, i) => (
            <Reveal key={p} delay={0.2 + i * 0.05}>
              <AffiliationCard logo={PARTNER_LOGOS[p]} name={p} tag="Clinical Partner" href={PARTNER_URLS[p]} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="label-xs mt-12 text-center text-muted-foreground">Welfare Partner</p>
        </Reveal>
        <div className="mt-5 flex justify-center">
          <div className="w-full max-w-xs">
            <AffiliationCard
              logo="/images/site/one-nation-pakistan-logo.png"
              name="One Nation Pakistan"
              tag="Welfare Partner"
              href="https://1nationpakistan.org/"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PROGRAMS — stacked panels, hover expansion
   ═══════════════════════════════════════════════ */
function ProgramsShowcase() {
  const [active, setActive] = React.useState<string | null>(null);

  return (
    <section className="relative overflow-hidden bg-forest-obsidian py-24 text-ivory grain md:py-36">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 85% 20%, rgba(28,107,89,0.18), transparent), radial-gradient(ellipse 50% 40% at 10% 80%, rgba(201,169,110,0.1), transparent)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Programs"
            title="Choose your path."
            description="Eight healthcare pathways. Two faculties. One standard of excellence."
            dark
          />
          <Reveal delay={0.2}>
            <Link
              href="/academics"
              className="group inline-flex items-center gap-2 rounded-full border border-ivory/20 px-6 py-3 text-sm font-semibold text-ivory transition-all duration-500 hover:border-gold hover:text-gold"
            >
              View all programs
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 md:mt-20">
          {PROGRAMS.map((program, i) => {
            const isActive = active === program.slug;
            return (
              <Reveal key={program.slug} delay={i * 0.05} y={20}>
                <Link
                  href={`/programs/${program.slug}`}
                  onMouseEnter={() => setActive(program.slug)}
                  onMouseLeave={() => setActive(null)}
                  className="group relative block border-t border-ivory/12 py-7 transition-colors duration-500 last:border-b hover:border-gold/30 md:py-9"
                >
                  {/* hover wash */}
                  <span
                    className={cn(
                      "pointer-events-none absolute inset-0 origin-bottom bg-gradient-to-r from-forest-pine/40 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive ? "scale-y-100" : "scale-y-0"
                    )}
                  />
                  <div className="relative grid items-center gap-4 md:grid-cols-[90px_1fr_auto] md:gap-8">
                    <span
                      className={cn(
                        "font-display text-4xl font-light leading-none transition-colors duration-500 md:text-5xl",
                        isActive ? "text-gold" : "text-ivory/25"
                      )}
                    >
                      {program.index}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <h3 className="font-display text-3xl leading-tight text-ivory transition-colors duration-300 group-hover:text-gold md:text-5xl lg:text-6xl">
                          {program.title}
                        </h3>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-sage/60">
                        <span className="label-xs rounded-full border border-ivory/15 px-3 py-1 transition-colors duration-500 group-hover:border-gold/40 group-hover:text-gold">
                          {program.category}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-gold/50" />
                        <span>{program.duration}</span>
                        {program.genderNote && (
                          <>
                            <span className="h-1 w-1 rounded-full bg-gold/50" />
                            <span>Female applicants</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-5">
                      {/* expanding image on hover (desktop) */}
                      <div
                        className={cn(
                          "pointer-events-none hidden overflow-hidden rounded-2xl shadow-apple-lg transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block",
                          isActive ? "h-28 w-48 opacity-100" : "h-0 w-0 opacity-0"
                        )}
                      >
                        { }
                        <img
                          src={program.cardImage}
                          alt=""
                          className="h-full w-full object-cover img-editorial"
                          loading="lazy"
                        />
                      </div>
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ivory/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-obsidian group-hover:shadow-gold-glow">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   HUMAN STORIES — editorial quote + narrative
   ═══════════════════════════════════════════════ */
function HumanStories() {
  return (
    <section className="relative overflow-hidden bg-soft-linen py-24 dark:bg-forest-deep md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <Parallax strength={50} className="relative">
              <ImageReveal direction="up">
                <div className="relative overflow-hidden rounded-2xl shadow-deep">
                  { }
                  <img
                    src="/images/site/clinical-rotation-hospital.jpg"
                    alt="Pine Hills nursing students during clinical rotation at a partner hospital ward"
                    className="aspect-[4/5] w-full object-cover img-editorial"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-obsidian/50 to-transparent" />
                </div>
              </ImageReveal>
            </Parallax>
          </div>

          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="eyebrow text-gold">Human Stories</p>
            </Reveal>
            <blockquote className="mt-6">
              <TextReveal
                text="“Healthcare is not simply a profession."
                className="display-2 text-foreground"
                stagger={0.05}
              />
              <TextReveal
                text="It is a responsibility to humanity.”"
                className="display-2 italic text-gold-gradient"
                delay={0.35}
              />
            </blockquote>
            <Reveal delay={0.4}>
              <p className="mt-8 max-w-lg text-base leading-relaxed text-muted-foreground">
                Every Pine Hills classroom is the first chapter of a story that ends at a
                bedside, in an operating theatre, or in a community clinic — where knowledge
                becomes care, and care becomes impact.
              </p>
            </Reveal>
            <Reveal delay={0.5}>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border/50 bg-card p-5 shadow-apple">
                  <p className="label-xs text-gold">Student → Nurse</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    A journey from classroom to clinical practice, guided at every step.
                  </p>
                </div>
                <div className="rounded-xl border border-border/50 bg-card p-5 shadow-apple">
                  <p className="label-xs text-gold">Theory → Bedside</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Real rotations in Ayub Medical Complex, DHQ and IDC hospitals.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.6}>
              <Link
                href="/about"
                className="group mt-10 inline-flex items-center gap-2 text-sm font-bold text-forest-emerald transition-colors hover:text-gold dark:text-gold"
              >
                Discover our story
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   VIDEO — real Pine Hills video (Facebook embed)
   ═══════════════════════════════════════════════ */
function VideoShowcase() {
  return (
    <section className="relative bg-background py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
        <Reveal>
          <p className="eyebrow text-gold">Watch</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 font-display text-3xl text-foreground md:text-4xl">
            Pine Hills, in motion.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mx-auto mt-10 aspect-video overflow-hidden rounded-2xl border border-border/50 bg-card shadow-apple-lg">
            <iframe
              src="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2FPineHillsINAHS%2Fvideos%2F882591296014845%2F&show_text=false"
              className="h-full w-full"
              style={{ border: "none", overflow: "hidden" }}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              title="Pine Hills Institute of Nursing & Allied Health Sciences"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   CLINICAL JOURNEY — sticky storytelling
   ═══════════════════════════════════════════════ */
const JOURNEY_STEPS = [
  {
    step: "01",
    title: "Classroom",
    description: "Foundational sciences — anatomy, physiology, pharmacology — taught by dedicated faculty.",
    image: "/images/site/college-nursing.jpg",
  },
  {
    step: "02",
    title: "Simulation Lab",
    description: "Skill labs and high-fidelity practice where procedures are perfected safely.",
    image: "/images/site/labs-training.jpg",
  },
  {
    step: "03",
    title: "Clinical Rotation",
    description: "Real hospital exposure at Ayub Medical Complex, DHQ and IDC under senior mentorship.",
    image: "/images/site/clinical-rotation-hospital.jpg",
  },
  {
    step: "04",
    title: "Professional Practice",
    description: "Graduation into confident, employable healthcare professionals — in Pakistan and abroad.",
    image: "/images/site/campus-main.jpg",
  },
];

function ClinicalJourney() {
  return (
    <section className="relative overflow-hidden bg-ivory-deep/50 py-24 dark:bg-forest-deep md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <SectionHeading
          eyebrow="Clinical Experience"
          title="From simulation to the real world."
          description="Our educational journey is engineered so that confidence is built long before the first real patient."
          align="center"
        />

        <div className="mt-16 grid gap-10 md:mt-24 lg:grid-cols-4">
          {JOURNEY_STEPS.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.12}>
              <div className="group relative">
                {/* connector */}
                {i < JOURNEY_STEPS.length - 1 && (
                  <div className="absolute left-full top-10 hidden h-px w-full bg-gradient-to-r from-gold/50 to-transparent lg:block" aria-hidden="true" />
                )}
                <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card shadow-apple transition-all duration-500 hover:-translate-y-1.5 hover:shadow-apple-lg">
                  <div className="relative h-52 overflow-hidden">
                    { }
                    <img
                      src={s.image}
                      alt={s.title}
                      className="h-full w-full object-cover img-editorial transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-obsidian/70 to-transparent" />
                    <span className="absolute bottom-4 left-5 font-display text-4xl text-gold">{s.step}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl text-foreground">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Partners */}
        <Reveal delay={0.3}>
          <div className="mt-16 flex flex-col items-center gap-6 md:mt-20">
            <p className="label-xs text-muted-foreground">Clinical exposure through</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {CLINICAL_PARTNERS.map((p) => (
                <span
                  key={p}
                  className="rounded-full border border-border/60 bg-card px-6 py-3 font-display text-xl text-foreground/80 shadow-apple"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   CAMPUS PREVIEW — luxury prospectus grid
   ═══════════════════════════════════════════════ */
function CampusPreview() {
  const cards = [
    { title: "Campus", image: "/images/site/hero-campus.jpg", size: "lg:col-span-2 lg:row-span-2", height: "h-72 lg:h-full" },
    { title: "Laboratories", image: "/images/site/campus-library.jpg", size: "", height: "h-52" },
    { title: "Academics", image: "/images/site/college-nursing.jpg", size: "", height: "h-52" },
    { title: "Clinical Training", image: "/images/site/campus-4.webp", size: "lg:col-span-2", height: "h-52" },
  ];
  return (
    <section className="relative bg-background py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Campus"
            title="A campus built for focus."
            description="State-of-the-art labs, digital classrooms, library resources and hostel facilities."
          />
          <Reveal delay={0.2}>
            <Link
              href="/campus"
              className="group inline-flex items-center gap-2 rounded-full border border-border/60 px-6 py-3 text-sm font-semibold text-foreground transition-all duration-500 hover:border-gold hover:text-gold"
            >
              Explore campus life
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 md:mt-20 lg:grid-cols-4 lg:grid-rows-2">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 0.1} className={card.size}>
              <Link
                href="/campus"
                className="group relative block overflow-hidden rounded-2xl shadow-apple"
              >
                { }
                <img
                  src={card.image}
                  alt={card.title}
                  className={`w-full object-cover img-editorial transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] ${card.height}`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-obsidian/75 via-forest-obsidian/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-display text-2xl text-ivory md:text-3xl">{card.title}</p>
                  <p className="label-xs mt-1 translate-y-2 text-gold opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    Discover →
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   LEADERSHIP — the people behind the vision
   ═══════════════════════════════════════════════ */
function LeadershipPreview() {
  return (
    <section className="relative overflow-hidden bg-forest-obsidian py-24 text-ivory grain md:py-36">
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-8">
        <SectionHeading
          eyebrow="Leadership"
          title="The people behind the vision."
          description="Four decades of educational leadership, committed to a single mission: healthcare education that serves humanity."
          dark
        />

        <div className="mt-14 grid gap-6 md:mt-20 lg:grid-cols-3">
          {LEADERSHIP.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.12}>
              <Link href="/about#leadership" className="group block">
                <div className="relative overflow-hidden rounded-2xl">
                  { }
                  <img
                    src={person.photo}
                    alt={`${person.name} — ${person.role}`}
                    className="aspect-[3/4] w-full object-cover object-top img-editorial transition-all duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-obsidian/90 via-forest-obsidian/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                    <p className="label-xs text-gold">{person.role}</p>
                    <p className="mt-2 font-display text-2xl text-ivory md:text-3xl">{person.name}</p>
                    <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-sage/80 opacity-0 transition-all duration-700 group-hover:max-h-32 group-hover:opacity-100">
                      {person.excerpt.slice(0, 130)}…{" "}
                      <span className="font-semibold text-gold">Read full message</span>
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   NEWS — journal preview
   ═══════════════════════════════════════════════ */
function NewsPreview() {
  return (
    <section className="bg-background py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Journal"
            title="Insights & updates."
            description="Perspectives on healthcare education from the Pine Hills editorial desk."
          />
          <Reveal delay={0.2}>
            <Link
              href="/news"
              className="group inline-flex items-center gap-2 rounded-full border border-border/60 px-6 py-3 text-sm font-semibold text-foreground transition-all duration-500 hover:border-gold hover:text-gold"
            >
              All articles
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:mt-20 lg:grid-cols-2">
          {NEWS.map((article, i) => (
            <Reveal key={article.slug} delay={i * 0.12}>
              <Link
                href={`/news/${article.slug}`}
                className="group grid overflow-hidden rounded-2xl border border-border/50 bg-card shadow-apple transition-all duration-500 hover:-translate-y-1 hover:shadow-apple-lg sm:grid-cols-2"
              >
                <div className="relative h-52 overflow-hidden sm:h-full">
                  { }
                  <img
                    src={article.cover}
                    alt={article.title}
                    className="h-full w-full object-cover img-editorial transition-transform duration-[1.1s] group-hover:scale-[1.06]"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 md:p-7">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-muted px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground/70">
                        {article.category}
                      </span>
                      <span className="text-xs text-muted-foreground">{article.readMinutes} min read</span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl leading-snug text-foreground transition-colors duration-300 group-hover:text-forest-emerald dark:group-hover:text-gold">
                      {article.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest-emerald dark:text-gold">
                    Read article
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   ADMISSIONS CTA — conversion section
   ═══════════════════════════════════════════════ */
function AdmissionsCTA() {
  return (
    <section className="relative overflow-hidden bg-forest-pine py-24 text-ivory md:py-36 grain">
      {/* ambient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 80% 20%, rgba(201,169,110,0.16), transparent), radial-gradient(ellipse 60% 50% at 15% 85%, rgba(7,21,18,0.5), transparent)",
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal>
              <p className="eyebrow text-gold">Admissions · Fall 2025</p>
            </Reveal>
            <TextReveal
              text="Your future in healthcare starts here."
              className="display-1 mt-6 text-ivory"
              stagger={0.06}
            />
            <Reveal delay={0.35}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-sage/85 md:text-lg">
                Seats are limited — secure your future in Nursing &amp; Allied Health Sciences.
                Check your eligibility, explore fees transparently, and apply in minutes.
              </p>
            </Reveal>
            <Reveal delay={0.45}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Magnetic strength={0.25}>
                  <Link
                    href="/admissions/apply"
                    className="group inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-bold tracking-wide text-forest-obsidian shadow-gold-glow transition-transform duration-500 hover:scale-[1.03]"
                  >
                    Start Your Application
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </Magnetic>
                <Link
                  href="/admissions/criteria"
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-8 py-4 text-sm font-semibold text-ivory transition-all duration-500 hover:border-gold hover:text-gold"
                >
                  Check Eligibility
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Steps panel */}
          <Reveal delay={0.25}>
            <div className="rounded-2xl border border-ivory/15 bg-forest-obsidian/50 p-7 shadow-deep backdrop-blur-sm md:p-8">
              <p className="label-xs text-gold">The Process</p>
              <div className="mt-6 space-y-0">
                {[
                  { n: "01", t: "Check Eligibility", d: "Match your qualifications to programs" },
                  { n: "02", t: "Choose Your Program", d: "Eight pathways, one standard" },
                  { n: "03", t: "Submit Application", d: "Online or at the admission office" },
                  { n: "04", t: "Begin Your Journey", d: "Merit list → fee submission → enrollment" },
                ].map((step, i) => (
                  <div key={step.n} className="relative flex gap-5 pb-7 last:pb-0">
                    {i < 3 && (
                      <span className="absolute left-[15px] top-9 h-full w-px bg-ivory/15" aria-hidden="true" />
                    )}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 text-[11px] font-bold text-gold">
                      {step.n}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ivory">{step.t}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-sage/70">{step.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PAGE COMPOSITION
   ═══════════════════════════════════════════════ */
export function HomePage() {
  return (
    <>
      <Hero />
      <CredentialMarquee />
      <WhyPineHills />
      <Affiliations />
      <ProgramsShowcase />
      <HumanStories />
      {/* VideoShowcase, ClinicalJourney, CampusPreview, LeadershipPreview, NewsPreview, AdmissionsCTA temporarily hidden per request — functions kept below for later reuse */}
    </>
  );
}
