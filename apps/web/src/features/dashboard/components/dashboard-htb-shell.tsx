"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import "@/features/dashboard/dashboard-figma.css";
import { useAuthSession } from "@/features/auth/use-auth-session";
import { DashboardHtbNav } from "@/features/dashboard/components/dashboard-htb-nav";
import {
  DashboardSidebar,
  SIDEBAR_COLLAPSED_KEY,
} from "@/features/dashboard/components/dashboard-sidebar";

type DashboardHtbShellProps = {
  children: ReactNode;
  className?: string;
};

function readCollapsed(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  try {
    return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Dark sidebar + separate dark topbar + light content panel.
 * Root is viewport-locked; only the content panel body scrolls.
 */
export function DashboardHtbShell({ children, className }: DashboardHtbShellProps) {
  const { user } = useAuthSession();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);

  const updateScrollHints = useCallback(() => {
    const el = scrollRef.current;
    if (!el) {
      setCanScrollUp(false);
      setCanScrollDown(false);
      return;
    }
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 2) {
      setCanScrollUp(false);
      setCanScrollDown(false);
      return;
    }
    setCanScrollUp(el.scrollTop > 4);
    setCanScrollDown(el.scrollTop < max - 4);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) {
      return;
    }
    updateScrollHints();
    el.addEventListener("scroll", updateScrollHints, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateScrollHints) : null;
    ro?.observe(el);
    if (el.firstElementChild) {
      ro?.observe(el.firstElementChild);
    }
    window.addEventListener("resize", updateScrollHints);
    return () => {
      el.removeEventListener("scroll", updateScrollHints);
      ro?.disconnect();
      window.removeEventListener("resize", updateScrollHints);
    };
  }, [updateScrollHints, pathname, children]);

  useEffect(() => {
    setCollapsed(readCollapsed());
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => {
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
    };
  }, []);

  function onCollapsedChange(next: boolean) {
    setCollapsed(next);
    try {
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, next ? "1" : "0");
    } catch {
      /* ignore */
    }
  }

  return (
    <div
      className={cn(
        "lp-dash-htb-workspace lp-dash-figma lp-dash-figma--htb lp-dash-shell h-dvh overflow-hidden bg-[var(--dash-chrome,#0f172a)]",
        "lg:grid lg:transition-[grid-template-columns] lg:duration-200 lg:ease-out",
        collapsed
          ? "lg:grid-cols-[4rem_minmax(0,1fr)]"
          : "lg:grid-cols-[13rem_minmax(0,1fr)]",
        className,
      )}
      data-sidebar-collapsed={collapsed ? "true" : "false"}
    >
      <DashboardSidebar
        open={mobileOpen}
        onNavigate={() => setMobileOpen(false)}
        user={user}
        collapsed={collapsed}
        onCollapsedChange={onCollapsedChange}
      />

      {mobileOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-[180] bg-black/55 backdrop-blur-[2px] lg:hidden"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <div className="lp-dash-shell-main relative z-[1] flex h-dvh min-h-0 min-w-0 flex-col">
        {user ? (
          <DashboardHtbNav
            user={user}
            mobileOpen={mobileOpen}
            onMobileToggle={() => setMobileOpen((v) => !v)}
          />
        ) : (
          <div className="h-14 shrink-0 bg-[var(--dash-chrome,#0f172a)]" aria-hidden />
        )}

        <div className="flex min-h-0 flex-1 flex-col p-[10px] pt-0">
          <div className="lp-dash-content-panel relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[15px] border border-black/[0.08] bg-[var(--dash-content-bg,#1e293b)] text-[var(--dash-content-ink,#f1f5f9)] dark:border-white/[0.08]">
            <div
              ref={scrollRef}
              className="lp-dash-content-scroll min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain"
            >
              <div className="lp-dash-content-inner w-full p-[10px]">{children}</div>
            </div>

            <div
              className={cn(
                "lp-dash-scroll-fade lp-dash-scroll-fade--top pointer-events-none absolute inset-x-0 top-0 z-[2] h-10 transition-opacity duration-200",
                canScrollUp ? "opacity-100" : "opacity-0",
              )}
              aria-hidden
            />
            <div
              className={cn(
                "lp-dash-scroll-fade lp-dash-scroll-fade--bottom pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-14 transition-opacity duration-200",
                canScrollDown ? "opacity-100" : "opacity-0",
              )}
              aria-hidden
            />
            <div
              className={cn(
                "pointer-events-none absolute inset-x-0 bottom-2 z-[3] flex justify-center transition-opacity duration-200",
                canScrollDown ? "opacity-100" : "opacity-0",
              )}
              aria-hidden
            >
              <span className="lp-dash-scroll-hint inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium">
                Scroll
                <ChevronDown className="size-3.5 animate-bounce" strokeWidth={2.25} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
