"use client";

import {
  BarChart3,
  Home,
  LayoutGrid,
  LogOut,
  PanelLeft,
  Settings,
  Trophy,
  User,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AiWarssLogo, AiWarssLogoMark } from "@/components/brand/ai-warss-logo";
import { brand } from "@/config/brand";
import { workspaceContests, workspacePractice, workspaceRanking } from "@/config/product-nav";
import { routes } from "@/config/routes";
import { LogoutButton } from "@/features/auth/logout-button";
import { authUserInitials } from "@/features/auth/use-auth-session";
import { cn } from "@/lib/utils";
import type { User as AppUser } from "@/types/user";

export const SIDEBAR_COLLAPSED_KEY = "ai-warss-sidebar-collapsed";

type DashboardSidebarProps = {
  open?: boolean;
  onNavigate?: () => void;
  className?: string;
  user?: AppUser | null;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
};

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  isActive: (pathname: string) => boolean;
};

type NavGroup = {
  id: string;
  label: string;
  items: NavItem[];
};

function buildNavGroups(): NavGroup[] {
  return [
    {
      id: "main",
      label: "Main",
      items: [
        {
          href: routes.dashboard,
          label: "Home",
          icon: Home,
          isActive: (pathname) => pathname === routes.dashboard,
        },
      ],
    },
    {
      id: "train",
      label: "Train",
      items: [
        {
          href: workspacePractice.href,
          label: workspacePractice.label,
          icon: LayoutGrid,
          isActive: (pathname) => pathname === routes.practiceHub,
        },
        {
          href: workspaceContests.href,
          label: workspaceContests.label,
          icon: Trophy,
          isActive: (pathname) =>
            pathname === routes.contestHub || pathname.startsWith("/events/"),
        },
        {
          href: routes.dashboardTools,
          label: "Tools",
          icon: Wrench,
          isActive: (pathname) => pathname === routes.dashboardTools,
        },
        {
          href: workspaceRanking.href,
          label: workspaceRanking.label,
          icon: BarChart3,
          isActive: (pathname) =>
            pathname === routes.dashboardRanking ||
            pathname.startsWith(`${routes.dashboardRanking}/`),
        },
      ],
    },
    {
      id: "account",
      label: "Account",
      items: [
        {
          href: routes.dashboardProfile,
          label: "Profile",
          icon: User,
          isActive: (pathname) =>
            pathname === routes.dashboardProfile ||
            pathname.startsWith(`${routes.dashboardProfile}/`),
        },
        {
          href: routes.dashboardSettings,
          label: "Settings",
          icon: Settings,
          isActive: (pathname) =>
            pathname === routes.dashboardSettings ||
            pathname.startsWith(`${routes.dashboardSettings}/`),
        },
      ],
    },
  ];
}

