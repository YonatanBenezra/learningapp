"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ScoreboardEntry } from "../types";
import { PodiumCard } from "./podium-card";
import { cn } from "@/lib/utils";

type PodiumProps = {
  entries: [ScoreboardEntry | undefined, ScoreboardEntry | undefined, ScoreboardEntry | undefined];
  variant?: "stage" | "rail";
};

export function Podium({ entries, variant = "stage" }: PodiumProps) {
  const reduce = useReducedMotion();
  const [first, second, third] = entries;
  const compact = variant === "rail";

  const items: { entry: ScoreboardEntry; place: 1 | 2 | 3; order: string; delay: number }[] = [];
  if (second) {
    items.push({ entry: second, place: 2, order: "md:order-1", delay: 0.04 });
  }
  if (first) {
    items.push({ entry: first, place: 1, order: "md:order-2", delay: 0.12 });
  }
  if (third) {
    items.push({ entry: third, place: 3, order: "md:order-3", delay: 0.08 });
  }

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      className={cn(compact ? "lp-sb-podium-rail" : "lp-sb-podium-stage")}
      aria-label="Top three operators"
    >
      {!compact ? (
        <div className="lp-sb-container mb-6">
          <h2 className="lp-sb-section-label">Podium</h2>
        </div>
      ) : (
        <h2 className="lp-sb-panel__title">Top 3</h2>
      )}

      <div
        className={cn(
          compact
            ? "flex flex-col gap-3"
            : "lp-sb-container flex flex-col items-stretch gap-4 md:flex-row md:items-end md:justify-center md:gap-5",
        )}
      >
        {items.map(({ entry, place, order, delay }) => (
          <motion.div
            key={entry.id}
            className={cn("w-full", !compact && "md:w-[min(100%,17.5rem)]", order)}
            initial={reduce ? false : { opacity: 0, y: compact ? 12 : place === 1 ? -16 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              reduce
                ? undefined
                : {
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                    delay,
                  }
            }
          >
            <PodiumCard entry={entry} place={place} variant={compact ? "compact" : "stage"} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}