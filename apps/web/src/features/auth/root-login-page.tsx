"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { GlobalLoader } from "@/components/ui/global-loader";
import { routes } from "@/config/routes";
import { useAuthSession } from "@/features/auth/use-auth-session";

/** Session gate for `/` — signed-in users go to dashboard; children = login UI. */
export function RootLoginGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { signedIn, resolved } = useAuthSession();

  useEffect(() => {
    if (resolved && signedIn) {
      router.replace(routes.dashboard);
    }
  }, [resolved, signedIn, router]);

  if (!resolved) {
    return (
      <GlobalLoader fullPage variant="auth" label="Checking your session…" hint={null} />
    );
  }

  if (signedIn) {
    return (
      <GlobalLoader
        fullPage
        variant="platform"
        label="Opening your workspace…"
        hint="Taking you to the dashboard…"
      />
    );
  }

  return children;
}