"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Loader2,
  CheckCircle2,
  Facebook,
  Linkedin,
  Instagram,
} from "lucide-react";
import { Reveal, TextReveal, EASE } from "@/components/motion";
import { SITE } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

export function ContactPage() {
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [form, setForm] = React.useState({ name: "", email: "", phone: "", subject: "", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      toast({ title: "Message sent", description: "We'll respond as soon as possible." });
    } catch (err) {
      toast({
        title: "Something went wrong",
        description: err instanceof Error ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const channels = [
    {
      icon: Phone,
      label: "Phone",
      lines: [SITE.phone1, SITE.phone2],
      href: `tel:${SITE.phone2.replace(/\s/g, "")}`,
    },
    {
      icon: Mail,
      label: "Email",
      lines: [SITE.email],
      href: `mailto:${SITE.email}`,
    },
    {
      icon: MapPin,
      label: "Visit Us",
      lines: [SITE.address],
      href: SITE.mapsUrl,
    },
    {
      icon: Clock,
      label: "Working Hours",
      lines: ["Monday to Saturday", "08:00 AM to 03:00 PM · Sunday off"],
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-midnight-blue text-ivory grain">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 75% 15%, rgba(22,75,74,0.12), transparent), radial-gradient(ellipse 50% 40% at 20% 90%, rgba(185,154,98,0.08), transparent)",
          }}
        />
        <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-44">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow flex items-center gap-3 text-gold"
          >
            <span className="h-px w-12 bg-gold/60" />
            Contact
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="display-1 mt-6 max-w-4xl text-ivory"
          >
            Get in touch{" "}
            <span className="italic text-gold-gradient">with us.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-sage/85 md:text-lg"
          >
            Questions about admissions, programs or campus life? Our doors — and our
            inbox — are open.
          </motion.p>
        </div>
      </section>

      {/* Channels */}
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((channel, i) => (
              <Reveal key={channel.label} delay={i * 0.08}>
                <a
                  href={channel.href || undefined}
                  target={channel.href?.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col rounded-2xl border border-border/50 bg-card p-7 shadow-apple transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-apple-lg"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-pine/10 text-forest-emerald transition-colors group-hover:bg-gold/15 group-hover:text-gold dark:bg-gold/10 dark:text-gold">
                    <channel.icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <p className="label-xs mt-5 text-muted-foreground">{channel.label}</p>
                  <div className="mt-2 space-y-0.5">
                    {channel.lines.map((line) => (
                      <p key={line} className="text-sm font-semibold leading-relaxed text-foreground">
                        {line}
                      </p>
                    ))}
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Form + map */}
          <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              {submitted ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-gold/40 bg-card p-10 text-center shadow-deep">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-forest-emerald/12 dark:bg-gold/12">
                    <CheckCircle2 className="h-8 w-8 text-forest-emerald dark:text-gold" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl text-foreground">Message sent.</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                    Thank you for reaching out. Our team will get back to you during working
                    hours.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="mt-8 rounded-full">
                    Send another message
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-border/50 bg-card p-7 shadow-apple-lg md:p-9"
                >
                  <p className="eyebrow text-gold">Message Us</p>
                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="ct-name">Name *</Label>
                      <Input
                        id="ct-name"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="h-12 rounded-xl border-border/60 bg-background text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ct-email">Email *</Label>
                      <Input
                        id="ct-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="h-12 rounded-xl border-border/60 bg-background text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ct-phone">Phone</Label>
                      <Input
                        id="ct-phone"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="03XX-XXXXXXX"
                        className="h-12 rounded-xl border-border/60 bg-background text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ct-subject">Subject</Label>
                      <Input
                        id="ct-subject"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="Admissions, programs…"
                        className="h-12 rounded-xl border-border/60 bg-background text-sm"
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="ct-msg">Message *</Label>
                      <Textarea
                        id="ct-msg"
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="How can we help?"
                        className="min-h-[140px] rounded-xl border-border/60 bg-background text-sm"
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="mt-8 h-13 w-full rounded-full bg-forest-pine text-sm font-bold text-ivory shadow-apple transition-all hover:shadow-gold-glow disabled:opacity-50 dark:bg-gold dark:text-forest-obsidian"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Submit
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </Reveal>

            {/* Map + socials */}
            <Reveal delay={0.15}>
              <div className="flex h-full flex-col gap-6">
                <div className="relative flex-1 overflow-hidden rounded-2xl border border-border/50 shadow-apple">
                  <iframe
                    title="Pine Hills INAHS location map"
                    src="https://maps.google.com/maps?q=Pine%20Hills%20Kalapul%20Murree%20Rd%20Abbottabad&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    className="h-full min-h-[320px] w-full grayscale-[35%] transition-all duration-700 hover:grayscale-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="rounded-2xl border border-border/50 bg-card p-6 shadow-apple">
                  <p className="label-xs text-muted-foreground">Follow Pine Hills</p>
                  <div className="mt-4 flex gap-3">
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
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-border/60 text-foreground/70 transition-all duration-300 hover:border-gold hover:text-gold hover:shadow-gold-glow"
                      >
                        <s.icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
