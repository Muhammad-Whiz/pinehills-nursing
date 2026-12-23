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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import {
  cmsFetch,
  refreshCmsBadges,
  type CmsLeadershipMember,
  type ListResponse,
} from "@/components/cms/cms-fetch";
import { CmsPageHeader, EmptyState, PageMotion, initials } from "@/components/cms/shared";
import { Pencil, Plus, Trash2, Users } from "lucide-react";

const GROUPS = [
  { value: "leadership", label: "Leadership" },
  { value: "bogs", label: "BOGS" },
  { value: "qec", label: "QEC" },
  { value: "faculty", label: "Faculty" },
];

type MemberForm = {
  name: string;
  role: string;
  roleGroup: string;
  photoUrl: string;
  message: string;
  sortOrder: string;
};

const EMPTY_FORM: MemberForm = {
  name: "",
  role: "",
  roleGroup: "leadership",
  photoUrl: "",
  message: "",
  sortOrder: "0",
};

export default function CmsLeadershipPage() {
  const [data, setData] = React.useState<CmsLeadershipMember[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [group, setGroup] = React.useState("leadership");
  const [formOpen, setFormOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<CmsLeadershipMember | null>(null);
  const [form, setForm] = React.useState<MemberForm>(EMPTY_FORM);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<CmsLeadershipMember | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const json = await cmsFetch<ListResponse<CmsLeadershipMember>>("/api/cms/leadership");
      setData(json.data);
    } catch (err) {
      toast({ title: "Failed to load people", description: (err as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const filtered = React.useMemo(
    () => data.filter((m) => m.roleGroup === group),
    [data, group]
  );

  function openCreate() {
    setEditing(null);
    setForm({ ...EMPTY_FORM, roleGroup: group, sortOrder: String(filtered.length) });
    setFormOpen(true);
  }

  function openEdit(member: CmsLeadershipMember) {
    setEditing(member);
    setForm({
      name: member.name,
      role: member.role,
      roleGroup: member.roleGroup,
      photoUrl: member.photoUrl || "",
      message: member.message || "",
      sortOrder: String(member.sortOrder),
    });
    setFormOpen(true);
  }

  async function handleSave() {
    if (form.name.trim().length < 2 || form.role.trim().length < 2) {
      toast({ title: "Missing fields", description: "Name and role are required." });
      return;
    }
    setSaving(true);
    const payload = {
      name: form.name.trim(),
      role: form.role.trim(),
      roleGroup: form.roleGroup,
      photoUrl: form.photoUrl.trim(),
      message: form.message.trim(),
      sortOrder: parseInt(form.sortOrder, 10) || 0,
    };
    try {
      if (editing) {
        await cmsFetch(`/api/cms/leadership/${editing.id}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        toast({ title: "Member updated", description: `${payload.name} saved.` });
      } else {
        await cmsFetch("/api/cms/leadership", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast({ title: "Member added", description: `${payload.name} joined ${payload.roleGroup}.` });
      }
      setFormOpen(false);
      setGroup(payload.roleGroup);
      await load();
      refreshCmsBadges();
    } catch (err) {
      toast({
        title: editing ? "Update failed" : "Creation failed",
        description: (err as Error).message,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await cmsFetch(`/api/cms/leadership/${deleteTarget.id}`, { method: "DELETE" });
      toast({ title: "Member removed", description: `${deleteTarget.name} deleted.` });
      setDeleteTarget(null);
      await load();
    } catch (err) {
      toast({ title: "Delete failed", description: (err as Error).message, variant: "destructive" });
    } finally {
      setDeleting(false);
    }
  }

  return (
    <PageMotion className="space-y-6">
      <CmsPageHeader
        eyebrow="The People of Pine Hills"
        title="Leadership & People"
        description="Stewards of the institute — leadership, the Board of Governors, the Quality Enhancement Cell and faculty profiles."
        actions={
          <Button
            onClick={openCreate}
            className="rounded-xl bg-forest-pine text-ivory hover:bg-forest-emerald dark:bg-gold dark:text-forest-obsidian dark:hover:bg-gold-soft"
          >
            <Plus className="size-4" />
            Add member
          </Button>
        }
      />

      {/* Group tabs */}
      <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter by group">
        {GROUPS.map((g) => (
          <button
            key={g.value}
            role="tab"
            aria-selected={group === g.value}
            onClick={() => setGroup(g.value)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-300",
              group === g.value
                ? "border-forest-pine bg-forest-pine text-ivory shadow-apple dark:border-gold dark:bg-gold dark:text-forest-obsidian"
                : "border-border bg-card text-muted-foreground hover:border-forest-emerald/40 hover:text-foreground"
            )}
          >
            {g.label} ({data.filter((m) => m.roleGroup === g.value).length})
          </button>
        ))}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="rounded-2xl">
              <CardContent className="flex items-start gap-4 p-5">
                <Skeleton className="size-16 rounded-2xl" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-3 w-full" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Users className="size-6" />}
          title={`No ${GROUPS.find((g) => g.value === group)?.label} members`}
          description="Add the people who shape the institute."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.5) }}
            >
              <Card className="group h-full overflow-hidden rounded-2xl border-border/80 shadow-apple transition-all duration-500 hover:-translate-y-1 hover:shadow-apple-lg">
                <CardContent className="flex h-full flex-col p-5">
                  <div className="flex items-start gap-4">
                    {member.photoUrl ? (
                      <img
                        src={member.photoUrl}
                        alt={member.name}
                        className="size-16 shrink-0 rounded-2xl object-cover ring-1 ring-gold/25"
                      />
                    ) : (
                      <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-forest-pine to-forest-emerald text-lg font-bold text-ivory ring-1 ring-gold/25">
                        {initials(member.name)}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-lg leading-tight text-foreground">{member.name}</p>
                      <p className="mt-1 text-xs font-semibold text-[#8a7248] dark:text-gold-soft">
                        {member.role}
                      </p>
                      <p className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                        #{member.sortOrder} · {member.roleGroup}
                      </p>
                    </div>
                  </div>
                  {member.message ? (
                    <p className="mt-4 line-clamp-3 flex-1 text-xs leading-relaxed text-muted-foreground">
                      “{member.message}”
                    </p>
                  ) : (
                    <div className="flex-1" />
                  )}
                  <div className="mt-4 flex items-center gap-1.5 border-t border-border/60 pt-4">
                    <Button variant="outline" size="sm" onClick={() => openEdit(member)} className="rounded-lg">
                      <Pencil className="size-3.5" />
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="ml-auto size-8 rounded-lg text-muted-foreground hover:bg-red-500/10 hover:text-red-600"
                      aria-label={`Delete ${member.name}`}
                      onClick={() => setDeleteTarget(member)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add / edit dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">
              {editing ? "Edit member" : "Add a member"}
            </DialogTitle>
            <DialogDescription>
              Profiles appear on the About, QEC and governance sections of the site.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="member-name" className="text-sm font-semibold">
                  Full name
                </Label>
                <Input
                  id="member-name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Mushtaq Ahmed Ghani"
                  className="rounded-xl"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="member-role" className="text-sm font-semibold">
                  Role / title
                </Label>
                <Input
                  id="member-role"
                  value={form.role}
                  onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                  placeholder="Founder & Chairman"
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label className="text-sm font-semibold">Group</Label>
                <Select value={form.roleGroup} onValueChange={(v) => setForm((f) => ({ ...f, roleGroup: v }))}>
                  <SelectTrigger className="w-full rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {GROUPS.map((g) => (
                      <SelectItem key={g.value} value={g.value}>
                        {g.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="member-sort" className="text-sm font-semibold">
                  Sort order
                </Label>
                <Input
                  id="member-sort"
                  type="number"
                  min={0}
                  value={form.sortOrder}
                  onChange={(e) => setForm((f) => ({ ...f, sortOrder: e.target.value }))}
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="member-photo" className="text-sm font-semibold">
                Photo URL
              </Label>
              <Input
                id="member-photo"
                value={form.photoUrl}
                onChange={(e) => setForm((f) => ({ ...f, photoUrl: e.target.value }))}
                placeholder="/images/site/founder.jpg"
                className="rounded-xl font-mono text-xs"
              />
              {form.photoUrl.trim() ? (
                <img
                  src={form.photoUrl}
                  alt="Photo preview"
                  className="mt-1 size-20 rounded-2xl object-cover ring-1 ring-gold/25"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.visibility = "hidden";
                  }}
                />
              ) : null}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="member-message" className="text-sm font-semibold">
                Message / bio
              </Label>
              <Textarea
                id="member-message"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="A short message or biography shown on their profile…"
                className="min-h-28 rounded-xl"
              />
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setFormOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={saving}
              className="rounded-xl bg-forest-pine text-ivory hover:bg-forest-emerald dark:bg-gold dark:text-forest-obsidian dark:hover:bg-gold-soft"
            >
              {saving ? "Saving…" : editing ? "Save changes" : "Add member"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-2xl">Remove this member?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTarget ? `${deleteTarget.name} (${deleteTarget.role}) will be permanently removed.` : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleting}
              className="rounded-xl bg-destructive text-white hover:bg-destructive/90"
            >
              {deleting ? "Removing…" : "Remove permanently"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </PageMotion>
  );
}
