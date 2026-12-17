"use client";

import type { EventCategoryChip } from "@/features/contests/event-details/types";

type CategoryChipsProps = {
  categories: EventCategoryChip[];
  onSelect?: (id: EventCategoryChip["id"]) => void;
};

export function CategoryChips({ categories, onSelect }: CategoryChipsProps) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelect?.(cat.id)}
          className="lp-event-surface inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-left transition-colors duration-150 hover:border-[var(--evt-border-soft)]"
        >
          <span
            className="size-2 shrink-0 rounded-sm"
            style={{ backgroundColor: cat.color }}
            aria-hidden
          />
          <span className="lp-event-ink text-[13px] font-medium">{cat.name}</span>
          <span className="lp-event-muted font-[family-name:var(--font-jetbrains-mono)] text-[11px]">
            {cat.count}
          </span>
        </button>
      ))}
    </div>
  );
}
