"use client";

import * as React from "react";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { refreshCmsBadges, cmsFetch, type CmsApplication, type ListResponse } from "@/components/cms/cms-fetch";
import {
  CmsPageHeader,
  EmptyState,
  PageMotion,
  StatusBadge,
  formatDateTime,
  initials,
  timeAgo,
} from "@/components/cms/shared";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Search,
  Trash2,
  UserRound,
} from "lucide-react";

const STATUS_TABS = [
  { value: "", label: "All" },
  { value: "new", label: "New" },
  { value: "reviewing", label: "Reviewing" },
  { value: "accepted", label: "Accepted" },
  { value: "rejected", label: "Rejected" },
  { value: "waitlisted", label: "Waitlisted" },
];

const ALL_STATUSES = ["new", "reviewing", "accepted", "rejected", "waitlisted"];

const PAGE_SIZE = 15;

// ─── CSV export ───────────────────────────────────────────────

function csvEscape(value: unknown): string {
  return `"${String(value ?? "").replace(/"/g, '""')}"`;
}

function exportCsv(rows: CmsApplication[]) {
  if (rows.length === 0) {
    toast({ title: "Nothing to export", description: "There are no applications in the current view." });
    return;
  }
  const headers = [
    "Application No", "Full Name", "Email", "Phone", "CNIC", "DOB", "Gender",
    "Address", "City", "Program", "Qualification", "Marks", "Guardian", "Guardian Phone",
    "Status", "Submitted",
  ];
  const lines = rows.map((r) =>
    [
      r.applicationNo, r.fullName, r.email, r.phone, r.cnic, r.dob, r.gender,
      r.address, r.city, r.programTitle, r.qualification, r.marksObtained,
      r.guardianName, r.guardianPhone, r.status, formatDateTime(r.createdAt),
    ]
      .map(csvEscape)
      .join(",")
  );
  const csv = "\uFEFF" + [headers.join(","), ...lines].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `pine-hills-applications-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  toast({ title: "Export ready", description: `${rows.length} application(s) exported to CSV.` });
}

// ─── Detail row component ─────────────────────────────────────

function Detail({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border/70 bg-muted/30 p-3">
      <p className="label-xs text-muted-foreground">{label}</p>
      <p className="mt-1.5 text-sm font-medium text-foreground">{value || "—"}</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────

export default function CmsApplicationsPage() {
  const [data, setData] = React.useState<CmsApplication[]>([]);
  const [total, setTotal] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [status, setStatus] = React.useState("");
  const [q, setQ] = React.useState("");
  const [searchInput, setSearchInput] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  const [selected, setSelected] = React.useState<CmsApplication | null>(null);
  const [detailOpen, setDetailOpen] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<CmsApplication | null>(null);
  const [deleting, setDeleting] = React.useState(false);
  const [exporting, setExporting] = React.useState(false);

  // Read ?status= from URL (deep-link from dashboard quick actions)
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get("status");
    if (s && ALL_STATUSES.includes(s)) setStatus(s);
  }, []);

  // Debounce search input
  React.useEffect(() => {
    const t = setTimeout(() => {
      setQ(searchInput.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [searchInput]);

  // Fetch list
  React.useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const params = new URLSearchParams();
    if (status) params.set("status", status);
    if (q) params.set("q", q);
    params.set("page", String(page));
    cmsFetch<ListResponse<CmsApplication>>(`/api/cms/applications?${params.toString()}`)
      .then((json) => {
        if (cancelled) return;
        setData(json.data);
        setTotal(json.total);
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setLoading(false);
        toast({ title: "Failed to load applications", description: err.message, variant: "destructive" });
      });
    return () => {
      cancelled = true;
    };
  }, [status, q, page]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  // Optimistic status change
  async function changeStatus(app: CmsApplication, next: string) {
    if (next === app.status) return;
    setData((rows) => rows.map((r) => (r.id === app.id ? { ...r, status: next } : r)));
    setSelected((s) => (s && s.id === app.id ? { ...s, status: next } : s));
    try {
      await cmsFetch(`/api/cms/applications/${app.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: next }),
      });
      refreshCmsBadges();
      toast({
        title: "Status updated",
        description: `${app.fullName} → ${next}`,
      });
    } catch (err) {
      setData((rows) => rows.map((r) => (r.id === app.id ? { ...r, status: app.status } : r)));
      toast({ title: "Update failed", description: (err as Error).message, variant: "destructive" });
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await cmsFetch(`/api/cms/applications/${deleteTarget.id}`, { method: "DELETE" });
      toast({ title: "Application deleted", description: `${deleteTarget.applicationNo} removed.` });
      setDeleteTarget(null);
      // Reload current page
      const params = new URLSearchParams();
      if (status) params.set("status", status);
      if (q) params.set("q", q);
      params.set("page", String(page));
      const json = await cmsFetch<ListResponse<CmsApplication>>(`/api/cms/applications?${params.toString()}`);
      setData(json.data);
      setTotal(json.total);
      refreshCmsBadges();
    } catch (err) {
      toast({ title: "Delete failed", description: (err as Error).message, variant: "destructive" });
    } finally {
      setDeleting(false);
    }
  }

  async function handleExport() {
    setExporting(true);
    try {
      const params = new URLSearchParams();
      if (status) params.set("status", status);
      if (q) params.set("q", q);
      params.set("page", "1");
      const first = await cmsFetch<ListResponse<CmsApplication>>(`/api/cms/applications?${params.toString()}`);
      const all = [...first.data];
      const pages = Math.ceil(first.total / PAGE_SIZE);
      for (let p = 2; p <= pages; p++) {
        params.set("page", String(p));
        const next = await cmsFetch<ListResponse<CmsApplication>>(`/api/cms/applications?${params.toString()}`);
        all.push(...next.data);
      }
      exportCsv(all);
    } catch (err) {
      toast({ title: "Export failed", description: (err as Error).message, variant: "destructive" });
    } finally {
      setExporting(false);
    }
  }

  return (
    <PageMotion className="space-y-6">
      <CmsPageHeader
        eyebrow="Admissions Pipeline"
        title="Applications"
        description="Every student application submitted through the website — search, review, advance through the pipeline and export for records."
        actions={
          <Button
            variant="outline"
            onClick={handleExport}
            disabled={exporting || total === 0}
            className="rounded-xl border-gold/40 text-[#8a7248] hover:bg-gold/10 dark:text-gold-soft"
          >
            {exporting ? (
              <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
            ) : (
              <Download className="size-4" />
            )}
            Export CSV
          </Button>
        }
      />

      {/* Filters */}
      <Card className="rounded-2xl border-border/80 shadow-apple">
        <CardContent className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search name, email, phone, application no…"
              className="h-10 rounded-xl pl-10"
              aria-label="Search applications"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter by status">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.value}
                role="tab"
                aria-selected={status === tab.value}
                onClick={() => {
                  setStatus(tab.value);
                  setPage(1);
                }}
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

      {/* Table */}
      <Card className="overflow-hidden rounded-2xl border-border/80 shadow-apple">
        {loading ? (
          <div className="space-y-3 p-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="size-10 rounded-full" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-4 w-44" />
                  <Skeleton className="h-3 w-32" />
                </div>
                <Skeleton className="hidden h-5 w-20 rounded-full md:block" />
                <Skeleton className="h-5 w-24 rounded-full" />
              </div>
            ))}
          </div>
        ) : data.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon={<FileText className="size-6" />}
              title="No applications found"
              description={q ? `Nothing matches “${q}” in this view.` : "New submissions will land here the moment students apply."}
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="sticky top-0 z-10 bg-muted/60 backdrop-blur">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="min-w-56">Applicant</TableHead>
                  <TableHead className="min-w-44">Program</TableHead>
                  <TableHead className="hidden w-24 md:table-cell">Marks</TableHead>
                  <TableHead className="w-36">Status</TableHead>
                  <TableHead className="hidden w-28 lg:table-cell">Submitted</TableHead>
                  <TableHead className="w-24 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((app) => (
                  <TableRow
                    key={app.id}
                    className="cursor-pointer transition-colors hover:bg-gold/5"
                    onClick={() => {
                      setSelected(app);
                      setDetailOpen(true);
                    }}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-forest-pine to-forest-emerald text-xs font-bold text-ivory">
                          {initials(app.fullName)}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-foreground">{app.fullName}</p>
                          <p className="truncate text-xs text-muted-foreground">
                            {app.applicationNo} · {app.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-44">
                      <p className="truncate text-sm text-foreground">{app.programTitle || "—"}</p>
                      <p className="text-xs text-muted-foreground">{app.qualification || "Qualification n/a"}</p>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <span className="text-sm font-semibold text-foreground">
                        {app.marksObtained != null ? `${app.marksObtained}%` : "—"}
                      </span>
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button
                            className="group inline-flex items-center gap-1 rounded-full transition-transform hover:scale-105 focus-visible:outline-none"
                            aria-label={`Change status for ${app.fullName}`}
                          >
                            <StatusBadge status={app.status} />
                            <ChevronDown className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-44 rounded-xl">
                          <DropdownMenuLabel className="text-xs">Move to…</DropdownMenuLabel>
                          {ALL_STATUSES.map((s) => (
                            <DropdownMenuItem
                              key={s}
                              disabled={s === app.status}
                              onClick={() => changeStatus(app, s)}
                              className="capitalize"
                            >
                              <span
                                className={cn(
                                  "size-2 rounded-full",
                                  s === "new" && "bg-gold",
                                  s === "reviewing" && "bg-forest-medical",
                                  s === "accepted" && "bg-emerald-500",
                                  s === "rejected" && "bg-red-500",
                                  s === "waitlisted" && "bg-amber-500"
                                )}
                              />
                              {s}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <span className="text-xs text-muted-foreground" title={formatDateTime(app.createdAt)}>
                        {timeAgo(app.createdAt)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 rounded-lg hover:bg-forest-pine/10 hover:text-forest-emerald"
                          aria-label={`View ${app.fullName}`}
                          onClick={() => {
                            setSelected(app);
                            setDetailOpen(true);
                          }}
                        >
                          <UserRound className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-8 rounded-lg text-muted-foreground hover:bg-red-500/10 hover:text-red-600"
                          aria-label={`Delete ${app.fullName}`}
                          onClick={() => setDeleteTarget(app)}
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Pagination */}
        {!loading && total > 0 ? (
          <div className="flex items-center justify-between border-t border-border/60 px-5 py-3.5">
            <p className="text-xs text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{(page - 1) * PAGE_SIZE + 1}</span>–
              <span className="font-semibold text-foreground">{Math.min(page * PAGE_SIZE, total)}</span> of{" "}
              <span className="font-semibold text-foreground">{total}</span>
            </p>
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-lg"
                aria-label="Previous page"
              >
                <ChevronLeft className="size-4" />
                Prev
              </Button>
              <span className="px-2 text-xs font-semibold text-muted-foreground">
                {page} / {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg"
                aria-label="Next page"
              >
                Next
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        ) : null}
      </Card>

      {/* Detail dialog */}
      <Dialog open={detailOpen} onOpenChange={setDetailOpen}>
        <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto rounded-2xl border-border bg-card p-0">
          {selected ? (
            <>
              <div className="relative overflow-hidden bg-forest-obsidian px-6 py-6 text-ivory">
                <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-gold/10 blur-2xl" />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-forest-pine to-forest-emerald text-lg font-bold text-ivory ring-1 ring-gold/30">
                      {initials(selected.fullName)}
                    </div>
                    <div>
                      <p className="font-display text-2xl leading-tight">{selected.fullName}</p>
                      <p className="mt-1 text-xs text-forest-sage/80">
                        {selected.applicationNo} · Submitted {formatDateTime(selected.createdAt)}
                      </p>
                    </div>
                  </div>
                  <StatusBadge status={selected.status} />
                </div>
                <div className="relative mt-5 flex flex-wrap gap-2">
                  {ALL_STATUSES.map((s) => (
                    <button
                      key={s}
                      onClick={() => changeStatus(selected, s)}
                      className={cn(
                        "rounded-full border px-3 py-1 text-[11px] font-semibold capitalize transition-all",
                        s === selected.status
                          ? "border-gold bg-gold text-forest-obsidian"
                          : "border-forest-sage/30 text-forest-sage/80 hover:border-gold/60 hover:text-gold-soft"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6 px-6 py-6">
                <section>
                  <h3 className="label-xs mb-3 flex items-center gap-2 text-gold">
                    <UserRound className="size-3.5" />
                    Personal information
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <Detail label="Email" value={
                      <a href={`mailto:${selected.email}`} className="inline-flex items-center gap-1.5 text-forest-emerald hover:underline dark:text-forest-sage">
                        <Mail className="size-3.5" /> {selected.email}
                      </a>
                    } />
                    <Detail label="Phone" value={
                      <a href={`tel:${selected.phone}`} className="inline-flex items-center gap-1.5 text-forest-emerald hover:underline dark:text-forest-sage">
                        <Phone className="size-3.5" /> {selected.phone}
                      </a>
                    } />
                    <Detail label="CNIC" value={selected.cnic} />
                    <Detail label="Date of birth" value={selected.dob} />
                    <Detail label="Gender" value={<span className="capitalize">{selected.gender || "—"}</span>} />
                    <Detail label="City" value={selected.city} />
                    <div className="sm:col-span-2">
                      <Detail label="Address" value={
                        <span className="inline-flex items-start gap-1.5">
                          <MapPin className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                          {selected.address || "—"}
                        </span>
                      } />
                    </div>
                  </div>
                </section>

                <section>
                  <h3 className="label-xs mb-3 flex items-center gap-2 text-gold">
                    <GraduationCap className="size-3.5" />
                    Academic information
                  </h3>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <Detail label="Program" value={selected.programTitle || "—"} />
                    <Detail label="Qualification" value={selected.qualification || "—"} />
                    <Detail
                      label="Marks obtained"
                      value={selected.marksObtained != null ? `${selected.marksObtained}%` : "—"}
                    />
                    <Detail label="Source" value={<span className="capitalize">{selected.source}</span>} />
                  </div>
                </section>

                <section>
                  <h3 className="label-xs mb-3 text-gold">Guardian</h3>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <Detail label="Guardian name" value={selected.guardianName} />
                    <Detail label="Guardian phone" value={selected.guardianPhone} />
                  </div>
                </section>

                {selected.message ? (
                  <section>
                    <h3 className="label-xs mb-3 text-gold">Message from applicant</h3>
                    <p className="rounded-xl border border-gold/25 bg-gold/5 p-4 text-sm leading-relaxed text-foreground">
                      {selected.message}
                    </p>
                  </section>
                ) : null}

                <div className="flex items-center justify-between border-t border-border/60 pt-4">
                  <p className="text-[11px] text-muted-foreground">Last updated {formatDateTime(selected.createdAt)}</p>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="rounded-lg"
                    onClick={() => {
                      setDetailOpen(false);
                      setDeleteTarget(selected);
                    }}
                  >
                    <Trash2 className="size-4" />
                    Delete application
                  </Button>
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-2xl">Delete this application?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTarget
                ? `${deleteTarget.fullName} (${deleteTarget.applicationNo}) will be permanently removed. This action cannot be undone.`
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
