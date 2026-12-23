"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Images,
  Lock,
  Mail,
  Newspaper,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const LEFT_FEATURES = [
  { icon: Users, text: "Review student & faculty submissions in one flow" },
  { icon: Newspaper, text: "Curate news, stories and announcements" },
  { icon: Images, text: "Command the gallery, people and campus narrative" },
];

export default function CmsLoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  // Already signed in? Straight to the dashboard.
  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/cms/auth/me", { credentials: "include" });
        if (res.ok) router.replace("/cms");
      } catch {
        /* not signed in */
      }
    })();
  }, [router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/cms/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        setError(json?.error || "Unable to sign in. Please try again.");
        setLoading(false);
        return;
      }
      router.push("/cms");
      router.refresh();
    } catch {
      setError("Network error — please check your connection.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* ── Left: dark forest brand panel ── */}
      <div className="relative hidden w-[46%] overflow-hidden bg-forest-obsidian lg:block">
        {/* Decorative gold aurora */}
        <div className="pointer-events-none absolute -left-32 -top-32 size-[480px] animate-breathe rounded-full bg-forest-pine/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -right-24 size-[420px] rounded-full bg-gold/10 blur-3xl" />
        {/* Fine grid texture */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #c6d6ca 1px, transparent 1px), linear-gradient(to bottom, #c6d6ca 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        <div className="relative flex h-full flex-col justify-between p-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4">
              <img
                src="/images/site/logo.png"
                alt="Pine Hills Institute logo"
                className="h-14 w-14 rounded-2xl object-cover ring-1 ring-gold/40"
              />
              <div>
                <p className="font-display text-xl text-ivory">Pine Hills</p>
                <p className="label-xs mt-1 text-forest-sage/70">
                  Institute of Nursing &amp; Allied Health Sciences
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-md"
          >
            <p className="eyebrow flex items-center gap-2 text-gold">
              <Sparkles className="size-3.5" />
              Administration
            </p>
            <h1 className="display-1 mt-5 text-ivory">
              Content
              <br />
              <span className="text-gold-gradient">Command Center</span>
            </h1>
            <p className="mt-6 text-sm leading-relaxed text-forest-sage/80">
              The private editorial cockpit of Pine Hills INAHS — admissions, messages,
              stories and the visual narrative of the institute, governed from one quiet room.
            </p>

            <ul className="mt-10 space-y-4">
              {LEFT_FEATURES.map((f, i) => (
                <motion.li
                  key={f.text}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.35 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center gap-3 text-sm text-forest-sage/90"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-forest-pine/60 ring-1 ring-gold/20">
                    <f.icon className="size-4 text-gold" />
                  </span>
                  {f.text}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="label-xs text-forest-sage/50"
          >
            Care Begins With Knowledge · Abbottabad
          </motion.p>
        </div>
      </div>

      {/* ── Right: login form ── */}
      <div className="flex flex-1 items-center justify-center px-6 py-12 sm:px-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <img
              src="/images/site/logo.png"
              alt="Pine Hills Institute logo"
              className="h-12 w-12 rounded-xl object-cover ring-1 ring-gold/40"
            />
            <div>
              <p className="font-display text-lg leading-none text-foreground">Pine Hills</p>
              <p className="label-xs mt-1 text-gold">Command Center</p>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-apple-lg sm:p-10">
            <p className="eyebrow text-gold">Welcome back</p>
            <h2 className="font-display mt-2 text-3xl text-foreground">Sign in to continue</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Enter your administrative credentials to access the Command Center.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold">
                  Email address
                </Label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="admin@pinehills.edu.pk"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 rounded-xl pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-semibold">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 rounded-xl pl-10 pr-11"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {error ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <p
                      role="alert"
                      className="rounded-xl border border-red-600/25 bg-red-600/8 px-4 py-3 text-sm text-red-700 dark:text-red-300"
                    >
                      {error}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <Button
                type="submit"
                disabled={loading || !email || !password}
                className="h-11 w-full rounded-xl bg-forest-pine text-sm font-semibold text-ivory shadow-apple transition-all hover:bg-forest-emerald hover:shadow-gold-glow disabled:opacity-60 dark:bg-gold dark:text-forest-obsidian dark:hover:bg-gold-soft"
              >
                {loading ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Verifying credentials…
                  </>
                ) : (
                  <>
                    Enter Command Center
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-8 rounded-2xl border border-gold/30 bg-gold/8 p-4">
              <p className="flex items-center gap-2 text-xs font-semibold text-[#8a7248] dark:text-gold-soft">
                <ShieldCheck className="size-4" />
                Demo credentials
              </p>
              <div className="mt-2 grid gap-1 font-mono text-[11px] text-muted-foreground">
                <span>admin@pinehills.edu.pk</span>
                <span>PineHills@2025</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEmail("admin@pinehills.edu.pk");
                  setPassword("PineHills@2025");
                }}
                className="mt-3 text-[11px] font-semibold text-[#8a7248] underline underline-offset-4 transition-colors hover:text-gold dark:text-gold-soft"
              >
                Autofill credentials
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-[11px] text-muted-foreground">
            Protected area · Sessions expire after 7 days · Activity is logged
          </p>
        </motion.div>
      </div>
    </div>
  );
}
