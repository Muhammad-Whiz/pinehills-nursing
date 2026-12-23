"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  FileText,
  Images,
  Mail,
  Newspaper,
  Plus,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  cmsFetch,
  type CmsStats,
} from "@/components/cms/cms-fetch";
import {
  AnimatedNumber,
  CmsPageHeader,
  MessageStatusBadge,
  PageMotion,
  StatusBadge,
  initials,
  timeAgo,
} from "@/components/cms/shared";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function CmsDashboardPage() {
  const [stats, setStats] = React.useState<CmsStats | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    cmsFetch<CmsStats>("/api/cms/stats")
      .then((json) => {
        if (!cancelled) setStats(json);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const maxPerDay = Math.max(1, ...(stats?.applicationsPerDay.map((d) => d.count) || [1]));

  const statCards = stats
    ? [
        {
          label: "Total Applications",
          value: stats.counts.applicationsTotal,
          sub: `${stats.counts.applicationsNew} awaiting review`,
          icon: FileText,
          href: "/cms/applications",
          accent: "from-forest-pine to-forest-emerald",
          badge: stats.counts.applicationsNew > 0,
        },
        {
          label: "Contact Messages",
          value: stats.counts.messagesTotal,
          sub: `${stats.counts.messagesNew} unread`,
          icon: Mail,
          href: "/cms/messages",
          accent: "from-gold to-gold-soft",
          badge: stats.counts.messagesNew > 0,
        },
        {
          label: "Career Applications",
          value: stats.counts.careersTotal,
          sub: "Faculty & staff candidates",
          icon: Briefcase,
          href: "/cms/careers",
          accent: "from-forest-emerald to-forest-sage",
          badge: false,
        },
        {
          label: "Gallery Images",
          value: stats.counts.galleryCount,
          sub: `${stats.counts.newsCount} news articles published`,
          icon: Images,
          href: "/cms/gallery",
          accent: "from-forest-pine to-forest-sage",
          badge: false,
        },
      ]
    : [];

  return (
    <PageMotion className="space-y-8">
      <CmsPageHeader
        eyebrow="Command Center"
        title="Dashboard"
        description="A live overview of everything flowing through Pine Hills — admissions, conversations, stories and the campus visual archive."
        actions={
          <>
            <Button
              asChild
              variant="outline"
              className="rounded-xl border-gold/40 text-[#8a7248] hover:bg-gold/10 dark:text-gold-soft"
            >
              <Link href="/cms/news">
                <Newspaper className="size-4" />
                Newsroom
              </Link>
            </Button>
            <Button
              asChild
              className="rounded-xl bg-forest-pine text-ivory hover:bg-forest-emerald dark:bg-gold dark:text-forest-obsidian dark:hover:bg-gold-soft"
            >
              <Link href="/cms/gallery">
                <Plus className="size-4" />
                Add content
              </Link>
            </Button>
          </>
        }
      />

      {error ? (
        <Card className="border-red-600/25 bg-red-600/5">
          <CardContent className="p-6 text-sm text-red-700 dark:text-red-300">{error}</CardContent>
        </Card>
      ) : null}

      {/* ── Stat cards ── */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats
          ? statCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.09, ease: EASE }}
              >
                <Link href={card.href} className="group block h-full">
                  <Card className="relative h-full overflow-hidden rounded-2xl border-border/80 shadow-apple transition-all duration-500 hover:-translate-y-1 hover:shadow-apple-lg">
                    <div
                      className={cn(
                        "absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-80",
                        card.accent
                      )}
                    />
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div
                          className={cn(
                            "flex size-11 items-center justify-center rounded-xl bg-gradient-to-br text-ivory shadow-apple",
                            card.accent
                          )}
                        >
                          <card.icon className="size-5" />
                        </div>
                        {card.badge ? (
                          <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#8a7248] dark:text-gold-soft">
                            Action needed
                          </span>
                        ) : null}
                      </div>
                      <p className="font-display mt-5 text-4xl text-foreground">
                        <AnimatedNumber value={card.value} />
                      </p>
                      <p className="mt-1 text-sm font-semibold text-foreground/80">{card.label}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{card.sub}</p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))
          : Array.from({ length: 4 }).map((_, i) => (
              <Card key={i} className="rounded-2xl">
                <CardContent className="p-6">
                  <Skeleton className="size-11 rounded-xl" />
                  <Skeleton className="mt-5 h-9 w-20" />
                  <Skeleton className="mt-2 h-4 w-32" />
                  <Skeleton className="mt-1 h-3 w-24" />
                </CardContent>
              </Card>
            ))}
      </div>

      {/* ── Chart + quick actions ── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="rounded-2xl border-border/80 shadow-apple lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <div>
              <CardTitle className="font-display text-xl">Applications · last 14 days</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">
                Admission enquiries arriving through the website
              </p>
            </div>
            <Sparkles className="size-4 text-gold" />
          </CardHeader>
          <CardContent className="pt-4">
            {stats ? (
              <div className="flex h-44 items-end gap-1.5 sm:gap-2.5">
                {stats.applicationsPerDay.map((day, i) => {
                  const h = Math.max(4, Math.round((day.count / maxPerDay) * 100));
                  const label = new Date(day.date + "T00:00:00").toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                  });
                  return (
                    <motion.div
                      key={day.date}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.7, delay: 0.3 + i * 0.05, ease: EASE }}
                      className="group relative flex flex-1 items-end justify-center"
                      title={`${label} — ${day.count} application${day.count === 1 ? "" : "s"}`}
                    >
                      <div
                        className={cn(
                          "w-full max-w-8 rounded-t-lg transition-all duration-300 group-hover:brightness-110",
                          day.count > 0
                            ? "bg-gradient-to-t from-forest-pine via-forest-emerald to-gold"
                            : "bg-muted"
                        )}
                      />
                      <span className="pointer-events-none absolute -top-6 rounded-md bg-forest-obsidian px-1.5 py-0.5 text-[10px] font-semibold text-ivory opacity-0 transition-opacity group-hover:opacity-100">
                        {day.count}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="flex h-44 items-end gap-2">
                {Array.from({ length: 14 }).map((_, i) => (
                  <Skeleton key={i} className="flex-1 rounded-t-lg" style={{ height: `${20 + Math.random() * 70}%` }} />
                ))}
              </div>
            )}
            <div className="mt-3 flex justify-between text-[10px] text-muted-foreground">
              {stats
                ? stats.applicationsPerDay
                    .filter((_, i) => i % 2 === 0)
                    .map((d) => (
                      <span key={d.date}>
                        {new Date(d.date + "T00:00:00").toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    ))
                : null}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border/80 bg-forest-obsidian text-ivory shadow-deep">
          <CardHeader className="pb-2">
            <CardTitle className="font-display text-xl">Quick actions</CardTitle>
            <p className="mt-1 text-xs text-forest-sage/70">Jump straight into the work</p>
          </CardHeader>
          <CardContent className="grid gap-2.5 pt-2">
            {[
              { href: "/cms/applications?status=new", label: "Review new applications", icon: FileText },
              { href: "/cms/messages?status=new", label: "Answer unread messages", icon: Mail },
              { href: "/cms/news", label: "Write a news story", icon: Newspaper },
              { href: "/cms/gallery", label: "Curate the gallery", icon: Images },
              { href: "/cms/leadership", label: "Manage people & BOGS", icon: ArrowUpRight },
            ].map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className="group flex items-center gap-3 rounded-xl bg-forest-pine/30 px-4 py-3 text-sm font-medium text-forest-sage transition-all duration-300 hover:translate-x-1 hover:bg-forest-pine/60 hover:text-ivory"
              >
                <action.icon className="size-4 text-gold" />
                <span className="flex-1">{action.label}</span>
                <ArrowUpRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* ── Recent applications + messages ── */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <Card className="rounded-2xl border-border/80 shadow-apple xl:col-span-3">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="font-display text-xl">Recent applications</CardTitle>
            <Button asChild variant="ghost" size="sm" className="rounded-lg text-forest-emerald dark:text-forest-sage">
              <Link href="/cms/applications">
                View all
                <ArrowUpRight className="size-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-0">
            {stats ? (
              <ul className="divide-y divide-border/60">
                {stats.recentApplications.length === 0 ? (
                  <li className="py-10 text-center text-sm text-muted-foreground">
                    No applications yet — they will appear here as students apply.
                  </li>
                ) : (
                  stats.recentApplications.map((app) => (
                    <li
                      key={app.id}
                      className="flex items-center gap-4 py-3.5 transition-colors hover:bg-muted/40"
                    >
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-forest-pine to-forest-emerald text-xs font-bold text-ivory">
                        {initials(app.fullName)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-foreground">{app.fullName}</p>
                        <p className="truncate text-xs text-muted-foreground">
                          {app.programTitle || "—"} · {app.applicationNo}
                        </p>
                      </div>
                      <StatusBadge status={app.status} className="hidden sm:inline-flex" />
                      <span className="hidden text-[11px] text-muted-foreground md:block">
                        {timeAgo(app.createdAt)}
                      </span>
                    </li>
                  ))
                )}
              </ul>
            ) : (
              <div className="space-y-3 py-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-4 py-1">
                    <Skeleton className="size-10 rounded-full" />
                    <div className="flex-1 space-y-1.5">
                      <Skeleton className="h-4 w-40" />
                      <Skeleton className="h-3 w-56" />
                    </div>
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-border/80 shadow-apple xl:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="font-display text-xl">Latest messages</CardTitle>
            <Button asChild variant="ghost" size="sm" className="rounded-lg text-forest-emerald dark:text-forest-sage">
              <Link href="/cms/messages">
                Inbox
                <ArrowUpRight className="size-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-0">
            {stats ? (
              <ul className="divide-y divide-border/60">
                {stats.recentMessages.length === 0 ? (
                  <li className="py-10 text-center text-sm text-muted-foreground">
                    The inbox is quiet — no messages yet.
                  </li>
                ) : (
                  stats.recentMessages.map((msg) => (
                    <li key={msg.id} className="py-3.5 transition-colors hover:bg-muted/40">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-soft text-[11px] font-bold text-forest-obsidian">
                          {initials(msg.name)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-foreground">{msg.name}</p>
                          <p className="truncate text-xs text-muted-foreground">
                            {msg.subject || "General enquiry"}
                          </p>
                        </div>
                        <MessageStatusBadge status={msg.status} />
                      </div>
                      <p className="mt-2 line-clamp-2 pl-12 text-xs leading-relaxed text-muted-foreground">
                        {msg.message}
                      </p>
                    </li>
                  ))
                )}
              </ul>
            ) : (
              <div className="space-y-3 py-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="space-y-1.5 py-1">
                    <div className="flex items-center gap-3">
                      <Skeleton className="size-9 rounded-full" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                    <Skeleton className="ml-12 h-3 w-4/5" />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PageMotion>
  );
}
