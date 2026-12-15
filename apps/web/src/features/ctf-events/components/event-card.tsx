"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, type MouseEvent } from "react";
import { routes, loginPath } from "@/config/routes";
import { useAuthSession } from "@/features/auth/use-auth-session";
import { CtfBadge } from "@/features/ctf-events/components/badge";
import { BannerPlaceholder } from "@/features/ctf-events/components/banner-placeholder";
import { formatEventDateRange } from "@/features/ctf-events/format-event-date";
import type { CtfEvent } from "@/features/ctf-events/types";

function playersLabel(event: CtfEvent) {
  if (event.players <= 0) {
    return "No operators on the board yet";
  }
  if (event.capacity != null && event.capacity > 0) {
    return `${event.players}/${event.capacity} players`;
  }
  return `${event.players.toLocaleString()} players`;
}

function ctaLabel(event: CtfEvent) {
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

export function EventCard({ event }: { event: CtfEvent }) {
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
    <article className="lp-ctf-card group relative flex h-full min-h-[320px] flex-col rounded-sm bg-platform-card p-2.5 transition-[transform,background-color,border-color] duration-150 hover:-translate-y-0.5 hover:bg-platform-card-hover">
      <Link href={lobbyHref} className="absolute inset-0 z-0 rounded-sm" aria-label={event.title} />

      <div className="relative z-[1] shrink-0 pointer-events-none">
        <BannerPlaceholder
          title={event.title}
          variant={event.bannerVariant}
          className="rounded-sm"
        />
        {event.badges.length > 0 ? (
          <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
            {event.badges.map((b) => (
              <CtfBadge key={b} kind={b} />
            ))}
          </div>
        ) : null}
      </div>

      <div className="relative z-[1] flex min-h-0 flex-1 flex-col gap-3 px-1.5 pb-1 pt-3">
        <div className="min-w-0 pointer-events-none">
          <h2 className="lp-ctf-card-title line-clamp-2 text-base font-semibold leading-snug text-platform-text">
            {event.title}
          </h2>
          <p className="lp-ctf-card-meta mt-1.5 text-sm text-platform-muted">
            {formatEventDateRange(event.start, event.end)}
          </p>
        </div>

        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <div className="min-w-0 pointer-events-none">
            <p className="lp-ctf-card-meta text-sm font-medium text-platform-text">
              {playersLabel(event)}
            </p>
            {event.joined ? (
              <p className="lp-ctf-card-meta mt-0.5 text-sm text-platform-muted">Joined this event</p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onOpen}
            className="lp-ctf-cta pointer-events-auto relative z-[2] inline-flex h-9 shrink-0 items-center justify-center rounded-sm bg-platform-accent px-4 text-sm font-semibold text-platform-accent-on shadow-sm transition-[filter] hover:brightness-110"
          >
            {ctaLabel(event)}
          </button>
        </div>
      </div>
    </article>
  );
}
