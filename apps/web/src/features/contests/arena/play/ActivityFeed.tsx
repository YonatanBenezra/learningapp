"use client";

import { Flag } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { ActivityRow } from "@/features/contests/arena/lib/play-types";
import { cn } from "@/lib/utils";

export function ActivityFeed({
  items,
  embedded,
}: {
  items: ActivityRow[];
  embedded?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <section
      className={cn(
        "ap-activity-feed overflow-hidden bg-[var(--ap-surface)]",
        !embedded && "rounded-sm border border-[var(--ap-border-strong)]",
      )}
    >
      {embedded ? null : (
        <div className="flex h-12 items-center justify-between gap-2 px-5">
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ap-text-muted)]">
            Activity
          </h2>
          <span className="text-[10px] font-medium uppercase tracking-wide text-[var(--ap-text-muted)]">
            Live
          </span>
        </div>
      )}
      <ul
        className={cn(
          "play-activity-scroll overflow-y-auto",
          embedded ? "max-h-none flex-1" : "max-h-[420px]",
        )}
      >
        {items.length === 0 ? (
          <li className="border-t border-[var(--ap-border-strong)] px-5 py-8 text-center text-sm text-[var(--ap-text-muted)]">
            No recent captures on the board yet.
          </li>
        ) : null}
        {items.map((item) => (
          <motion.li
            key={item.id}
            layout={!reduce}
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "flex h-14 items-center gap-3 border-t border-[var(--ap-border-strong)] px-5",
              item.isYou && "bg-[color-mix(in_srgb,var(--ap-accent)_6%,transparent)]",
            )}
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--ap-surface-elevated)] text-[var(--ap-text-muted)]">
              <Flag className="size-3" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-snug text-[var(--ap-text-secondary)]">
                <span
                  className={cn(
                    "font-medium text-[var(--ap-text)]",
                    item.isYou && "text-[var(--ap-accent)]",
                  )}
                >
                  {item.user}
                </span>{" "}
                <span className="text-[var(--ap-text-muted)]">
                  {item.kind === "firstBlood" ? "first blood" : "captured"}
                </span>
              </p>
              <p className="truncate text-xs text-[var(--ap-text-muted)]">{item.challenge}</p>
            </div>
            <div className="shrink-0 text-right">
              {item.points != null ? (
                <p className="font-mono text-xs tabular-nums text-[var(--ap-text-secondary)]">
                  +{item.points}
                </p>
              ) : null}
              <p className="text-[11px] text-[var(--ap-text-muted)]">{item.ago}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}