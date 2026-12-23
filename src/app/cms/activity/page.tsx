"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import {
  cmsFetch,
  type CmsActivityEntry,
  type ListResponse,
} from "@/components/cms/cms-fetch";
import { CmsPageHeader, EmptyState, PageMotion, formatDateTime, initials, timeAgo } from "@/components/cms/shared";
import {
  Activity,
  Briefcase,
  FileText,
  Images,
  LogIn,
  LogOut,
  Mail,
  Newspaper,
  PenLine,
  Trash2,
  UserRound,
  Users,
} from "lucide-react";

const ACTION_META: Record<string, { icon: React.ElementType; classes: string; label: string }> = {
  login: { icon: LogIn, classes: "bg-forest-emerald/10 text-forest-emerald dark:text-forest-sage", label: "Signed in" },
  logout: { icon: LogOut, classes: "bg-muted text-muted-foreground", label: "Signed out" },
  create: { icon: Newspaper, classes: "bg-emerald-600/10 text-emerald-700 dark:text-emerald-300", label: "Created" },
  update: { icon: PenLine, classes: "bg-gold/15 text-[#8a7248] dark:text-gold-soft", label: "Updated" },
  delete: { icon: Trash2, classes: "bg-red-600/10 text-red-700 dark:text-red-300", label: "Deleted" },
};

const ENTITY_ICON: Record<string, React.ElementType> = {
  application: FileText,
  message: Mail,
  career: Briefcase,
  news: Newspaper,
  gallery: Images,
  leadership: Users,
  session: UserRound,
};

export default function CmsActivityPage() {
  const [data, setData] = React.useState<CmsActivityEntry[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let cancelled = false;
    cmsFetch<ListResponse<CmsActivityEntry>>("/api/cms/activity")
      .then((json) => {
        if (!cancelled) setData(json.data);
      })
      .catch((err) => {
        if (!cancelled) toast({ title: "Failed to load activity", description: err.message, variant: "destructive" });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <PageMotion className="space-y-6">
      <CmsPageHeader
        eyebrow="Audit Trail"
        title="Activity Log"
        description="A quiet record of everything that happens inside the Command Center — sign-ins, edits, publications and removals."
      />

      <Card className="rounded-2xl border-border/80 shadow-apple">
        <CardContent className="p-6 sm:p-8">
          {loading ? (
            <div className="space-y-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="size-10 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-64" />
                    <Skeleton className="h-3 w-40" />
                  </div>
                  <Skeleton className="h-3 w-16" />
                </div>
              ))}
            </div>
          ) : data.length === 0 ? (
            <EmptyState
              icon={<Activity className="size-6" />}
              title="No activity yet"
              description="Actions taken in the Command Center will be recorded here."
            />
          ) : (
            <ol className="relative space-y-0">
              {/* Timeline spine */}
              <span
                aria-hidden
                className="absolute bottom-4 left-[27px] top-4 w-px bg-gradient-to-b from-gold/50 via-border to-transparent"
              />
              {data.map((entry, i) => {
                const meta = ACTION_META[entry.action] || ACTION_META.update;
                const EntityIcon = ENTITY_ICON[entry.entity || ""] || Activity;
                const Icon = meta.icon;
                return (
                  <motion.li
                    key={entry.id}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.6) }}
                    className="relative flex gap-4 py-4"
                  >
                    <div
                      className={cn(
                        "z-10 flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card shadow-apple",
                        meta.classes
                      )}
                    >
                      <Icon className="size-4.5" />
                    </div>
                    <div className="min-w-0 flex-1 pt-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-sm font-semibold capitalize text-foreground">
                          {meta.label}
                        </span>
                        <EntityIcon className="size-3.5 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                          {entry.entity ? `${entry.entity}` : "system"}
                        </span>
                        <span className="ml-auto text-[11px] text-muted-foreground" title={formatDateTime(entry.createdAt)}>
                          {timeAgo(entry.createdAt)}
                        </span>
                      </div>
                      {entry.detail ? (
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{entry.detail}</p>
                      ) : null}
                      <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <span className="flex size-5 items-center justify-center rounded-full bg-forest-pine text-[8px] font-bold text-ivory">
                          {entry.admin ? initials(entry.admin.name) : "•"}
                        </span>
                        {entry.admin ? entry.admin.name : "System"}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          )}
        </CardContent>
      </Card>

      <p className="text-center text-[11px] text-muted-foreground">
        Showing the 20 most recent events · older entries remain in the database
      </p>
    </PageMotion>
  );
}
