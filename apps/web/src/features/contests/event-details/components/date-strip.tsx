"use client";

import { Calendar } from "lucide-react";
import { formatEventDateTime } from "@/features/contests/event-details/format-event-datetime";
import { EventCountdown } from "@/features/contests/event-details/components/event-countdown";

type DateStripProps = {
  startAt: string;
  endAt: string;
  closesAt: string;
  window: "upcoming" | "open" | "closed";
};

function Cell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col px-4 py-3 sm:px-5">
      <span className="lp-event-muted text-[11px] font-semibold uppercase tracking-wide">
        {label}
      </span>
      <div className="mt-1.5 whitespace-nowrap">{children}</div>
    </div>
  );
}

export function DateStrip({ startAt, endAt, closesAt, window }: DateStripProps) {
  return (
    <div className="lp-event-surface lp-event-surface--elevated inline-flex w-full max-w-3xl flex-col overflow-hidden rounded-xl border bg-[color-mix(in_srgb,var(--evt-bg-raised)_92%,transparent)] sm:flex-row sm:divide-x sm:divide-[var(--evt-border)]">
      <Cell label="Starts">
        <p
          className="lp-event-ink flex items-center gap-2 text-sm font-semibold"
          title="Based on your timezone"
        >
          <Calendar className="lp-event-muted size-4 shrink-0" aria-hidden />
          {formatEventDateTime(startAt)}
        </p>
      </Cell>
      <Cell label="Ends">
        <p
          className="lp-event-ink flex items-center gap-2 text-sm font-semibold"
          title="Based on your timezone"
        >
          <Calendar className="lp-event-muted size-4 shrink-0" aria-hidden />
          {formatEventDateTime(endAt)}
        </p>
      </Cell>
      <Cell label="Closes in">
        <EventCountdown endsAt={closesAt} ended={window === "closed"} />
      </Cell>
    </div>
  );
}
