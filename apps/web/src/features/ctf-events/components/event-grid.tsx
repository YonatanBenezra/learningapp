import { Flag, Search } from "lucide-react";
import { EventCard } from "@/features/ctf-events/components/event-card";
import type { CtfEvent } from "@/features/ctf-events/types";

type EventGridProps = {
  events: CtfEvent[];
};

export function EventGrid({ events }: EventGridProps) {
  if (events.length === 0) {
    return (
      <section
        className="lp-ctf-empty mt-6 flex min-h-[min(52vh,28rem)] w-full items-center justify-center px-4"
        aria-label="No contests"
      >
        <div className="lp-ctf-empty-card flex w-full max-w-2xl flex-col items-center rounded-sm border px-8 py-12 text-center sm:max-w-3xl">
          <span className="lp-ctf-empty-icon mb-4 inline-flex size-14 items-center justify-center rounded-sm">
            <Flag className="size-6" strokeWidth={2.1} aria-hidden />
          </span>
          <h3 className="lp-ctf-empty-title text-lg font-semibold tracking-tight">No events here</h3>
          <p className="lp-ctf-empty-copy mt-2 max-w-sm text-sm leading-relaxed">
            Nothing matches this tab right now. Try Upcoming, Joined, or Past — or clear your search.
          </p>
          <p className="lp-ctf-empty-hint mt-5 inline-flex items-center gap-1.5 text-xs font-medium">
            <Search className="size-3.5" strokeWidth={2.25} aria-hidden />
            Switch filters to explore more contests
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      aria-label="CTF events"
    >
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </section>
  );
}
