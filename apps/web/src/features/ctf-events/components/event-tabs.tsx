"use client";

import type { CtfEventTab } from "@/features/ctf-events/types";
import { cn } from "@/lib/utils";

const TABS: { id: CtfEventTab; label: string }[] = [
  { id: "live", label: "Live" },
  { id: "upcoming", label: "Upcoming" },
  { id: "joined", label: "Joined" },
  { id: "past", label: "Past" },
];

type EventTabsProps = {
  tab: CtfEventTab;
  counts?: Record<CtfEventTab, number>;
  onTab: (tab: CtfEventTab) => void;
};

export function EventTabs({ tab, counts, onTab }: EventTabsProps) {
  return (
    <div
      className="lp-ctf-filters w-max max-w-full overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      role="tablist"
      aria-label="Filter contests"
    >
      <div className="lp-ctf-filter-track inline-flex w-max items-center gap-1.5 rounded-sm p-1.5 sm:gap-2">
        {TABS.map((item) => {
          const active = tab === item.id;
          const count = counts?.[item.id];
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={cn(
                "lp-ctf-tab inline-flex shrink-0 items-center gap-2 rounded-sm px-3.5 py-2 text-sm font-semibold tracking-[0.01em] transition-colors",
                active ? "lp-ctf-tab--active" : "lp-ctf-tab--idle",
              )}
              onClick={() => onTab(item.id)}
            >
              <span>{item.label}</span>
              {typeof count === "number" ? (
                <span
                  className={cn(
                    "lp-ctf-tab-count inline-flex min-w-[1.5rem] items-center justify-center rounded-sm px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
                    active && "lp-ctf-tab-count--active",
                  )}
                >
                  {count}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
