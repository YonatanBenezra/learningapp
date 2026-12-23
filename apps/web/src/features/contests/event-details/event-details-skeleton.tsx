"use client";

import { cn } from "@/lib/utils";
import "./event-details-theme.css";

function Skel({ className }: { className?: string }) {
  return (
    <div className={cn("lp-event-skel block animate-pulse rounded-md", className)} aria-hidden />
  );
}

export function EventDetailsSkeleton() {
  return (
    <div
      className="lp-event-details min-h-dvh"
      aria-busy="true"
      aria-live="polite"
      aria-label="Loading event details"
    >
      <section className="lp-event-border-b relative overflow-hidden border-b">
        <div className="lp-event-page-container relative pb-14 pt-8 md:pt-10">
          <Skel className="h-9 w-40 rounded-full" />
          <div className="mt-8 grid items-center gap-10 xl:grid-cols-[minmax(0,1fr)_min(38rem,40%)] xl:gap-14">
            <div className="order-2 space-y-5 xl:order-1">
              <div className="flex flex-wrap gap-2">
                <Skel className="h-7 w-[76px] rounded-md" />
                <Skel className="h-7 w-14 rounded-md" />
                <Skel className="h-7 w-24 rounded-md" />
              </div>
              <Skel className="h-11 w-full max-w-2xl md:h-12" />
              <div className="space-y-2.5">
                <Skel className="h-4 w-full max-w-2xl" />
                <Skel className="h-4 w-[92%] max-w-xl" />
              </div>
              <div className="lp-event-surface lp-event-surface--elevated flex w-full max-w-3xl flex-col overflow-hidden rounded-xl border sm:flex-row sm:divide-x sm:divide-[var(--evt-border)]">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="space-y-2 px-4 py-3.5 sm:px-5">
                    <Skel className="h-3 w-14" />
                    <Skel className="h-5 w-32" />
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Skel className="h-[46px] w-40 rounded-md" />
                <Skel className="h-[46px] w-44 rounded-md" />
                <Skel className="size-[46px] rounded-md" />
              </div>
            </div>
            <div className="order-1 xl:order-2">
              <Skel className="h-[280px] w-full rounded-[24px] sm:h-[320px] xl:h-[340px]" />
            </div>
          </div>
        </div>
      </section>

      <div className="lp-event-page-container">
        <section
          className="lp-event-surface lp-event-surface--elevated lp-event-divide mt-8 grid grid-cols-2 divide-y overflow-hidden rounded-2xl border sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0"
          aria-hidden
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "flex gap-4 p-5 md:p-[1.35rem_1.5rem]",
                i === 4 ? "col-span-2 sm:col-span-1 lg:col-span-1" : "",
              )}
            >
              <Skel className="size-10 shrink-0 rounded-md" />
              <div className="min-w-0 flex-1 space-y-2">
                <Skel className="h-3 w-16" />
                <Skel className="h-5 w-24" />
              </div>
            </div>
          ))}
        </section>

        <div
          className="lp-event-divide -mx-[var(--evt-page-gutter)] mt-10 flex gap-8 overflow-hidden border-b px-[var(--evt-page-gutter)] pb-3"
          aria-hidden
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Skel key={i} className={cn("h-4 shrink-0", i === 0 ? "w-20" : "w-24")} />
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 pb-24 xl:grid-cols-[minmax(0,1fr)_min(22rem,380px)] xl:gap-14">
          <div className="space-y-8">
            <div className="space-y-4">
              <Skel className="h-5 w-36" />
              {Array.from({ length: 3 }).map((_, i) => (
                <Skel key={i} className="h-4 w-full" />
              ))}
              <Skel className="h-4 w-[78%]" />
            </div>
            <div className="space-y-3">
              <Skel className="h-5 w-28" />
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skel key={i} className="h-9 w-28 rounded-lg" />
                ))}
              </div>
            </div>
            <div className="lp-event-sunken overflow-hidden rounded-xl border">
              <Skel className="h-10 w-full rounded-none bg-[var(--evt-mission-header)]" />
              <div className="grid gap-px bg-[var(--evt-border)] sm:grid-cols-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="lp-event-sunken p-[18px]">
                    <div className="flex gap-3">
                      <Skel className="size-[26px] shrink-0 rounded-md" />
                      <div className="flex-1 space-y-2">
                        <Skel className="h-4 w-[85%]" />
                        <Skel className="h-3 w-full" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="lp-event-surface lp-event-surface--elevated rounded-xl border p-5"
              >
                <Skel className="mb-3.5 h-3 w-24" />
                <Skel className="h-4 w-full" />
                <Skel className="mt-2 h-4 w-2/3" />
              </div>
            ))}
            <div className="lp-event-surface overflow-hidden rounded-xl border">
              <div className="lp-event-divide border-b p-5 pb-3.5">
                <Skel className="h-3 w-28" />
              </div>
              <div className="grid grid-cols-2 gap-px bg-[var(--evt-border)]">
                {Array.from({ length: 6 }).map((_, j) => (
                  <div key={j} className="lp-event-surface space-y-2 px-4 py-3.5">
                    <Skel className="h-3 w-16" />
                    <Skel className="h-4 w-20" />
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}