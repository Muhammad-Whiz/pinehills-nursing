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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import {
  cmsFetch,
  refreshCmsBadges,
  type CmsNewsArticle,
  type ListResponse,
} from "@/components/cms/cms-fetch";
import {
  CmsPageHeader,
  EmptyState,
  PageMotion,
  formatDate,
} from "@/components/cms/shared";
import {
  ExternalLink,
  Newspaper,
  Pencil,
  Plus,
  Star,
  Trash2,
} from "lucide-react";

const CATEGORIES = ["Insight", "Career Guide", "Announcement", "Campus", "Clinical", "Achievement"];

type ArticleForm = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  readMinutes: string;
  published: boolean;
  featured: boolean;
};

const EMPTY_FORM: ArticleForm = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  category: "Insight",
  readMinutes: "4",
  published: true,
  featured: false,
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 90);
}

export default function CmsNewsPage() {
  const [data, setData] = React.useState<CmsNewsArticle[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [formOpen, setFormOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<CmsNewsArticle | null>(null);
  const [form, setForm] = React.useState<ArticleForm>(EMPTY_FORM);
  const [slugTouched, setSlugTouched] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [deleteTarget, setDeleteTarget] = React.useState<CmsNewsArticle | null>(null);
  const [deleting, setDeleting] = React.useState(false);

  const load = React.useCallback(async () => {
    setLoading(true);
    try {
      const json = await cmsFetch<ListResponse<CmsNewsArticle>>("/api/cms/news");
      setData(json.data);
    } catch (err) {
      toast({ title: "Failed to load articles", description: (err as Error).message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY_FORM);
    setSlugTouched(false);
    setFormOpen(true);
  }

  function openEdit(article: CmsNewsArticle) {
    setEditing(article);
    setSlugTouched(true);
    setForm({
      title: article.title,
      slug: article.slug,
      excerpt: article.excerpt || "",
      content: article.content,
      coverImage: article.coverImage || "",
      category: article.category,
      readMinutes: String(article.readMinutes),
      published: article.published,
      featured: article.featured,
    });
    setFormOpen(true);
  }

  function updateTitle(title: string) {
    setForm((f) => ({
      ...f,
      title,
      slug: slugTouched ? f.slug : slugify(title),
    }));
  }

  async function handleSave() {
    if (form.title.trim().length < 3) {
      toast({ title: "Title too short", description: "Give the article a title of at least 3 characters." });
      return;
    }
    setSaving(true);
    const payload = {
      title: form.title.trim(),
      slug: form.slug.trim() || slugify(form.title),
      excerpt: form.excerpt.trim(),
      content: form.content,
      coverImage: form.coverImage.trim(),
      category: form.category,
      readMinutes: parseInt(form.readMinutes, 10) || 4,
      published: form.published,
      featured: form.featured,
    };
    try {
      if (editing) {
        await cmsFetch(`/api/cms/news/${editing.id}`, {
          method: "PATCH",
          body: JSON.stringify(payload),
        });
        toast({ title: "Article updated", description: `“${payload.title}” saved.` });
      } else {
        await cmsFetch("/api/cms/news", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        toast({ title: "Article created", description: `“${payload.title}” is now in the newsroom.` });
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
      await cmsFetch(`/api/cms/news/${deleteTarget.id}`, { method: "DELETE" });
      toast({ title: "Article deleted", description: `“${deleteTarget.title}” removed.` });
      setDeleteTarget(null);
      await load();
      refreshCmsBadges();
    } catch (err) {
      toast({ title: "Delete failed", description: (err as Error).message, variant: "destructive" });
    } finally {
      setDeleting(false);
    }
  }

  async function quickToggle(article: CmsNewsArticle, field: "published" | "featured") {
    setData((rows) => rows.map((r) => (r.id === article.id ? { ...r, [field]: !r[field] } : r)));
    try {
      await cmsFetch(`/api/cms/news/${article.id}`, {
        method: "PATCH",
        body: JSON.stringify({ [field]: !article[field] }),
      });
    } catch (err) {
      setData((rows) => rows.map((r) => (r.id === article.id ? { ...r, [field]: article[field] } : r)));
      toast({ title: "Update failed", description: (err as Error).message, variant: "destructive" });
    }
  }

  return (
    <PageMotion className="space-y-6">
      <CmsPageHeader
        eyebrow="Newsroom"
        title="News & Stories"
        description="The editorial voice of Pine Hills — publish insights, guides and announcements that appear on the public news journal."
        actions={
          <Button
            onClick={openCreate}
            className="rounded-xl bg-forest-pine text-ivory hover:bg-forest-emerald dark:bg-gold dark:text-forest-obsidian dark:hover:bg-gold-soft"
          >
            <Plus className="size-4" />
            New article
          </Button>
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="overflow-hidden rounded-2xl">
              <Skeleton className="aspect-video w-full rounded-none" />
              <CardContent className="space-y-2 p-5">
                <Skeleton className="h-4 w-20 rounded-full" />
                <Skeleton className="h-5 w-4/5" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : data.length === 0 ? (
        <EmptyState
          icon={<Newspaper className="size-6" />}
          title="No articles yet"
          description="Write the first story for the Pine Hills news journal."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.map((article, i) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.5) }}
            >
              <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border-border/80 shadow-apple transition-all duration-500 hover:-translate-y-1 hover:shadow-apple-lg">
                <div className="relative aspect-video overflow-hidden bg-muted">
                  {article.coverImage ? (
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-forest-pine to-forest-obsidian">
                      <Newspaper className="size-8 text-gold/60" />
                    </div>
                  )}
                  <div className="absolute left-3 top-3 flex gap-1.5">
                    <span className="rounded-full bg-forest-obsidian/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur">
                      {article.category}
                    </span>
                    {article.featured ? (
                      <span className="flex items-center gap-1 rounded-full bg-gold/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-forest-obsidian">
                        <Star className="size-2.5 fill-current" />
                        Featured
                      </span>
                    ) : null}
                  </div>
                  {!article.published ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-forest-obsidian/60 backdrop-blur-[2px]">
                      <span className="rounded-full border border-ivory/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-ivory">
                        Draft
                      </span>
                    </div>
                  ) : null}
                </div>
                <CardContent className="flex flex-1 flex-col p-5">
                  <p className="font-display text-lg leading-snug text-foreground">{article.title}</p>
                  <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                    {article.excerpt || "No excerpt — the opening of the article will be used."}
                  </p>
                  <p className="mt-3 text-[11px] text-muted-foreground">
                    {formatDate(article.publishedAt)} · {article.readMinutes} min read · /news/{article.slug}
                  </p>
                  <div className="mt-4 flex items-center gap-2 border-t border-border/60 pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openEdit(article)}
                      className="rounded-lg"
                    >
                      <Pencil className="size-3.5" />
                      Edit
                    </Button>
                    <a
                      href={`/news/${article.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-forest-emerald/40 hover:text-forest-emerald"
                    >
                      <ExternalLink className="size-3.5" />
                      View
                    </a>
                    <div className="ml-auto flex items-center gap-2">
                      <label className="flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
                        <Switch
                          checked={article.published}
                          onCheckedChange={() => quickToggle(article, "published")}
                          aria-label="Toggle published"
                        />
                        Live
                      </label>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8 rounded-lg text-muted-foreground hover:bg-red-500/10 hover:text-red-600"
                        aria-label={`Delete ${article.title}`}
                        onClick={() => setDeleteTarget(article)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Create / edit dialog */}
      <Dialog open={formOpen} onOpenChange={setFormOpen}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">
              {editing ? "Edit article" : "Write a new article"}
            </DialogTitle>
            <DialogDescription>
              {editing
                ? "Refine the story — changes are saved to the database immediately."
                : "New stories appear on the public news journal when published."}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="article-title" className="text-sm font-semibold">
                Title
              </Label>
              <Input
                id="article-title"
                value={form.title}
                onChange={(e) => updateTitle(e.target.value)}
                placeholder="The growing scope of nursing in Pakistan"
                className="rounded-xl"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="article-slug" className="text-sm font-semibold">
                Slug
              </Label>
              <div className="flex items-center gap-2">
                <span className="shrink-0 text-xs text-muted-foreground">/news/</span>
                <Input
                  id="article-slug"
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setForm((f) => ({ ...f, slug: slugify(e.target.value) }));
                  }}
                  placeholder="auto-generated-from-title"
                  className="rounded-xl font-mono text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                <Label htmlFor="article-minutes" className="text-sm font-semibold">
                  Read time (minutes)
                </Label>
                <Input
                  id="article-minutes"
                  type="number"
                  min={1}
                  max={90}
                  value={form.readMinutes}
                  onChange={(e) => setForm((f) => ({ ...f, readMinutes: e.target.value }))}
                  className="rounded-xl"
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="article-cover" className="text-sm font-semibold">
                Cover image URL
              </Label>
              <Input
                id="article-cover"
                value={form.coverImage}
                onChange={(e) => setForm((f) => ({ ...f, coverImage: e.target.value }))}
                placeholder="/images/gen/library-study.png"
                className="rounded-xl font-mono text-xs"
              />
              {form.coverImage ? (
                <div className="mt-1 overflow-hidden rounded-xl border border-border">
                  <img
                    src={form.coverImage}
                    alt="Cover preview"
                    className="aspect-video w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>
              ) : null}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="article-excerpt" className="text-sm font-semibold">
                Excerpt
              </Label>
              <Textarea
                id="article-excerpt"
                value={form.excerpt}
                onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
                placeholder="A one-or-two sentence summary shown on cards and search results…"
                className="min-h-20 rounded-xl"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="article-content" className="text-sm font-semibold">
                Content
              </Label>
              <Textarea
                id="article-content"
                value={form.content}
                onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                placeholder="Write the full article here…"
                className="min-h-48 rounded-xl"
              />
              <p className="text-[11px] text-muted-foreground">
                Separate paragraphs with a blank line.
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-border bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between">
              <label className="flex cursor-pointer items-center gap-3">
                <Switch
                  checked={form.published}
                  onCheckedChange={(v) => setForm((f) => ({ ...f, published: v }))}
                  aria-label="Toggle published"
                />
                <div>
                  <p className="text-sm font-semibold">Published</p>
                  <p className="text-[11px] text-muted-foreground">Visible on the public site</p>
                </div>
              </label>
              <label className="flex cursor-pointer items-center gap-3">
                <Switch
                  checked={form.featured}
                  onCheckedChange={(v) => setForm((f) => ({ ...f, featured: v }))}
                  aria-label="Toggle featured"
                />
                <div>
                  <p className="text-sm font-semibold">Featured</p>
                  <p className="text-[11px] text-muted-foreground">Pinned to the top of the journal</p>
                </div>
              </label>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setFormOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={saving}
              className={cn(
                "rounded-xl bg-forest-pine text-ivory hover:bg-forest-emerald",
                "dark:bg-gold dark:text-forest-obsidian dark:hover:bg-gold-soft"
              )}
            >
              {saving ? "Saving…" : editing ? "Save changes" : "Publish article"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-2xl">Delete this article?</AlertDialogTitle>
            <AlertDialogDescription>
              {deleteTarget ? `“${deleteTarget.title}” will be permanently removed from the newsroom.` : ""}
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
