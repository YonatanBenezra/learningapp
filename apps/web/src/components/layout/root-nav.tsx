"use client";

import { usePathname } from "next/navigation";
import { routes } from "@/config/routes";
import { AppCatalogNav } from "@/components/layout/app-catalog-nav";
import {
  isAppCatalogPath,
  isContestWorkspacePath,
  isPracticePath,
} from "@/components/layout/nav-routes";
import { ArenaEventNav } from "@/features/contests/arena/play/ArenaEventNav";
import { OnboardingProblemNav } from "@/features/onboarding/onboarding-problem-nav";
/** Persistent site navbar — catalogue vs simulator practice. */
function isAuthPath(pathname: string) {
  return (
    pathname === routes.home ||
    pathname === routes.signIn ||
    pathname === "/root" ||
    pathname === routes.signUp ||
    pathname === routes.login ||
    pathname === routes.register ||
    pathname === routes.forgotPassword ||
    pathname === routes.resetPassword ||
    pathname === routes.magicLink
  );
}

export function RootNav() {
  const pathname = usePathname();

  if (isAuthPath(pathname)) {
    return null;
  }

  /** Public profiles (`/u/:slug`) use {@link DashboardHtbShell} chrome only — hide global marketing nav. */
  if (pathname === "/u" || pathname.startsWith("/u/")) {
    return null;
  }

  /* Signed-in app pages draw the app navbar in their own layout (DashboardHtbShell). */
  if (
    pathname === routes.dashboard ||
    pathname.startsWith(`${routes.dashboard}/`) ||
    pathname === routes.contestHub ||
    pathname === routes.practiceHub ||
    pathname.startsWith("/events/") ||
    pathname.startsWith("/runs/")
  ) {
    return null;
  }

  if (pathname === routes.onboarding) {
    return <OnboardingProblemNav />;
  }

  /* Simulator / contest lab: no global site nav — in-shell chrome only. */
  if (isPracticePath(pathname) || isContestWorkspacePath(pathname)) {
    return null;
  }

  if (/^\/contests\/[^/]+\/(arena|scoreboard)\/?$/.test(pathname)) {
    return <ArenaEventNav />;
  }

  if (isAppCatalogPath(pathname)) {
    return <AppCatalogNav />;
  }

  return <AppCatalogNav />;
}
