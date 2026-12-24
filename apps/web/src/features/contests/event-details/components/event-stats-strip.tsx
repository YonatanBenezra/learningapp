import { Award, Droplet, Flag, Timer, Users } from "lucide-react";
import type { EventStatCell } from "@/features/contests/event-details/types";

const ICONS = {
  flag: Flag,
  timer: Timer,
  award: Award,
  users: Users,
  droplet: Droplet,
} as const;

export function EventStatsStrip({ cells }: { cells: EventStatCell[] }) {
  return (
      <section
        className="lp-event-surface lp-event-surface--elevated lp-event-divide mt-8 grid grid-cols-2 divide-y overflow-hidden rounded-2xl border sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0"
        aria-label="Event statistics"
      >
        {cells.map((cell, i) => {
          const Icon = ICONS[cell.icon];
          const spanLast = i === cells.length - 1;
          return (
            <div
              key={cell.id}
              className={`flex gap-4 p-5 md:p-[1.35rem_1.5rem] ${spanLast ? "col-span-2 sm:col-span-1 lg:col-span-1" : ""}`}
            >
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-md"
                style={{ backgroundColor: cell.iconBg, color: cell.iconColor }}
              >
                <Icon className="size-5" strokeWidth={1.75} aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="lp-event-muted text-[11px] font-semibold uppercase tracking-wide">
                  {cell.label}
                </p>
                <p className="lp-event-ink mt-1 font-[family-name:var(--font-jetbrains-mono)] text-lg font-semibold">
                  {cell.value}
                  {cell.suffix ? (
                    <span className="lp-event-muted ml-1 text-xs font-normal">
                      · {cell.suffix}
                    </span>
                  ) : null}
                </p>
              </div>
            </div>
          );
        })}
      </section>
  );
}
