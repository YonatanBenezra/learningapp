"use client";

import Link from "next/link";
import { routes } from "@/config/routes";
import { CtfBadge } from "@/features/ctf-events/components/badge";
import { ctfPlayersLabel, EventCta } from "@/features/ctf-events/components/event-cta";
import { formatEventDateRange } from "@/features/ctf-events/format-event-date";
import type { CtfEvent } from "@/features/ctf-events/types";

const STATUS_LABEL: Record<CtfEvent["status"], string> = {
  live: "Live",
  upcoming: "Upcoming",
  archived: "Past",
};

export function EventTable({ events }: { events: CtfEvent[] }) {
  if (events.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-platform-muted">
        No events here. Try another tab or clear your search.
      </p>
    );
  }

  return (
    <section className="lp-ctf-events-table-wrap mt-6" aria-label="CTF events">
      <table className="lp-ctf-events-table w-full border-collapse text-left text-sm">
        <thead>
          <tr>
            <th scope="col">Event</th>
            <th scope="col" className="hidden md:table-cell">
              Schedule
            </th>
            <th scope="col" className="hidden lg:table-cell">
              Operators
            </th>
            <th scope="col">Status</th>
            <th scope="col" className="lp-ctf-events-table-action">
              <span className="sr-only">Action</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {events.map((event) => (
            <tr key={event.id}>
              <td data-label="Event">
                <Link
                  href={routes.ctfEvent(event.id)}
                  className="lp-ctf-events-table-title font-semibold text-platform-text hover:text-platform-accent"
                >
                  {event.title}
                </Link>
                {event.badges.length > 0 ? (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {event.badges.map((b) => (
                      <CtfBadge key={b} kind={b} />
                    ))}
                  </div>
                ) : null}
                <p className="lp-ctf-card-meta mt-1.5 md:hidden">
                  {formatEventDateRange(event.start, event.end)}
                </p>
              </td>
              <td data-label="Schedule" className="hidden md:table-cell">
                <span className="lp-ctf-card-meta whitespace-nowrap">
                  {formatEventDateRange(event.start, event.end)}
                </span>
              </td>
              <td data-label="Operators" className="hidden lg:table-cell">
                <span className="lp-ctf-card-meta">{ctfPlayersLabel(event)}</span>
              </td>
              <td data-label="Status">
                <span className="lp-ctf-card-meta font-medium capitalize text-platform-text">
                  {STATUS_LABEL[event.status]}
                  {event.joined ? " · Joined" : ""}
                </span>
              </td>
              <td className="lp-ctf-events-table-action" data-label="Action">
                <EventCta event={event} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}