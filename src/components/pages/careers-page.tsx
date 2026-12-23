"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  HeartHandshake,
  Building2,
  Loader2,
  Send,
  Upload,
  CheckCircle2,
} from "lucide-react";
import { Reveal, TextReveal, SectionHeading, EASE } from "@/components/motion";
import { CAREER_SUBJECTS, SITE } from "@/lib/site-content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

const PERKS = [
  {
    icon: GraduationCap,
    title: "Shape Future Healers",
    desc: "Teach and mentor the next generation of Pakistan's healthcare workforce.",
  },
  {
    icon: HeartHandshake,
    title: "A Culture of Care",
    desc: "An institution built on empathy, professionalism and ethical responsibility.",
  },
  {
    icon: Building2,
    title: "Modern Facilities",
    desc: "Well-equipped laboratories, skill labs and digital classrooms.",
  },
];

export function CareersPage() {
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [form, setForm] = React.useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    cnic: "",
    address: "",
    experience: "",
  });
  const [cvFile, setCvFile] = React.useState<File | null>(null);

  const set = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/careers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          cvName: cvFile?.name || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setSubmitted(true);
      toast({ title: "Application sent", description: "We'll be in touch soon." });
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

  const inputCls =
    "h-12 rounded-xl border-border/60 bg-background text-sm transition-all focus:border-gold/60 focus:ring-gold/20";

  return (
    <>
      <section className="relative overflow-hidden bg-deep-burgundy text-ivory grain">
        <div className="absolute inset-0">
          { }
          <img
            src="/images/site/careers.jpg"
            alt=""
            className="h-full w-full object-cover opacity-30 img-editorial"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-burgundy/70 via-deep-burgundy/80 to-deep-burgundy" />
        </div>
        <div className="relative mx-auto max-w-[1440px] px-5 pb-20 pt-32 md:px-8 md:pb-28 md:pt-44">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow flex items-center gap-3 text-gold"
          >
            <span className="h-px w-12 bg-gold/60" />
            Careers
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="display-1 mt-6 max-w-4xl text-ivory"
          >
            Teach the ones who{" "}
            <span className="italic text-gold-gradient">will heal.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-sage/85 md:text-lg"
          >
            Join the Pine Hills faculty. We're always looking for dedicated educators and
            healthcare professionals committed to excellence.
          </motion.p>
        </div>
      </section>

      {/* Perks */}
      <section className="bg-soft-linen py-20 dark:bg-forest-medical md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {PERKS.map((perk, i) => (
              <Reveal key={perk.title} delay={i * 0.1}>
                <div className="group h-full rounded-2xl border border-border/50 bg-card p-8 shadow-apple transition-all duration-500 hover:-translate-y-1 hover:shadow-apple-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-pine/10 text-forest-emerald dark:bg-gold/10 dark:text-gold">
                    <perk.icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-foreground">{perk.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{perk.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Application form */}
      <section id="apply" className="scroll-mt-24 bg-warm-sand py-20 dark:bg-forest-pine md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <Reveal>
                <p className="eyebrow flex items-center gap-2 text-gold">
                  <Briefcase className="h-4 w-4" />
                  Current Openings
                </p>
              </Reveal>
              <TextReveal
                text="Apply now."
                className="display-2 mt-5 text-foreground"
              />
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                  We invite applications for teaching positions across our academic
                  departments. Submit your details and CV — our team reviews every
                  application personally.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="mt-8 space-y-3">
                  <p className="label-xs text-muted-foreground">Teaching Subjects</p>
                  <div className="flex flex-wrap gap-2">
                    {CAREER_SUBJECTS.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-border/60 bg-card px-4 py-2 text-xs font-semibold text-foreground/75 shadow-apple"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.4}>
                <div className="mt-10 rounded-2xl border border-border/50 bg-card p-6 shadow-apple">
                  <p className="label-xs text-gold">HR Contact</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {SITE.email}
                    <br />
                    {SITE.phone1} · {SITE.phone2}
                    <br />
                    {SITE.address}
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              {submitted ? (
                <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-2xl border border-gold/40 bg-card p-10 text-center shadow-deep">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-forest-emerald/12 dark:bg-gold/12">
                    <CheckCircle2 className="h-8 w-8 text-forest-emerald dark:text-gold" />
                  </div>
                  <h3 className="mt-6 font-display text-3xl text-foreground">Application sent.</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                    Thank you for your interest in joining Pine Hills. Our HR team will
                    review your application and reach out.
                  </p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    variant="outline"
                    className="mt-8 rounded-full"
                  >
                    Submit another application
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-border/50 bg-card p-7 shadow-apple-lg md:p-9"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="c-fullName">Full Name *</Label>
                      <Input
                        id="c-fullName"
                        required
                        value={form.fullName}
                        onChange={(e) => set("fullName")(e.target.value)}
                        placeholder="Your full name"
                        className={inputCls}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="c-email">Email Address *</Label>
                      <Input
                        id="c-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => set("email")(e.target.value)}
                        placeholder="you@example.com"
                        className={inputCls}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="c-phone">Phone *</Label>
                      <Input
                        id="c-phone"
                        required
                        value={form.phone}
                        onChange={(e) => set("phone")(e.target.value)}
                        placeholder="03XX-XXXXXXX"
                        className={inputCls}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Teaching Subject *</Label>
                      <Select value={form.subject} onValueChange={set("subject")} required>
                        <SelectTrigger className={inputCls}>
                          <SelectValue placeholder="Select subject" />
                        </SelectTrigger>
                        <SelectContent>
                          {CAREER_SUBJECTS.map((s) => (
                            <SelectItem key={s} value={s}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="c-cnic">CNIC</Label>
                      <Input
                        id="c-cnic"
                        value={form.cnic}
                        onChange={(e) => set("cnic")(e.target.value)}
                        placeholder="XXXXX-XXXXXXX-X"
                        className={inputCls}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="c-address">Address</Label>
                      <Input
                        id="c-address"
                        value={form.address}
                        onChange={(e) => set("address")(e.target.value)}
                        placeholder="City, area"
                        className={inputCls}
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="c-exp">Job Experience</Label>
                      <Textarea
                        id="c-exp"
                        value={form.experience}
                        onChange={(e) => set("experience")(e.target.value)}
                        placeholder="Please explain your job experience…"
                        className="min-h-[110px] rounded-xl border-border/60 bg-background text-sm"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <Label htmlFor="c-cv">Upload CV (optional)</Label>
                      <label
                        htmlFor="c-cv"
                        className="mt-2 flex cursor-pointer items-center justify-center gap-3 rounded-xl border border-dashed border-border/70 bg-background px-6 py-8 text-sm text-muted-foreground transition-all hover:border-gold/50 hover:text-gold"
                      >
                        <Upload className="h-5 w-5" />
                        {cvFile ? cvFile.name : "Click to upload your CV (PDF, DOC)"}
                      </label>
                      <input
                        id="c-cv"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        className="sr-only"
                        onChange={(e) => setCvFile(e.target.files?.[0] || null)}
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
                        Submit Now
                        <Send className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
