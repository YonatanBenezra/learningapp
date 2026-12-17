import type { EventSpec } from "@/features/contests/event-details/types";

export function SpecItem({ row }: { row: EventSpec }) {
  return (
    <div className="lp-event-surface px-4 py-3.5">
      <p className="lp-event-muted text-[11px] font-semibold uppercase">{row.label}</p>
      <p className="lp-event-ink mt-1 text-sm font-semibold">{row.value}</p>
    </div>
  );
}
