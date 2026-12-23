"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Activity,
  Briefcase,
  ExternalLink,
  FileText,
  Images,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Newspaper,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { initials, timeAgo } from "@/components/cms/shared";

// ─── Types ────────────────────────────────────────────────────

type CmsAdminInfo = { id: string; name: string; email: string; role: string };

type BadgeCounts = { applicationsNew: number; messagesNew: number };

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  badgeKey?: keyof BadgeCounts;
  exact?: boolean;
};

const NAV_SECTIONS: { title: string; items: NavItem[] }[] = [
  {
    title: "Overview",
    items: [{ label: "Dashboard", href: "/cms", icon: LayoutDashboard, exact: true }],
  },
  {
    title: "Submissions",
    items: [
      { label: "Applications", href: "/cms/applications", icon: FileText, badgeKey: "applicationsNew" },
      { label: "Messages", href: "/cms/messages", icon: Mail, badgeKey: "messagesNew" },
      { label: "Career Applications", href: "/cms/careers", icon: Briefcase },
    ],
  },
  {
    title: "Content",
    items: [
      { label: "News & Stories", href: "/cms/news", icon: Newspaper },
      { label: "Gallery", href: "/cms/gallery", icon: Images },
      { label: "Leadership & People", href: "/cms/leadership", icon: Users },
    ],
  },
  {
    title: "System",
    items: [
      { label: "Activity Log", href: "/cms/activity", icon: Activity },
      { label: "View Website", href: "/", icon: ExternalLink },
    ],
  },
];

const PAGE_TITLES: { match: (p: string) => boolean; title: string }[] = [
  { match: (p) => p === "/cms", title: "Dashboard" },
  { match: (p) => p.startsWith("/cms/applications"), title: "Applications" },
  { match: (p) => p.startsWith("/cms/messages"), title: "Messages" },
  { match: (p) => p.startsWith("/cms/careers"), title: "Career Applications" },
  { match: (p) => p.startsWith("/cms/news"), title: "News & Stories" },
  { match: (p) => p.startsWith("/cms/gallery"), title: "Gallery" },
  { match: (p) => p.startsWith("/cms/leadership"), title: "Leadership & People" },
  { match: (p) => p.startsWith("/cms/activity"), title: "Activity Log" },
];

function pageTitle(pathname: string): string {
  return PAGE_TITLES.find((t) => t.match(pathname))?.title || "Command Center";
}

// ─── Logo mark ────────────────────────────────────────────────

function SidebarLogo() {
  return (
    <Link href="/cms" className="group flex items-center gap-3 px-5 py-6">
      <div className="relative">
        <img
          src="/images/site/logo.png"
          alt="Pine Hills logo"
          className="h-10 w-10 rounded-xl object-cover ring-1 ring-gold/30"
        />
        <span className="absolute -inset-1 rounded-xl bg-gold/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
      <div>
        <p className="font-display text-lg leading-none text-ivory">Pine Hills</p>
        <p className="label-xs mt-1.5 text-gold">Command Center</p>
      </div>
    </Link>
  );
}

// ─── Sidebar nav ──────────────────────────────────────────────

