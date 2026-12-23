"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import {
  cmsFetch,
  refreshCmsBadges,
  type CmsMessage,
  type ListResponse,
} from "@/components/cms/cms-fetch";
import {
  CmsPageHeader,
  EmptyState,
  MessageStatusBadge,
  PageMotion,
  formatDateTime,
  initials,
  timeAgo,
} from "@/components/cms/shared";
import {
  Archive,
  CheckCheck,
  Inbox,
  Mail,
  MailOpen,
  MessageCircleReply,
  Phone,
  Search,
  Send,
  Trash2,
} from "lucide-react";

const STATUS_TABS = [
  { value: "", label: "All" },
  { value: "new", label: "New" },
  { value: "read", label: "Read" },
  { value: "replied", label: "Replied" },
  { value: "archived", label: "Archived" },
];

const MSG_STATUSES = ["new", "read", "replied", "archived"];

export default function CmsMessagesPage() {
  const [data, setData] = React.useState<CmsMessage[]>([]);
  const [status, setStatus] = React.useState("");
  const [q, setQ] = React.useState("");
  const [searchInput, setSearchInput] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [selected, setSelected] = React.useState<CmsMessage | null>(null);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<CmsMessage | null>(null);
  const [deleting, setDeleting] = React.useState(false);
  const [mutating, setMutating] = React.useState(false);
  const [totalCount, setTotalCount] = React.useState(0);

  // Read ?status= from URL
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get("status");
    if (s && MSG_STATUSES.includes(s)) setStatus(s);
  }, []);

  // Debounced search
  React.useEffect(() => {
    const t = setTimeout(() => setQ(searchInput.trim()), 350);
    return () => clearTimeout(t);
  }, [searchInput]);

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (status) params.set("status", status);
      if (q) params.set("q", q);
      const json = await cmsFetch<ListResponse<CmsMessage>>(`/api/cms/messages?${params.toString()}`);
      setData(json.data);
      setTotalCount(json.total);
    } catch (err) {
      toast({ title: "Failed to load messages", description: (err as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, [status, q]);

  React.useEffect(() => {
    load();
  }, [load]);

  async function openMessage(msg: CmsMessage) {
    setSelected(msg);
    setSheetOpen(true);
    // Auto-mark new messages as read
    if (msg.status === "new") {
      setData((rows) => rows.map((r) => (r.id === msg.id ? { ...r, status: "read" } : r)));
      setSelected({ ...msg, status: "read" });
      try {
        await cmsFetch(`/api/cms/messages/${msg.id}`, {
          method: "PATCH",
          body: JSON.stringify({ status: "read" }),
        });
        refreshCmsBadges();
      } catch {
        /* silent — non critical */
      }
    }
  }

  async function changeStatus(msg: CmsMessage, next: string) {
    setMutating(true);
    setData((rows) => rows.map((r) => (r.id === msg.id ? { ...r, status: next } : r)));
    setSelected((s) => (s && s.id === msg.id ? { ...s, status: next } : s));
    try {
      await cmsFetch(`/api/cms/messages/${msg.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: next }),
      });
      refreshCmsBadges();
      toast({ title: "Message updated", description: `${msg.name} → ${next}` });
    } catch (err) {
      setData((rows) => rows.map((r) => (r.id === msg.id ? { ...r, status: msg.status } : r)));
      toast({ title: "Update failed", description: (err as Error).message, variant: "destructive" });
    } finally {
      setMutating(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await cmsFetch(`/api/cms/messages/${deleteTarget.id}`, { method: "DELETE" });
      toast({ title: "Message deleted", description: `Removed message from ${deleteTarget.name}.` });
      setDeleteTarget(null);
      setSheetOpen(false);
      await load();
      refreshCmsBadges();
    } catch (err) {
      toast({ title: "Delete failed", description: (err as Error).message, variant: "destructive" });
    } finally {
      setDeleting(false);
    }
  }

  return (
    <PageMotion className="space-y-6">
      <CmsPageHeader
        eyebrow="Correspondence"
        title="Messages"
        description="Every enquiry that arrives through the contact form — read, respond and keep the institute's inbox at zero."
      />

      {/* Filters */}
      <Card className="rounded-2xl border-border/80 shadow-apple">
        <CardContent className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name, email, subject…"
              className="h-10 rounded-xl pl-10"
              aria-label="Search messages"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter by status">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.value}
                role="tab"
                aria-selected={status === tab.value}
                onClick={() => setStatus(tab.value)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-300",
                  status === tab.value
                    ? "border-forest-pine bg-forest-pine text-ivory shadow-apple dark:border-gold dark:bg-gold dark:text-forest-obsidian"
                    : "border-border bg-card text-muted-foreground hover:border-forest-emerald/40 hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Message list */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 7 }).map((_, i) => (
            <Card key={i} className="rounded-2xl">
              <CardContent className="flex items-start gap-4 p-5">
                <Skeleton className="size-11 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-48" />
                  <Skeleton className="h-3 w-72" />
                  <Skeleton className="h-3 w-full max-w-md" />
                </div>
                <Skeleton className="h-5 w-16 rounded-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : data.length === 0 ? (
        <EmptyState
          icon={<Inbox className="size-6" />}
          title="No messages here"
          description={q ? `Nothing matches “${q}”.` : "When visitors write to the institute, their messages appear in this inbox."}
        />
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">
            {totalCount} message{totalCount === 1 ? "" : "s"}
            {status ? ` · filtered by ${status}` : ""}
          </p>
          {data.map((msg, i) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.4) }}
            >
              <button
                onClick={() => openMessage(msg)}
                className={cn(
                  "group block w-full rounded-2xl border bg-card p-4 text-left shadow-apple transition-all duration-300 hover:-translate-y-0.5 hover:shadow-apple-lg sm:p-5",
                  msg.status === "new" ? "border-gold/40 ring-1 ring-gold/10" : "border-border/80"
                )}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                      msg.status === "new"
                        ? "bg-gradient-to-br from-gold to-gold-soft text-forest-obsidian"
                        : "bg-gradient-to-br from-forest-pine to-forest-emerald text-ivory"
                    )}
                  >
                    {initials(msg.name)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="text-sm font-semibold text-foreground">{msg.name}</p>
                      {msg.status === "new" ? (
                        <span className="size-1.5 animate-pulse rounded-full bg-gold" aria-label="Unread" />
                      ) : null}
                      <span className="text-xs text-muted-foreground">{msg.email}</span>
                      <span className="ml-auto text-[11px] text-muted-foreground">{timeAgo(msg.createdAt)}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-foreground/90">
                      {msg.subject || "General enquiry"}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {msg.message}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <MessageStatusBadge status={msg.status} />
                    {msg.phone ? (
                      <span className="hidden items-center gap-1 text-[11px] text-muted-foreground sm:flex">
                        <Phone className="size-3" />
                        {msg.phone}
                      </span>
                    ) : null}
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Slide-over detail */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent className="flex w-full flex-col gap-0 overflow-y-auto border-l border-gold/20 bg-card p-0 sm:max-w-lg">
          {selected ? (
            <>
              <SheetHeader className="space-y-0 border-b border-border/60 bg-forest-obsidian p-6 text-left text-ivory">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold to-gold-soft text-sm font-bold text-forest-obsidian">
                      {initials(selected.name)}
                    </div>
                    <div>
                      <SheetTitle className="font-display text-2xl leading-tight text-ivory">
                        {selected.name}
                      </SheetTitle>
                      <p className="mt-1 text-xs text-forest-sage/80">{selected.email}</p>
                    </div>
                  </div>
                  <MessageStatusBadge status={selected.status} />
                </div>
                <SheetDescription className="mt-3 text-xs text-forest-sage/70">
                  Received {formatDateTime(selected.createdAt)}
                  {selected.phone ? ` · ${selected.phone}` : ""}
                </SheetDescription>
              </SheetHeader>

              <div className="flex-1 p-6">
                <p className="label-xs text-gold">Subject</p>
                <p className="font-display mt-1.5 text-xl text-foreground">
                  {selected.subject || "General enquiry"}
                </p>
                <div className="mt-6 rounded-2xl border border-border/70 bg-muted/30 p-5">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                    {selected.message}
                  </p>
                </div>
              </div>

              <div className="mt-auto space-y-3 border-t border-border/60 bg-muted/20 p-5">
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    asChild
                    className="rounded-xl bg-forest-pine text-ivory hover:bg-forest-emerald dark:bg-gold dark:text-forest-obsidian"
                  >
                    <a href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject || "Your enquiry"}`)}`}>
                      <Send className="size-4" />
                      Reply by email
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => changeStatus(selected, "replied")}
                    disabled={mutating || selected.status === "replied"}
                    className="rounded-xl"
                  >
                    <MessageCircleReply className="size-4" />
                    Mark replied
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => changeStatus(selected, selected.status === "read" ? "new" : "read")}
                    disabled={mutating}
                    className="rounded-xl"
                  >
                    {selected.status === "read" ? <MailOpen className="size-4" /> : <CheckCheck className="size-4" />}
                    {selected.status === "read" ? "Mark unread" : "Mark read"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => changeStatus(selected, "archived")}
                    disabled={mutating || selected.status === "archived"}
                    className="rounded-xl"
                  >
                    <Archive className="size-4" />
                    Archive
                  </Button>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => setDeleteTarget(selected)}
                  disabled={deleting}
                  className="w-full rounded-xl text-red-600 hover:bg-red-500/10 hover:text-red-700"
                >
                  <Trash2 className="size-4" />
                  Delete message
                </Button>
              </div>
            </>
          ) : null}
        </SheetContent>
      </Sheet>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-2xl">Delete this message?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTarget
                ? `The message from ${deleteTarget.name} will be permanently removed.`
                : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-xl bg-destructive text-white hover:bg-destructive/90"
            >
              {deleting ? "Deleting…" : "Delete permanently"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </PageMotion>
  );
}
