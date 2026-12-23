"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Facebook, Instagram, Linkedin, MapPin, Phone, Mail, ArrowUp } from "lucide-react";
import { motion } from "framer-motion";
import { PROGRAMS, SITE } from "@/lib/site-content";
import { TextReveal, Reveal } from "@/components/motion";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-auto overflow-hidden bg-forest-obsidian text-ivory grain">
      {/* Ambient gold glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-30 blur-3xl animate-breathe"
        style={{ background: "radial-gradient(ellipse, rgba(201,169,110,0.22), transparent 70%)" }}
        aria-hidden="true"
      />

      {/* ── CTA band ── */}
      <div className="relative border-b border-ivory/10">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-8 md:py-24">
          <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <Reveal>
                <p className="eyebrow text-gold">Pine Hills · Abbottabad</p>
              </Reveal>
              <TextReveal
                text="Build a career that"
                className="display-1 mt-5 text-ivory"
              />
              <TextReveal
                text="serves humanity."
                className="display-1 italic text-gold-gradient animate-shimmer"
                delay={0.3}
              />
            </div>
            <Reveal delay={0.2}>
              <Link
                href="/admissions/apply"
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-gold px-8 text-sm font-bold tracking-wide text-forest-obsidian shadow-gold-glow transition-all duration-500 hover:scale-[1.03]"
              >
                Apply Now
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div className="relative mx-auto max-w-[1440px] px-5 py-14 md:px-8 md:py-20">
        <div className="grid items-start gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-gold/30 bg-forest-deep">
                { }
                <img src="/images/site/logo.png" alt="Pine Hills logo" className="h-10 w-10 object-contain" />
              </span>
              <div className="leading-tight">
                <p className="font-display text-2xl text-ivory">PINE HILLS</p>
                <p className="label-xs text-gold">Institute of Nursing & Allied Health</p>
              </div>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-sage/75">
              Affiliated with Khyber Medical University (KMU) — dedicated to excellence in
              nursing and allied health education since 2021.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: Facebook, href: SITE.socials.facebook, label: "Facebook" },
                { icon: Linkedin, href: SITE.socials.linkedin, label: "LinkedIn" },
                { icon: Instagram, href: SITE.socials.instagram, label: "Instagram" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 text-sage/80 transition-all duration-300 hover:border-gold/50 hover:text-gold hover:shadow-gold-glow"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <p className="label-xs text-gold">Programs</p>
            <ul className="mt-5 space-y-3">
              {PROGRAMS.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/programs/${p.slug}`}
                    className="link-editorial text-sm text-sage/80 transition-colors hover:text-ivory"
                  >
                    {p.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="label-xs text-gold">Explore</p>
              <ul className="mt-5 space-y-3">
                {[
                  { label: "About Us", href: "/about" },
                  { label: "Academics", href: "/academics" },
                  { label: "Campus Life", href: "/campus" },
                  { label: "News & Journal", href: "/news" },
                  { label: "QEC", href: "/qec" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-editorial text-sm text-sage/80 transition-colors hover:text-ivory">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label-xs text-gold">Admissions</p>
              <ul className="mt-5 space-y-3">
                {[
                  { label: "Admissions", href: "/admissions" },
                  { label: "Criteria", href: "/admissions/criteria" },
                  { label: "Fee Structure", href: "/admissions/fees" },
                  { label: "Careers", href: "/careers" },
                  { label: "Contact", href: "/contact" },
                  { label: "CMS Login", href: "/cms" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="link-editorial text-sm text-sage/80 transition-colors hover:text-ivory">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="label-xs text-gold">Contact</p>
            <ul className="mt-5 space-y-4 text-sm text-sage/80">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>
                  {SITE.phone1}
                  <br />
                  {SITE.phone2}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-ivory">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ivory"
                >
                  {SITE.address}
                </a>
              </li>
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-sage/60">{SITE.hours}</p>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative border-t border-ivory/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-sage/55 md:flex-row md:px-8">
          <p>
            © {year} Pine Hills INAHS · All Rights Reserved
          </p>
          <div className="flex items-center gap-5">
            <a href={SITE.studentPortal} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
              Student Login
            </a>
            <a href={SITE.staffPortal} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
              Staff Login
            </a>
            <a href={SITE.qecKmu} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
              QEC KMU
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Scroll to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 text-sage/70 transition-all hover:border-gold/50 hover:text-gold"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
