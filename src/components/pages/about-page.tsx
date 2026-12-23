"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, X, Quote } from "lucide-react";
import {
  Reveal,
  TextReveal,
  ImageReveal,
  Parallax,
  SectionHeading,
  EASE,
} from "@/components/motion";
import {
  LEADERSHIP,
  BOGS,
  MISSION,
  VISION,
  ABOUT_INTRO,
  ABOUT_BODY,
  WHY_CHOOSE_INAHS,
  CLINICAL_PARTNERS,
} from "@/lib/site-content";
import { cn } from "@/lib/utils";

/* ─── Leadership profile modal ─── */
function LeadershipModal({
  person,
  onClose,
}: {
  person: (typeof LEADERSHIP)[number] | null;
  onClose: () => void;
}) {
  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = person ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [person, onClose]);

  return (
    <AnimatePresence>
      {person && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-forest-obsidian/80 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative z-10 grid max-h-[88vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-card shadow-deep md:grid-cols-[340px_1fr]"
            role="dialog"
            aria-modal="true"
            aria-label={`${person.name} profile`}
          >
            <div className="relative h-64 md:h-auto">
              { }
              <img
                src={person.photo}
                alt={person.name}
                className="h-full w-full object-cover object-top img-editorial"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-obsidian/60 to-transparent md:bg-gradient-to-r" />
            </div>
            <div className="relative overflow-y-auto p-7 md:p-10 scroll-area-thin">
              <button
                onClick={onClose}
                aria-label="Close profile"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:border-gold hover:text-gold"
              >
                <X className="h-4 w-4" />
              </button>
              <p className="eyebrow text-gold">{person.role}</p>
              <h3 className="mt-3 font-display text-4xl text-foreground">{person.name}</h3>
              <div className="mt-6 flex gap-3">
                <Quote className="h-5 w-5 shrink-0 text-gold/60" />
                <div className="space-y-4">
                  {person.message.split("\n\n").map((para, i) => (
                    <p key={i} className="text-sm leading-relaxed text-muted-foreground">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
              <p className="mt-8 font-display text-xl italic text-gold">— {person.name}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function AboutPage() {
  const [selected, setSelected] = React.useState<(typeof LEADERSHIP)[number] | null>(null);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-forest-pine text-ivory grain">
        <div className="absolute inset-0">
          { }
          <img
            src="/images/site/campus-main.jpg"
            alt=""
            className="h-full w-full object-cover opacity-35 img-editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-pine/70 via-forest-pine/85 to-forest-pine" />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-44">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow flex items-center gap-3 text-gold"
          >
            <span className="h-px w-12 bg-gold/60" />
            About Pine Hills
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="display-1 mt-6 max-w-4xl text-ivory"
          >
            A noble mission,{" "}
            <span className="italic text-gold-gradient">measured in lives touched.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-sage/85 md:text-lg"
          >
            Founded in 2021 in Abbottabad — an institution built on four decades of
            educational leadership and one uncompromising standard: excellence in healthcare.
          </motion.p>
        </div>
      </section>

      {/* ── Intro editorial ── */}
      <section className="bg-background py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <Reveal>
                <p className="eyebrow text-gold">The Institution</p>
              </Reveal>
              <TextReveal
                text="Welcome to Pine Hills INAHS, Abbottabad."
                className="display-2 mt-5 text-foreground"
              />
              <Reveal delay={0.3}>
                <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
                  <p>{ABOUT_INTRO}</p>
                  <p>{ABOUT_BODY}</p>
                </div>
              </Reveal>
            </div>
            <div className="relative">
              <Parallax strength={40}>
                <ImageReveal direction="up">
                  <div className="overflow-hidden rounded-2xl shadow-deep">
                    { }
                    <img
                      src="/images/site/campus-main.jpg"
                      alt="Pine Hills campus in Abbottabad"
                      className="aspect-[4/3] w-full object-cover img-editorial"
                      loading="lazy"
                    />
                  </div>
                </ImageReveal>
              </Parallax>
              <Reveal delay={0.35}>
                <div className="absolute -bottom-8 left-6 rounded-2xl border border-charcoal/10 border-t-2 border-t-pine-red bg-warm-sand p-6 shadow-apple-lg">
                  <p className="font-display text-5xl text-forest-deep">2021</p>
                  <p className="label-xs mt-1 text-charcoal/70">Founded in Abbottabad</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission / Vision ── */}
      <section className="relative overflow-hidden bg-forest-deep py-24 text-ivory grain md:py-32">
        <div className="relative mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-ivory/10 bg-forest-pine/60 p-8 md:p-12">
                <p className="eyebrow text-gold">Our Mission</p>
                <p className="mt-6 font-display text-2xl leading-snug text-ivory md:text-3xl">
                  {MISSION}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-ivory/10 bg-forest-pine/60 p-8 md:p-12">
                <p className="eyebrow text-gold">Our Vision</p>
                <p className="mt-6 font-display text-2xl leading-snug text-ivory md:text-3xl">
                  {VISION}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Why choose grid */}
          <div className="mt-20 md:mt-28">
            <SectionHeading
              eyebrow="Why INAHS"
              title="Six reasons students choose Pine Hills."
              dark
            />
            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ivory/10 bg-ivory/10 md:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_INAHS.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.07} className="bg-forest-pine/70">
                  <div className="h-full p-7 transition-colors duration-500 hover:bg-forest-emerald/50 md:p-8">
                    <span className="font-display text-3xl text-gold/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 font-display text-xl text-ivory">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-sage/70">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section id="leadership" className="scroll-mt-24 bg-background py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <SectionHeading
            eyebrow="Leadership"
            title="The people behind the vision."
            description="Click a portrait to read their message."
          />
          <div className="mt-14 grid gap-6 md:mt-20 lg:grid-cols-3">
            {LEADERSHIP.map((person, i) => (
              <Reveal key={person.name} delay={i * 0.12}>
                <button
                  onClick={() => setSelected(person)}
                  className="group block w-full text-left"
                >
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
                      <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-pine-red opacity-0 transition-all duration-500 group-hover:opacity-100">
                        Read message
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Board of Governors ── */}
      <section id="bogs" className="scroll-mt-24 bg-botanical-mist py-24 dark:bg-forest-deep md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <SectionHeading
            eyebrow="Governance"
            title="Board of Governors (BOGS)"
            description="Oversight from Khyber Pakhtunkhwa's healthcare and education leadership."
          />
          <Reveal delay={0.15}>
            <div className="mt-12 overflow-hidden rounded-2xl border border-border/50 bg-card shadow-apple md:mt-16">
              <div className="overflow-x-auto scroll-area-thin">
                <table className="w-full min-w-[640px]">
                  <thead>
                    <tr className="border-b border-border/60 bg-muted/40">
                      <th className="px-6 py-4 text-left label-xs text-muted-foreground">S. No</th>
                      <th className="px-6 py-4 text-left label-xs text-muted-foreground">Name</th>
                      <th className="px-6 py-4 text-left label-xs text-muted-foreground">Designation</th>
                      <th className="px-6 py-4 text-left label-xs text-muted-foreground">Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BOGS.map((member, i) => (
                      <tr
                        key={i}
                        className="border-b border-border/40 transition-colors last:border-0 hover:bg-muted/30"
                      >
                        <td className="px-6 py-4 text-sm text-muted-foreground">{i + 1}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-foreground">{member.name}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{member.designation}</td>
                        <td className="px-6 py-4">
                          <span
                            className={cn(
                              "rounded-full px-3 py-1 text-[11px] font-bold",
                              member.role === "Chairman"
                                ? "bg-pine-red/15 text-pine-red"
                                : "bg-muted text-foreground/70"
                            )}
                          >
                            {member.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Clinical ── */}
      <section id="clinical" className="scroll-mt-24 bg-background py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <Reveal>
                <p className="eyebrow text-gold">Clinical Affiliations</p>
              </Reveal>
              <TextReveal
                text="Real hospitals. Real patients. Real confidence."
                className="display-2 mt-5 text-foreground"
              />
              <Reveal delay={0.3}>
                <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
                  Pine Hills students receive clinical exposure through leading institutions
                  including {CLINICAL_PARTNERS.join(", ")} — developing professional confidence
                  in real healthcare settings under senior mentorship.
                </p>
              </Reveal>
              <Reveal delay={0.4}>
                <div className="mt-8 flex flex-wrap gap-3">
                  {CLINICAL_PARTNERS.map((p) => (
                    <span
                      key={p}
                      className="rounded-full border border-forest-deep/10 bg-botanical-mist px-5 py-2.5 text-sm font-semibold text-forest-deep/80 shadow-apple"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.5}>
                <Link
                  href="/academics"
                  className="group mt-10 inline-flex items-center gap-2 text-sm font-bold text-forest-emerald transition-colors hover:text-pine-red dark:text-gold dark:hover:text-pine-red"
                >
                  Explore our programs
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
            <Parallax strength={40}>
              <ImageReveal direction="up">
                <div className="overflow-hidden rounded-2xl shadow-deep">
                  { }
                  <img
                    src="/images/site/clinical-rotation-hospital.jpg"
                    alt="Pine Hills nursing students during clinical rotation at a partner hospital ward"
                    className="aspect-[4/5] w-full object-cover img-editorial"
                    loading="lazy"
                  />
                </div>
              </ImageReveal>
            </Parallax>
          </div>
        </div>
      </section>

      <LeadershipModal person={selected} onClose={() => setSelected(null)} />
    </>
  );
}
