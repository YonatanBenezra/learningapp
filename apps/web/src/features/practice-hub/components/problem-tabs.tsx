"use client";

import type { PracticeTab } from "@/features/practice-hub/types";
import { cn } from "@/lib/utils";

const TABS: { id: PracticeTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "rag", label: "RAG" },
  { id: "guardrails", label: "Guardrails" },
  { id: "agent", label: "Agents" },
  { id: "todo", label: "To do" },
  { id: "solved", label: "Solved" },
];

type ProblemTabsProps = {
  tab: PracticeTab;
  counts?: Record<PracticeTab, number>;
  onTab: (tab: PracticeTab) => void;
};

export function ProblemTabs({ tab, counts, onTab }: ProblemTabsProps) {
  return (
    <div
      className="lp-practice-hub-filters w-max max-w-full overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      role="tablist"
      aria-label="Filter labs"
    >
      <div className="lp-practice-hub-filter-track inline-flex w-max items-center gap-1.5 rounded-sm p-1.5 sm:gap-2">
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
                "lp-practice-hub-tab inline-flex shrink-0 items-center gap-2 rounded-sm px-3.5 py-2 text-sm font-semibold tracking-[0.01em] transition-colors",
                active
                  ? "lp-practice-hub-tab--active"
                  : "lp-practice-hub-tab--idle",
              )}
              onClick={() => onTab(item.id)}
            >
              <span>{item.label}</span>
              {typeof count === "number" ? (
                <span
                  className={cn(
                    "lp-practice-hub-tab-count inline-flex min-w-[1.5rem] items-center justify-center rounded-sm px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
                    active && "lp-practice-hub-tab-count--active",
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
