"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, Menu, X, ChevronDown, Phone, Mail, MapPin, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { NAV_LINKS, PROGRAMS, SITE } from "@/lib/site-content";
import { Magnetic } from "@/components/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className={cn(
        "relative flex h-11 w-11 items-center justify-center rounded-full border border-border/60 text-foreground/80 transition-all duration-500 hover:border-gold/60 hover:text-gold",
        className
      )}
    >
      {mounted && theme === "dark" ? (
        <Sun className="h-4 w-4" />
      ) : (
        <Moon className="h-4 w-4" />
      )}
    </button>
  );
}

const ACADEMICS_MENU = [
  {
    group: "Nursing",
    items: PROGRAMS.filter((p) => p.department === "nursing").map((p) => ({
      label: p.title,
      href: `/programs/${p.slug}`,
      duration: p.duration,
    })),
  },
  {
    group: "Allied Health Sciences",
    items: PROGRAMS.filter((p) => p.department === "allied-health").map((p) => ({
      label: p.title,
      href: `/programs/${p.slug}`,
      duration: p.duration,
    })),
  },
];

const ADMISSIONS_MENU = [
  { label: "How to Apply", href: "/admissions", desc: "Five simple steps to your seat" },
  { label: "Admission Criteria", href: "/admissions/criteria", desc: "Eligibility for every program" },
  { label: "Admission Schedule", href: "/admissions/schedule", desc: "Spring & Fall intake dates" },
  { label: "Fee Structure", href: "/admissions/fees", desc: "Transparent semester-wise fees" },
  { label: "Apply Online", href: "/admissions/apply", desc: "Begin your application" },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false); // mobile menu
  const [mega, setMega] = React.useState<string | null>(null);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  React.useEffect(() => {
    setOpen(false);
    setMega(null);
  }, [pathname]);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* ── Top utility bar ── */}
      <div className="hidden bg-forest-deep text-ivory/70 lg:block">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-8">
          <div className="flex items-center gap-6 text-[11px] tracking-wide">
            <span className="flex items-center gap-1.5">
              <Phone className="h-3 w-3 text-gold" />
              {SITE.phone1} · {SITE.phone2}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-gold" />
              {SITE.address}
            </span>
          </div>
          <div className="flex items-center gap-5 text-[11px] tracking-wide">
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-1.5 transition-colors hover:text-gold">
              <Mail className="h-3 w-3 text-gold" />
              {SITE.email}
            </a>
            <span className="h-3 w-px bg-ivory/20" />
            <a href={SITE.qecKmu} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
              QEC KMU
            </a>
            <a href={SITE.studentPortal} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
              Student Login
            </a>
            <a href={SITE.staffPortal} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
              Staff Login
            </a>
          </div>
        </div>
      </div>

      {/* ── Main navigation ── */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-500",
          scrolled
            ? "border-b border-border/60 bg-background/85 shadow-apple backdrop-blur-xl supports-[backdrop-filter]:bg-background/70"
            : "border-b border-transparent bg-transparent"
        )}
        onMouseLeave={() => setMega(null)}
      >
        <div className="mx-auto flex h-[92px] max-w-[1440px] items-center justify-between px-5 md:px-8">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3.5" aria-label="Pine Hills Home">
            <span className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-gold/30 bg-forest-deep/95 shadow-gold-glow transition-transform duration-500 group-hover:scale-105">
              { }
              <img
                src="/images/site/logo.png"
                alt="Pine Hills Institute of Nursing & Allied Health Sciences logo"
                className="h-[52px] w-[52px] object-contain"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[32px] font-medium tracking-wide text-foreground">
                PINE HILLS
              </span>
              <span className="label-xs mt-1.5 text-[12px] text-gold">Institute of Nursing & Allied Health</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1.5 xl:flex" aria-label="Primary">
            <div onMouseEnter={() => setMega("about")}>
              <Link
                href="/about"
                className={cn(
                  "nav-link rounded-full px-4 py-2.5 text-[14px] font-medium tracking-wide transition-colors",
                  isActive("/about") ? "text-gold" : "text-foreground/75 hover:text-foreground"
                )}
              >
                About
              </Link>
            </div>
            <div onMouseEnter={() => setMega("academics")}>
              <button
                className={cn(
                  "flex items-center gap-1 rounded-full px-4 py-2.5 text-[14px] font-medium tracking-wide transition-colors",
                  isActive("/academics") || isActive("/programs")
                    ? "text-gold"
                    : "text-foreground/75 hover:text-foreground"
                )}
              >
                Academics
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", mega === "academics" && "rotate-180")} />
              </button>
            </div>
            <div onMouseEnter={() => setMega("admissions")}>
              <button
                className={cn(
                  "flex items-center gap-1 rounded-full px-4 py-2.5 text-[14px] font-medium tracking-wide transition-colors",
                  isActive("/admissions") ? "text-gold" : "text-foreground/75 hover:text-foreground"
                )}
              >
                Admissions
                <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", mega === "admissions" && "rotate-180")} />
              </button>
            </div>
            <div onMouseEnter={() => setMega(null)}>
              <Link
                href="/campus"
                className={cn(
                  "rounded-full px-4 py-2.5 text-[14px] font-medium tracking-wide transition-colors",
                  isActive("/campus") ? "text-gold" : "text-foreground/75 hover:text-foreground"
                )}
              >
                Campus Life
              </Link>
            </div>
            <div onMouseEnter={() => setMega(null)}>
              <Link
                href="/news"
                className={cn(
                  "rounded-full px-4 py-2.5 text-[14px] font-medium tracking-wide transition-colors",
                  isActive("/news") ? "text-gold" : "text-foreground/75 hover:text-foreground"
                )}
              >
                News
              </Link>
            </div>
            <div onMouseEnter={() => setMega(null)}>
              <Link
                href="/contact"
                className={cn(
                  "rounded-full px-4 py-2.5 text-[14px] font-medium tracking-wide transition-colors",
                  isActive("/contact") ? "text-gold" : "text-foreground/75 hover:text-foreground"
                )}
              >
                Contact
              </Link>
            </div>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Magnetic strength={0.25} className="hidden sm:block">
              <Link href="/admissions/apply">
                <Button
                  size="sm"
                  className="group relative h-11 overflow-hidden rounded-full bg-forest-pine px-6 text-[14px] font-semibold tracking-wide text-ivory shadow-apple transition-all duration-500 hover:shadow-gold-glow dark:bg-gold dark:text-forest-obsidian"
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    Apply Now
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Button>
              </Link>
            </Magnetic>
            <button
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border/60 xl:hidden"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* ── Mega menu: Academics ── */}
        <AnimatePresence>
          {mega === "academics" && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 right-0 top-full hidden border-b border-border/60 bg-background/95 shadow-apple-lg backdrop-blur-xl xl:block"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-[240px_1fr_300px] gap-12 px-8 py-10">
                <div>
                  <p className="eyebrow text-gold">Academics</p>
                  <Link href="/academics" className="link-editorial mt-4 inline-block font-display text-3xl text-foreground">
                    All Programs
                  </Link>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Eight healthcare pathways across nursing and allied health sciences.
                  </p>
                  <Link
                    href="/academics"
                    className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-gold"
                  >
                    Explore Academics
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-x-12 gap-y-8">
                  {ACADEMICS_MENU.map((group) => (
                    <div key={group.group}>
                      <p className="label-xs mb-4 text-muted-foreground">{group.group}</p>
                      <ul className="space-y-2.5">
                        {group.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="group flex items-baseline justify-between gap-4 rounded-lg px-3 py-2 transition-colors hover:bg-muted/60"
                            >
                              <span className="text-sm font-medium text-foreground/90 group-hover:text-gold">
                                {item.label}
                              </span>
                              <span className="label-xs text-muted-foreground">{item.duration.split("·")[0]}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="relative overflow-hidden rounded-2xl">
                  { }
                  <img
                    src="/images/site/nurses.jpg"
                    alt="Nursing education at Pine Hills"
                    className="h-full w-full object-cover img-editorial"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-obsidian/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-display text-lg text-ivory">Choose your path</p>
                    <p className="text-xs text-sage">A life of service begins here</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          {mega === "admissions" && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 right-0 top-full hidden border-b border-border/60 bg-background/95 shadow-apple-lg backdrop-blur-xl xl:block"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-[280px_1fr] gap-12 px-8 py-10">
                <div>
                  <p className="eyebrow text-gold">Admissions</p>
                  <p className="mt-4 font-display text-3xl leading-tight text-foreground">
                    Start your journey
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    Fall 2025 admissions are open. Seats are limited.
                  </p>
                  <Link
                    href="/admissions/apply"
                    className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-forest-pine px-5 py-2.5 text-[13px] font-semibold text-ivory transition-shadow hover:shadow-gold-glow dark:bg-gold dark:text-forest-obsidian"
                  >
                    Begin Application
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2 md:grid-cols-3">
                  {ADMISSIONS_MENU.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group rounded-xl p-4 transition-colors hover:bg-muted/60"
                    >
                      <p className="text-sm font-semibold text-foreground/90 group-hover:text-gold">{item.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
          {mega === "about" && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 right-0 top-full hidden border-b border-border/60 bg-background/95 shadow-apple-lg backdrop-blur-xl xl:block"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-[280px_1fr] gap-12 px-8 py-10">
                <div>
                  <p className="eyebrow text-gold">About</p>
                  <p className="mt-4 font-display text-3xl leading-tight text-foreground">
                    The institution
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2 md:grid-cols-3">
                  {[
                    { label: "About Pine Hills", href: "/about", desc: "Mission, vision & values" },
                    { label: "Leadership", href: "/about#leadership", desc: "The people behind the vision" },
                    { label: "Board of Governors", href: "/about#bogs", desc: "Governance & oversight" },
                    { label: "QEC", href: "/qec", desc: "Quality Enhancement Cell" },
                    { label: "Clinical Experience", href: "/about#clinical", desc: "From simulation to real world" },
                    { label: "Careers", href: "/careers", desc: "Join our faculty" },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="group rounded-xl p-4 transition-colors hover:bg-muted/60"
                    >
                      <p className="text-sm font-semibold text-foreground/90 group-hover:text-gold">{item.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col bg-background pt-[92px] xl:hidden"
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="flex-1 overflow-y-auto scroll-area-thin px-6 pb-32 pt-8"
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "flex items-center justify-between border-b border-border/40 py-4 font-display text-3xl",
                        isActive(link.href) ? "text-gold" : "text-foreground"
                      )}
                    >
                      {link.label}
                      <ArrowUpRight className="h-5 w-5 text-gold" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-8 space-y-3">
                <p className="label-xs text-muted-foreground">Programs</p>
                <div className="grid grid-cols-2 gap-2">
                  {PROGRAMS.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/programs/${p.slug}`}
                      className="rounded-xl border border-border/50 bg-card px-4 py-3 text-[13px] font-medium text-foreground/85 transition-colors hover:border-gold/40 hover:text-gold"
                    >
                      {p.shortTitle}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <p className="label-xs text-muted-foreground">Portals</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "QEC KMU", href: SITE.qecKmu },
                    { label: "Student Login", href: SITE.studentPortal },
                    { label: "Staff Login", href: SITE.staffPortal },
                  ].map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-border/50 px-4 py-2 text-xs font-medium text-foreground/75 transition-colors hover:border-gold/40 hover:text-gold"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Bottom CTA */}
            <div className="fixed bottom-0 left-0 right-0 border-t border-border/50 bg-background/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-xl">
              <Link href="/admissions/apply" className="block">
                <Button className="h-12 w-full rounded-full bg-forest-pine text-sm font-semibold text-ivory shadow-apple-lg dark:bg-gold dark:text-forest-obsidian">
                  Begin Your Application
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