function SidebarNav({
  pathname,
  counts,
  onNavigate,
}: {
  pathname: string;
  counts: BadgeCounts;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="CMS navigation" className="flex-1 space-y-6 overflow-y-auto px-3 py-4 scroll-area-thin">
      {NAV_SECTIONS.map((section) => (
        <div key={section.title}>
          <p className="label-xs px-3 pb-2 text-forest-sage/60">{section.title}</p>
          <ul className="space-y-1">
            {section.items.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              const badge = item.badgeKey ? counts[item.badgeKey] : 0;
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300",
                      active
                        ? "bg-forest-pine/50 text-ivory"
                        : "text-forest-sage/80 hover:translate-x-1 hover:bg-forest-pine/25 hover:text-ivory"
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="cms-nav-indicator"
                        className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-gold"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    <Icon
                      className={cn(
                        "size-[18px] shrink-0 transition-colors",
                        active ? "text-gold" : "text-forest-sage/60 group-hover:text-gold-soft"
                      )}
                    />
                    <span className="flex-1 truncate">{item.label}</span>
                    {badge > 0 ? (
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1.5 text-[10px] font-bold text-forest-obsidian shadow-gold-glow">
                        {badge > 99 ? "99+" : badge}
                      </span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

// ─── Sidebar footer (admin card + logout) ─────────────────────

function SidebarFooter({ admin, onLogout }: { admin: CmsAdminInfo; onLogout: () => void }) {
  return (
    <div className="border-t border-forest-pine/40 p-4">
      <div className="flex items-center gap-3 rounded-xl bg-forest-pine/25 p-3">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-soft text-xs font-bold text-forest-obsidian">
          {initials(admin.name)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ivory">{admin.name}</p>
          <p className="flex items-center gap-1 truncate text-[11px] text-forest-sage/70">
            <ShieldCheck className="size-3 text-gold" />
            {admin.role}
          </p>
        </div>
      </div>
      <Button
        variant="ghost"
        onClick={onLogout}
        className="mt-3 w-full justify-start gap-3 text-forest-sage/70 hover:bg-red-500/10 hover:text-red-300"
      >
        <LogOut className="size-4" />
        Sign out
      </Button>
    </div>
  );
}

// ─── Full-screen auth loader ──────────────────────────────────

function AuthLoader() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-forest-obsidian">
      <div className="relative">
        <div className="absolute inset-0 animate-breathe rounded-full bg-gold/20 blur-2xl" />
        <img
          src="/images/site/logo.png"
          alt="Pine Hills logo"
          className="relative h-16 w-16 rounded-2xl object-cover ring-1 ring-gold/40"
        />
      </div>
      <div className="text-center">
        <p className="font-display text-2xl text-ivory">Pine Hills</p>
        <p className="label-xs mt-2 text-gold">Content Command Center</p>
      </div>
      <div className="h-px w-40 overflow-hidden bg-forest-pine">
        <motion.div
          className="h-full w-1/2 bg-gold"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}

// ─── Admin shell ──────────────────────────────────────────────

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/cms/login";

  const [admin, setAdmin] = React.useState<CmsAdminInfo | null>(null);
  const [authChecked, setAuthChecked] = React.useState(false);
  const [counts, setCounts] = React.useState<BadgeCounts>({ applicationsNew: 0, messagesNew: 0 });
  const [lastLogin, setLastLogin] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Auth check
  React.useEffect(() => {
    if (isLoginPage) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/cms/auth/me", { credentials: "include" });
        if (res.status === 401) {
          router.replace("/cms/login");
          return;
        }
        const json = await res.json();
        if (!cancelled && json.admin) {
          setAdmin(json.admin);
          setAuthChecked(true);
        }
      } catch {
        if (!cancelled) router.replace("/cms/login");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isLoginPage, router]);

  // Badge counts (poll + custom refresh event)
  React.useEffect(() => {
    if (isLoginPage || !authChecked) return;

    let cancelled = false;
    const load = async () => {
      try {
        const res = await fetch("/api/cms/stats", { credentials: "include" });
        if (res.status === 401) return;
        const json = await res.json();
        if (!cancelled && json.counts) {
          setCounts({
            applicationsNew: json.counts.applicationsNew || 0,
            messagesNew: json.counts.messagesNew || 0,
          });
          setLastLogin(new Date().toISOString());
        }
      } catch {
        /* silent */
      }
    };
    load();
    const interval = setInterval(load, 60_000);
    const onRefresh = () => load();
    window.addEventListener("cms:refresh-badges", onRefresh);
    return () => {
      cancelled = true;
      clearInterval(interval);
      window.removeEventListener("cms:refresh-badges", onRefresh);
    };
  }, [isLoginPage, authChecked]);

  const handleLogout = React.useCallback(async () => {
    try {
      await fetch("/api/cms/auth/logout", { method: "POST", credentials: "include" });
    } catch {
      /* ignore */
    }
    router.replace("/cms/login");
  }, [router]);

  // Login page renders standalone
  if (isLoginPage) {
    return <>{children}</>;
  }

  // Wait for auth
  if (!authChecked || !admin) {
    return <AuthLoader />;
  }

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col bg-forest-obsidian lg:flex">
        <SidebarLogo />
        <SidebarNav pathname={pathname} counts={counts} />
        <SidebarFooter admin={admin} onLogout={handleLogout} />
      </aside>

      {/* Main column */}
      <div className="flex min-h-screen w-full flex-col lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            {/* Mobile hamburger */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open navigation menu"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72 border-0 bg-forest-obsidian p-0">
                <SheetTitle className="sr-only">CMS navigation</SheetTitle>
                <div className="flex h-full flex-col">
                  <SidebarLogo />
                  <SidebarNav
                    pathname={pathname}
                    counts={counts}
                    onNavigate={() => setMobileOpen(false)}
                  />
                  <SidebarFooter admin={admin} onLogout={handleLogout} />
                </div>
              </SheetContent>
            </Sheet>

            <div className="min-w-0 flex-1">
              <h2 className="font-display truncate text-xl text-foreground sm:text-2xl">
                {pageTitle(pathname)}
              </h2>
              {lastLogin ? (
                <p className="hidden text-[11px] text-muted-foreground sm:block">
                  Live · synced {timeAgo(lastLogin)}
                </p>
              ) : null}
            </div>

            <div className="hidden items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1.5 sm:flex">
              <span className="size-1.5 animate-pulse rounded-full bg-gold" />
              <span className="label-xs text-[#8a7248] dark:text-gold-soft">
                {counts.applicationsNew + counts.messagesNew} new
              </span>
            </div>

            <div className="flex items-center gap-2.5 rounded-full border border-border bg-card py-1 pl-1 pr-3 shadow-apple">
              <div className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-forest-pine to-forest-emerald text-[11px] font-bold text-ivory">
                {initials(admin.name)}
              </div>
              <div className="hidden leading-tight sm:block">
                <p className="text-xs font-semibold text-foreground">{admin.name}</p>
                <p className="text-[10px] text-muted-foreground">{admin.email}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>

        <footer className="mt-auto border-t border-border/60 px-4 py-4 sm:px-6 lg:px-8">
          <p className="mx-auto max-w-7xl text-center text-[11px] text-muted-foreground">
            Pine Hills Institute of Nursing &amp; Allied Health Sciences · Content Command Center ·
            &copy; {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </div>
  );
}
