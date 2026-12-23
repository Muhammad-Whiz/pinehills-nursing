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
  type CmsGalleryImage,
  type ListResponse,
} from "@/components/cms/cms-fetch";
import { CmsPageHeader, EmptyState, PageMotion } from "@/components/cms/shared";
import { Images, Pencil, Plus, Trash2 } from "lucide-react";

const CATEGORIES = ["Campus", "Clinical", "Facilities", "Students", "Events", "People"];
const RATIOS = [
  { value: "landscape", label: "Landscape (4:3)" },
  { value: "portrait", label: "Portrait (3:4)" },
  { value: "square", label: "Square (1:1)" },
];

type ImageForm = {
  title: string;
  caption: string;
  url: string;
  category: string;
  aspectRatio: string;
  sortOrder: string;
};

const EMPTY_FORM: ImageForm = {
  title: "",
  caption: "",
  url: "",
  category: "Campus",
  aspectRatio: "landscape",
  sortOrder: "0",
};

const ASPECT_CLASS: Record<string, string> = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  square: "aspect-square",
};

export default function CmsGalleryPage() {
  const [data, setData] = React.useState<CmsGalleryImage[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState("all");
  const [formOpen, setFormOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<CmsGalleryImage | null>(null);
  const [form, setForm] = React.useState<ImageForm>(EMPTY_FORM);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<CmsGalleryImage | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const json = await cmsFetch<ListResponse<CmsGalleryImage>>("/api/cms/gallery");
      setData(json.data);
    } catch (err) {
      toast({ title: "Failed to load gallery", description: (err as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  const filtered = React.useMemo(
    () => (filter === "all" ? data : data.filter((img) => img.category === filter)),
    [data, filter]
  );

  function openCreate() {
    setEditing(null);
    setForm({ ...EMPTY_FORM, sortOrder: String(data.length) });
    setFormOpen(true);
  }

  function openEdit(image: CmsGalleryImage) {
    setEditing(image);
    setForm({
      title: image.title,
      caption: image.caption || "",
      url: image.url,
      category: image.category,
      aspectRatio: image.aspectRatio,
      sortOrder: String(image.sortOrder),
    });
    setFormOpen(true);
  }

  async function handleSave() {
    if (form.title.trim().length < 2 || !form.url.trim()) {
      toast({ title: "Missing fields", description: "A title and image URL are required." });
      return;
    }
    setSaving(true);
    const payload = {
      title: form.title.trim(),
      caption: form.caption.trim(),
      url: form.url.trim(),
      category: form.category,
      aspectRatio: form.aspectRatio,
      sortOrder: parseInt(form.sortOrder, 10) || 0,
    };
    try {
      if (editing) {
        await cmsFetch(`/api/cms/gallery/${editing.id}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        toast({ title: "Image updated", description: `“${payload.title}” saved.` });
      } else {
        await cmsFetch("/api/cms/gallery", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast({ title: "Image added", description: `“${payload.title}” joined the gallery.` });
      }
      setFormOpen(false);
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
      await cmsFetch(`/api/cms/gallery/${deleteTarget.id}`, { method: "DELETE" });
      toast({ title: "Image deleted", description: `“${deleteTarget.title}” removed.` });
      setDeleteTarget(null);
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
        eyebrow="Visual Archive"
        title="Gallery"
        description="Curate the campus visual story — every image, caption and collection that shapes how Pine Hills is seen."
        actions={
          <Button
            onClick={openCreate}
            className="rounded-xl bg-forest-pine text-ivory hover:bg-forest-emerald dark:bg-gold dark:text-forest-obsidian dark:hover:bg-gold-soft"
          >
            <Plus className="size-4" />
            Add image
          </Button>
        }
      />

      {/* Category filter */}
      <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter by category">
        {[{ value: "all", label: `All (${data.length})` }, ...CATEGORIES.map((c) => ({
          value: c,
          label: `${c} (${data.filter((d) => d.category === c).length})`,
        }))].map((tab) => (
          <button
            key={tab.value}
            role="tab"
            aria-selected={filter === tab.value}
            onClick={() => setFilter(tab.value)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-300",
              filter === tab.value
                ? "border-forest-pine bg-forest-pine text-ivory shadow-apple dark:border-gold dark:bg-gold dark:text-forest-obsidian"
                : "border-border bg-card text-muted-foreground hover:border-forest-emerald/40 hover:text-foreground"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="columns-1 gap-4 sm:columns-2 xl:columns-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <Skeleton key={i} className={cn("mb-4 w-full rounded-2xl", i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]")} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Images className="size-6" />}
          title="No images in this collection"
          description="Add photographs of campus, clinical training and student life."
        />
      ) : (
        <div className="columns-1 gap-4 sm:columns-2 xl:columns-3">
          {filtered.map((image, i) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.5) }}
              className="mb-4 break-inside-avoid"
            >
              <Card className="group overflow-hidden rounded-2xl border-border/80 shadow-apple transition-all duration-500 hover:-translate-y-1 hover:shadow-apple-lg">
                <div className={cn("relative overflow-hidden bg-muted", ASPECT_CLASS[image.aspectRatio] || "aspect-[4/3]")}>
                  <img
                    src={image.url}
                    alt={image.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 flex gap-1.5">
                    <span className="rounded-full bg-forest-obsidian/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur">
                      {image.category}
                    </span>
                  </div>
                  <span className="absolute right-3 top-3 rounded-full bg-forest-obsidian/70 px-2 py-0.5 text-[10px] font-semibold text-ivory backdrop-blur">
                    #{image.sortOrder}
                  </span>
                </div>
                <CardContent className="p-4">
                  <p className="font-display text-base leading-snug text-foreground">{image.title}</p>
                  {image.caption ? (
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {image.caption}
                    </p>
                  ) : null}
                  <div className="mt-3 flex items-center gap-1.5">
                    <Button variant="outline" size="sm" onClick={() => openEdit(image)} className="rounded-lg">
                      <Pencil className="size-3.5" />
                      Edit
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="ml-auto size-8 rounded-lg text-muted-foreground hover:bg-red-500/10 hover:text-red-600"
                      aria-label={`Delete ${image.title}`}
                      onClick={() => setDeleteTarget(image)}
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
              {editing ? "Edit image" : "Add a gallery image"}
            </DialogTitle>
            <DialogDescription>
              Images appear in the public gallery masonry and cinematic slideshow.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="img-url" className="text-sm font-semibold">
                Image URL
              </Label>
              <Input
                id="img-url"
                value={form.url}
                onChange={(e) => setForm((f) => ({ ...f, url: e.target.value }))}
                placeholder="/images/site/campus-main.jpg"
                className="rounded-xl font-mono text-xs"
              />
              {form.url.trim() ? (
                <div className="mt-1 overflow-hidden rounded-xl border border-border bg-muted/30">
                  <img
                    src={form.url}
                    alt="Preview"
                    className="aspect-video w-full object-cover"
                    onError={(e) => {
                      const el = e.target as HTMLImageElement;
                      el.style.display = "none";
                    }}
                    onLoad={(e) => {
                      const el = e.target as HTMLImageElement;
                      el.style.display = "";
                    }}
                  />
                </div>
              ) : null}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="img-title" className="text-sm font-semibold">
                Title
              </Label>
              <Input
                id="img-title"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="Simulation Lab"
                className="rounded-xl"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="img-caption" className="text-sm font-semibold">
                Caption
              </Label>
              <Textarea
                id="img-caption"
                value={form.caption}
                onChange={(e) => setForm((f) => ({ ...f, caption: e.target.value }))}
                placeholder="High-fidelity clinical simulation training…"
                className="min-h-16 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="grid gap-2">
                <Label className="text-sm font-semibold">Category</Label>
                <Select value={form.category} onValueChange={(v) => setForm((f) => ({ ...f, category: v }))}>
                  <SelectTrigger className="w-full rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label className="text-sm font-semibold">Aspect ratio</Label>
                <Select value={form.aspectRatio} onValueChange={(v) => setForm((f) => ({ ...f, aspectRatio: v }))}>
                  <SelectTrigger className="w-full rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {RATIOS.map((r) => (
                      <SelectItem key={r.value} value={r.value}>
                        {r.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="img-sort" className="text-sm font-semibold">
                  Sort order
                </Label>
                <Input
                  id="img-sort"
                  type="number"
                  min={0}
                  value={form.sortOrder}
                  onChange={(e) => setForm((f) => ({ ...f, sortOrder: e.target.value }))}
                  className="rounded-xl"
                />
              </div>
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
              {saving ? "Saving…" : editing ? "Save changes" : "Add to gallery"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-2xl">Delete this image?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTarget ? `“${deleteTarget.title}” will be permanently removed from the gallery.` : ""}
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
