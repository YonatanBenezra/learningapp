"use client";

import { Menu, Search, X } from "lucide-react";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { routes } from "@/config/routes";
import { DashboardNavApps } from "@/features/dashboard/components/dashboard-nav-apps";
import { DashboardNavHelp } from "@/features/dashboard/components/dashboard-nav-help";
import { DashboardNavNotifications } from "@/features/dashboard/components/dashboard-nav-notifications";
import { DashboardNavUserMenu } from "@/features/dashboard/components/dashboard-nav-user-menu";
import { ThemeToggle } from "@/features/theme/theme-toggle";
import { cn } from "@/lib/utils";
import type { User as AppUser } from "@/types/user";

type DashboardHtbNavProps = {
  user: AppUser;
  mobileOpen?: boolean;
  onMobileToggle?: () => void;
};

/** Dark topbar — separate from the light main content panel. */
export function DashboardHtbNav({
  user,
  mobileOpen = false,
  onMobileToggle,
}: DashboardHtbNavProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    if (!q) {
      router.push(routes.practiceHub);
      return;
    }
    router.push(`${routes.practiceHub}?q=${encodeURIComponent(q)}`);
  }

  return (
    <header className="lp-dash-htb-nav lp-dash-topbar z-[40] flex h-14 shrink-0 items-center justify-between gap-3 border-0 bg-[var(--dash-chrome,#0f172a)] px-3 sm:px-4 text-[var(--dash-chrome-text,#f1f5f9)]">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        {onMobileToggle ? (
          <button
            type="button"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl text-[var(--dash-chrome-muted,#cbd5e1)] transition-colors hover:bg-black/[0.06] hover:text-[var(--dash-chrome-text,#f1f5f9)] lg:hidden dark:hover:bg-white/[0.06]"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={onMobileToggle}
          >
            {mobileOpen ? (
              <X className="size-5" strokeWidth={2.15} aria-hidden />
            ) : (
              <Menu className="size-5" strokeWidth={2.15} aria-hidden />
            )}
          </button>
        ) : null}

        <form
          onSubmit={onSearch}
          className="relative min-w-0 flex-1 max-w-md"
          role="search"
        >
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[var(--dash-chrome-muted,#94a3b8)]"
            strokeWidth={2.25}
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search labs, contests, tools…"
            aria-label="Search"
            className="h-9 w-full rounded-lg border-0 bg-black/[0.04] pl-9 pr-3 text-sm font-medium text-[var(--dash-chrome-text,#f1f5f9)] outline-none placeholder:text-[var(--dash-chrome-muted,#94a3b8)] transition-colors focus:bg-black/[0.06] dark:bg-white/[0.06] dark:focus:bg-white/[0.08]"
          />
        </form>
      </div>

      <div className={cn("lp-dash-htb-nav-actions flex shrink-0 items-center gap-1.5 sm:gap-2")}>
        <ThemeToggle variant="topbar" />
        <DashboardNavNotifications />
        <DashboardNavHelp className="max-md:hidden" />
        <DashboardNavApps className="max-lg:hidden" />
        <DashboardNavUserMenu user={user} />
      </div>
    </header>
  );
}