export function DashboardSidebar({
  open = false,
  onNavigate,
  className,
  user,
  collapsed = false,
  onCollapsedChange,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const groups = buildNavGroups();
  const display =
    user?.displayName?.trim() || user?.email?.split("@")[0] || brand.name;
  const initials = user ? authUserInitials(user) : "AW";

  return (
    <aside
      className={cn(
        "lp-dash-sidebar z-[190] flex h-dvh flex-col border-0 bg-[var(--dash-chrome,#0f172a)] py-3 transition-[width] duration-200 ease-out",
        collapsed ? "w-16 px-1.5" : "w-[13rem] px-2.5",
        /* Mobile: off-canvas drawer — always full labels */
        "max-lg:fixed max-lg:inset-y-0 max-lg:left-0 max-lg:w-[13rem] max-lg:px-2.5 max-lg:-translate-x-full max-lg:transition-transform",
        open && "max-lg:translate-x-0",
        "lg:translate-x-0",
        className,
      )}
      data-collapsed={collapsed ? "true" : "false"}
      aria-label="Dashboard"
    >
      <div
        className={cn(
          "mb-4 flex w-full items-center",
          collapsed ? "flex-col gap-2" : "gap-3",
        )}
      >
        <Link
          href={routes.home}
          className={cn(
            "lp-dash-htb-nav-brand flex min-w-0 items-center",
            collapsed ? "justify-center" : "flex-1 gap-2 px-1",
          )}
          aria-label={brand.name}
          onClick={onNavigate}
        >
          {collapsed ? (
            <AiWarssLogoMark className="[&_img]:!h-8 [&_img]:!w-8" />
          ) : (
            <AiWarssLogo size="sm" showWordmark className="max-w-full" />
          )}
        </Link>

        {onCollapsedChange ? (
          <button
            type="button"
            className={cn(
              "hidden size-8 shrink-0 items-center justify-center rounded-lg text-[var(--dash-chrome-muted,#cbd5e1)] transition-colors hover:bg-black/[0.06] hover:text-[var(--dash-chrome-text,#f1f5f9)] lg:inline-flex dark:hover:bg-white/[0.06]",
              collapsed ? "mx-auto" : "ml-auto mr-0",
            )}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            onClick={() => onCollapsedChange(!collapsed)}
          >
            <PanelLeft className="size-[1.15rem]" strokeWidth={2} aria-hidden />
          </button>
        ) : null}
      </div>

      <nav
        className={cn("flex flex-1 flex-col gap-3 overflow-y-auto", collapsed && "items-center")}
        aria-label="Workspace"
      >
        {groups.map((group, groupIndex) => (
          <div
            key={group.id}
            className={cn("flex w-full flex-col gap-3", collapsed && "items-center")}
          >
            {groupIndex > 0 ? (
              <div
                className={cn(
                  "border-t border-black/10 pt-2 dark:border-white/10",
                  collapsed ? "mx-auto w-8" : "mx-2.5",
                )}
                role="separator"
                aria-hidden
              />
            ) : null}

            {!collapsed ? (
              <p className="px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--dash-chrome-muted,#94a3b8)]">
                {group.label}
              </p>
            ) : null}

            <div className={cn("flex flex-col gap-3", collapsed && "items-center")}>
              {group.items.map((item) => {
                const active = item.isActive(pathname);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      "group flex items-center rounded-md text-[15px] font-semibold transition-colors",
                      collapsed ? "size-10 justify-center px-0" : "gap-2.5 px-2.5 py-1.5",
                      active
                        ? "bg-black/[0.08] text-[var(--dash-chrome-text,#f1f5f9)] dark:bg-white/[0.12]"
                        : "text-[var(--dash-chrome-text,#f1f5f9)] hover:bg-black/[0.05] dark:hover:bg-white/[0.06]",
                    )}
                    aria-current={active ? "page" : undefined}
                    aria-label={collapsed ? item.label : undefined}
                  >
                    <Icon
                      className={cn(
                        "size-[1.35rem] shrink-0 transition-colors",
                        active
                          ? "text-[var(--dash-chrome-text,#f1f5f9)]"
                          : "text-[var(--dash-chrome-muted,#cbd5e1)] group-hover:text-[var(--dash-chrome-text,#f1f5f9)]",
                      )}
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    {!collapsed ? <span className="truncate">{item.label}</span> : null}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div
        className={cn(
          "mt-auto border-t border-black/10 pt-3 dark:border-white/10",
          collapsed ? "flex flex-col items-center gap-2" : "px-1",
        )}
      >
        <div
          className={cn(
            "flex w-full items-center",
            collapsed ? "flex-col gap-2" : "gap-1",
          )}
        >
          <Link
            href={routes.dashboardProfile}
            onClick={onNavigate}
            title={collapsed ? display : undefined}
            className={cn(
              "flex min-w-0 items-center rounded-xl transition-colors hover:bg-black/[0.05] dark:hover:bg-white/[0.05]",
              collapsed ? "size-10 justify-center" : "flex-1 gap-3 px-2 py-2",
            )}
            aria-label={collapsed ? display : undefined}
          >
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#FF4D4D] text-[11px] font-semibold text-white"
              aria-hidden
            >
              {initials}
            </span>
            {!collapsed ? (
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-semibold text-[var(--dash-chrome-text,#f1f5f9)]">
                  {display}
                </span>
                <span className="block truncate text-[11px] text-[var(--dash-chrome-muted,#94a3b8)]">
                  Workspace
                </span>
              </span>
            ) : null}
          </Link>

          <LogoutButton
            onDone={onNavigate}
            title="Log out"
            aria-label="Log out"
            className={cn(
              "lp-dash-sidebar-logout inline-flex shrink-0 items-center justify-center rounded-lg text-[var(--dash-chrome-muted,#94a3b8)] transition-colors hover:bg-[#FF4D4D]/12 hover:text-[#FF4D4D] disabled:opacity-60",
              collapsed ? "size-10" : "size-9",
            )}
          >
            <LogOut className="size-[1.05rem]" strokeWidth={2.25} aria-hidden />
          </LogoutButton>
        </div>
      </div>
    </aside>
  );
}
