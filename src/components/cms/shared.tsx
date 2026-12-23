"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Inbox } from "lucide-react";

// ─── Date / text helpers ──────────────────────────────────────

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(iso);
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

// ─── Page motion wrapper ──────────────────────────────────────

export function PageMotion({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Status badges ────────────────────────────────────────────

const APP_STATUS_STYLES: Record<string, string> = {
  new: "bg-gold/15 text-[#8a7248] border-gold/45 dark:bg-gold/15 dark:text-gold-soft",
  reviewing:
    "bg-forest-medical/10 text-forest-emerald border-forest-medical/35 dark:bg-forest-sage/10 dark:text-forest-sage",
  accepted:
    "bg-emerald-600/10 text-emerald-700 border-emerald-600/30 dark:bg-emerald-400/10 dark:text-emerald-300",
  rejected:
    "bg-red-600/10 text-red-700 border-red-600/30 dark:bg-red-400/10 dark:text-red-300",
  waitlisted:
    "bg-amber-600/12 text-amber-700 border-amber-600/30 dark:bg-amber-400/10 dark:text-amber-300",
};

const APP_STATUS_LABELS: Record<string, string> = {
  new: "New",
  reviewing: "Reviewing",
  accepted: "Accepted",
  rejected: "Rejected",
  waitlisted: "Waitlisted",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide capitalize",
        APP_STATUS_STYLES[status] || "bg-muted text-muted-foreground border-border",
        className
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          status === "new" && "bg-gold animate-pulse",
          status === "reviewing" && "bg-forest-medical",
          status === "accepted" && "bg-emerald-500",
          status === "rejected" && "bg-red-500",
          status === "waitlisted" && "bg-amber-500"
        )}
      />
      {APP_STATUS_LABELS[status] || status}
    </span>
  );
}

const MSG_STATUS_STYLES: Record<string, string> = {
  new: "bg-gold/15 text-[#8a7248] border-gold/45 dark:bg-gold/15 dark:text-gold-soft",
  read: "bg-forest-medical/10 text-forest-emerald border-forest-medical/35 dark:bg-forest-sage/10 dark:text-forest-sage",
  replied:
    "bg-emerald-600/10 text-emerald-700 border-emerald-600/30 dark:bg-emerald-400/10 dark:text-emerald-300",
  archived: "bg-muted text-muted-foreground border-border",
};

export function MessageStatusBadge({ status }: { status: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize",
        MSG_STATUS_STYLES[status] || "bg-muted text-muted-foreground border-border"
      )}
    >
      {status}
    </span>
  );
}

// ─── Empty state ──────────────────────────────────────────────

export function EmptyState({
  title,
  description,
  icon,
}: {
  title: string;
  description?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-forest-pine/8 text-forest-emerald dark:bg-forest-sage/10 dark:text-forest-sage">
        {icon || <Inbox className="size-6" />}
      </div>
      <div>
        <p className="font-display text-xl text-foreground">{title}</p>
        {description ? (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
    </div>
  );
}

// ─── Animated counter ─────────────────────────────────────────

export function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    const duration = 900;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <>{display.toLocaleString()}</>;
}

// ─── Table skeleton ───────────────────────────────────────────

export function TableSkeleton({ rows = 6, cols = 5 }: { rows?: number; cols?: number }) {
  return (
    <div className="space-y-2 p-4">
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex items-center gap-4">
          {Array.from({ length: cols }).map((_, c) => (
            <div
              key={c}
              className="h-4 flex-1 animate-pulse rounded-full bg-muted"
              style={{ animationDelay: `${(r * cols + c) * 60}ms` }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── Section header for CMS pages ─────────────────────────────

export function CmsPageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h1 className="font-display mt-2 text-3xl leading-tight text-foreground sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}
