"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Send, Loader2, ShieldCheck } from "lucide-react";
import { Reveal, EASE } from "@/components/motion";
import { PROGRAMS, SITE } from "@/lib/site-content";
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

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  cnic: string;
  dob: string;
  gender: string;
  address: string;
  city: string;
  programSlug: string;
  qualification: string;
  marksObtained: string;
  guardianName: string;
  guardianPhone: string;
  message: string;
};

const INITIAL: FormState = {
  fullName: "",
  email: "",
  phone: "",
  cnic: "",
  dob: "",
  gender: "",
  address: "",
  city: "",
  programSlug: "",
  qualification: "",
  marksObtained: "",
  guardianName: "",
  guardianPhone: "",
  message: "",
};

export function ApplyPage() {
  const [form, setForm] = React.useState<FormState>(INITIAL);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [applicationNo, setApplicationNo] = React.useState("");

  const set = (key: keyof FormState) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          marksObtained: form.marksObtained ? parseInt(form.marksObtained, 10) : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setApplicationNo(data.applicationNo);
      setSubmitted(true);
      setForm(INITIAL);
      toast({
        title: "Application submitted",
        description: `Your reference number is ${data.applicationNo}`,
      });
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
      <section className="relative overflow-hidden bg-forest-deep text-ivory grain">
        <div className="relative mx-auto max-w-[1440px] px-5 pb-16 pt-32 md:px-8 md:pb-20 md:pt-40">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="eyebrow flex items-center gap-3 text-gold"
          >
            <span className="h-px w-12 bg-gold/60" />
            Admissions · Apply Online
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.12, ease: EASE }}
            className="display-1 mt-6 max-w-4xl text-ivory"
          >
            Begin your{" "}
            <span className="italic text-gold-gradient">application.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-sage/85"
          >
            Complete this form to start your admission at Pine Hills INAHS. Our admissions
            team will contact you within two working days.
          </motion.p>
        </div>
      </section>

      <section className="bg-warm-sand py-20 dark:bg-forest-pine md:py-28">
        <div className="mx-auto max-w-[1440px] px-5 md:px-8">
          {submitted ? (
            <Reveal>
              <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-gold/40 bg-card p-10 text-center shadow-deep md:p-14">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-forest-emerald/12 dark:bg-gold/12"
                >
                  <CheckCircle2 className="h-10 w-10 text-forest-emerald dark:text-gold" />
                </motion.div>
                <h2 className="mt-8 font-display text-4xl text-foreground">
                  Application received.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Thank you for applying to Pine Hills Institute of Nursing &amp; Allied
                  Health Sciences. Keep your reference number safe — our admissions team
                  will contact you within two working days.
                </p>
                <div className="mx-auto mt-8 max-w-xs rounded-2xl border border-gold/40 bg-gold/5 p-6">
                  <p className="label-xs text-gold">Your Reference Number</p>
                  <p className="mt-2 font-display text-3xl tracking-wider text-foreground">
                    {applicationNo}
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button
                    onClick={() => setSubmitted(false)}
                    className="rounded-full bg-forest-pine px-7 dark:bg-gold dark:text-forest-obsidian"
                  >
                    Submit another application
                  </Button>
                  <a
                    href={`tel:${SITE.phone2.replace(/\s/g, "")}`}
                    className="inline-flex h-11 items-center rounded-full border border-border/60 px-7 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold"
                  >
                    Call Admissions
                  </a>
                </div>
              </div>
            </Reveal>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
              {/* ── Form ── */}
              <Reveal>
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Personal */}
                  <fieldset className="space-y-5">
                    <legend className="label-xs text-gold">Personal Information</legend>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name *</Label>
                        <Input
                          id="fullName"
                          required
                          value={form.fullName}
                          onChange={(e) => set("fullName")(e.target.value)}
                          placeholder="e.g. Ayesha Khan"
                          className={inputCls}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => set("email")(e.target.value)}
                          placeholder="you@example.com"
                          className={inputCls}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          required
                          value={form.phone}
                          onChange={(e) => set("phone")(e.target.value)}
                          placeholder="03XX-XXXXXXX"
                          className={inputCls}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cnic">CNIC / Form-B</Label>
                        <Input
                          id="cnic"
                          value={form.cnic}
                          onChange={(e) => set("cnic")(e.target.value)}
                          placeholder="XXXXX-XXXXXXX-X"
                          className={inputCls}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dob">Date of Birth</Label>
                        <Input
                          id="dob"
                          type="date"
                          value={form.dob}
                          onChange={(e) => set("dob")(e.target.value)}
                          className={inputCls}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Gender *</Label>
                        <Select value={form.gender} onValueChange={set("gender")} required>
                          <SelectTrigger className={inputCls}>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="male">Male</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor="address">Address</Label>
                        <Input
                          id="address"
                          value={form.address}
                          onChange={(e) => set("address")(e.target.value)}
                          placeholder="House, street, area"
                          className={inputCls}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          value={form.city}
                          onChange={(e) => set("city")(e.target.value)}
                          placeholder="e.g. Abbottabad"
                          className={inputCls}
                        />
                      </div>
                    </div>
                  </fieldset>

                  {/* Academic */}
                  <fieldset className="space-y-5">
                    <legend className="label-xs text-gold">Academic Information</legend>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2 sm:col-span-2">
                        <Label>Program *</Label>
                        <Select value={form.programSlug} onValueChange={set("programSlug")} required>
                          <SelectTrigger className={inputCls}>
                            <SelectValue placeholder="Choose your program" />
                          </SelectTrigger>
                          <SelectContent>
                            {PROGRAMS.map((p) => (
                              <SelectItem key={p.slug} value={p.slug}>
                                {p.title} — {p.duration}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Last Qualification *</Label>
                        <Select
                          value={form.qualification}
                          onValueChange={set("qualification")}
                          required
                        >
                          <SelectTrigger className={inputCls}>
                            <SelectValue placeholder="Select qualification" />
                          </SelectTrigger>
                          <SelectContent>
                            {[
                              "F.Sc Pre-Medical",
                              "Matric (Science)",
                              "Matric (Arts)",
                              "RN Diploma",
                              "Other",
                            ].map((q) => (
                              <SelectItem key={q} value={q}>
                                {q}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="marks">Marks Obtained (%)</Label>
                        <Input
                          id="marks"
                          type="number"
                          min={0}
                          max={100}
                          value={form.marksObtained}
                          onChange={(e) => set("marksObtained")(e.target.value)}
                          placeholder="e.g. 65"
                          className={inputCls}
                        />
                      </div>
                    </div>
                  </fieldset>

                  {/* Guardian */}
                  <fieldset className="space-y-5">
                    <legend className="label-xs text-gold">Guardian Information</legend>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="guardianName">Guardian Name</Label>
                        <Input
                          id="guardianName"
                          value={form.guardianName}
                          onChange={(e) => set("guardianName")(e.target.value)}
                          placeholder="Parent / guardian full name"
                          className={inputCls}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="guardianPhone">Guardian Phone</Label>
                        <Input
                          id="guardianPhone"
                          value={form.guardianPhone}
                          onChange={(e) => set("guardianPhone")(e.target.value)}
                          placeholder="03XX-XXXXXXX"
                          className={inputCls}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Anything we should know?</Label>
                      <Textarea
                        id="message"
                        value={form.message}
                        onChange={(e) => set("message")(e.target.value)}
                        placeholder="Questions, scholarship interest, special circumstances…"
                        className="min-h-[110px] rounded-xl border-border/60 bg-background text-sm"
                      />
                    </div>
                  </fieldset>

                  <div className="flex flex-wrap items-center gap-4 border-t border-border/50 pt-8">
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="h-13 rounded-full bg-forest-pine px-9 text-sm font-bold text-ivory shadow-apple transition-all hover:shadow-gold-glow disabled:opacity-50 dark:bg-gold dark:text-forest-obsidian"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting…
                        </>
                      ) : (
                        <>
                          Submit Application
                          <Send className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                    <p className="flex items-center gap-2 text-xs text-muted-foreground">
                      <ShieldCheck className="h-3.5 w-3.5 text-forest-emerald dark:text-gold" />
                      Your information is kept private and used only for admission processing.
                    </p>
                  </div>
                </form>
              </Reveal>

              {/* ── Side panel ── */}
              <Reveal delay={0.15}>
                <div className="sticky top-24 space-y-5">
                  <div className="overflow-hidden rounded-2xl border border-border/50 bg-card shadow-apple">
                    <div className="bg-forest-obsidian px-7 py-6 text-ivory">
                      <p className="eyebrow text-gold">Need Help?</p>
                      <p className="mt-2 font-display text-2xl">Talk to a human</p>
                    </div>
                    <div className="space-y-4 p-7">
                      <div>
                        <p className="label-xs text-muted-foreground">Phone</p>
                        <a
                          href={`tel:${SITE.phone2.replace(/\s/g, "")}`}
                          className="mt-1 block font-display text-xl text-foreground transition-colors hover:text-gold"
                        >
                          {SITE.phone2}
                        </a>
                        <p className="mt-0.5 text-sm text-muted-foreground">{SITE.phone1}</p>
                      </div>
                      <div>
                        <p className="label-xs text-muted-foreground">Email</p>
                        <a
                          href={`mailto:${SITE.email}`}
                          className="mt-1 block text-sm font-semibold text-foreground transition-colors hover:text-gold"
                        >
                          {SITE.email}
                        </a>
                      </div>
                      <div>
                        <p className="label-xs text-muted-foreground">Visit</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {SITE.address}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">{SITE.hours}</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-gold/30 bg-gold/5 p-7">
                    <p className="label-xs text-gold">Before you apply</p>
                    <ul className="mt-4 space-y-3">
                      {[
                        "Check your program's eligibility criteria",
                        "Prepare attested documents (CNIC, certificates, photos)",
                        "Note the application processing fee is non-refundable",
                        "Female-only programs: CNA & LHV",
                      ].map((tip) => (
                        <li key={tip} className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
