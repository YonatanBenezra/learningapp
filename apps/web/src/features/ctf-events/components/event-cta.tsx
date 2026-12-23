"use client";

import { useRouter } from "next/navigation";
import { useCallback, type MouseEvent } from "react";
import { loginPath, routes } from "@/config/routes";
import { useAuthSession } from "@/features/auth/use-auth-session";
import type { CtfEvent } from "@/features/ctf-events/types";
import { cn } from "@/lib/utils";

export function ctfCtaLabel(event: CtfEvent): string {
  if (event.joined) {
    return event.status === "live" ? "Enter" : "View";
  }
  if (event.status === "live") {
    return "Open";
  }
  if (event.status === "upcoming") {
    return "Details";
  }
  return "View";
}

export function ctfPlayersLabel(event: CtfEvent): string {
  if (event.players <= 0) {
    return "No operators on the board yet";
  }
  if (event.capacity != null && event.capacity > 0) {
    return `${event.players}/${event.capacity} players`;
  }
  return `${event.players.toLocaleString()} players`;
}

export function EventCta({
  event,
  className,
}: {
  event: CtfEvent;
  className?: string;
}) {
  const router = useRouter();
  const { signedIn, resolved: authResolved } = useAuthSession();
  const lobbyHref = routes.ctfEvent(event.id);
  const signInHref = loginPath(lobbyHref);

  const onOpen = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      e.stopPropagation();
      if (!signedIn && authResolved) {
        router.push(signInHref);
        return;
      }
      router.push(lobbyHref);
    },
    [authResolved, lobbyHref, router, signInHref, signedIn],
  );

  return (
    <button
      type="button"
      onClick={onOpen}
      className={cn(
        "lp-ctf-cta inline-flex h-9 shrink-0 items-center justify-center rounded-sm bg-platform-accent px-4 text-sm font-semibold text-platform-accent-on shadow-sm transition-[filter] hover:brightness-110",
        className,
      )}
    >
      {ctfCtaLabel(event)}
    </button>
  );
}