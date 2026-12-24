import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { routes } from "@/config/routes";
import { BannerCard } from "@/features/contests/event-details/components/banner-card";
import { DateStrip } from "@/features/contests/event-details/components/date-strip";
import { EventHeroActions } from "@/features/contests/event-details/components/event-hero-actions";
import { DifficultyBadge, StatusBadge } from "@/features/contests/event-details/components/status-badge";
import type { EventDetailsData } from "@/features/contests/event-details/types";

export function EventHeroSection({ event }: { event: EventDetailsData }) {
  const headTitle = event.heroTitle;
  const cardTitle = event.heroTitle;

  return (
    <section className="lp-event-border-b relative overflow-hidden border-b">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="lp-event-hero-glow absolute -right-[10%] top-[-20%] size-[420px] rounded-full bg-[#FF4D4D]/[0.28] blur-[90px]" />
        <div className="lp-event-hero-glow absolute -left-[8%] top-[-15%] size-[360px] rounded-full bg-[#8A94A8]/[0.18] blur-[90px]" />
        <div className="lp-event-hero-glow absolute bottom-[-20%] right-[5%] size-[320px] rounded-full bg-[#2EE6A6]/[0.12] blur-[90px]" />
        <div className="lp-event-hero-dots lp-event-hero-dots-grid absolute inset-0 opacity-70" />
      </div>

      <div className="lp-event-page-container relative pb-14 pt-8 md:pt-10">
        <Link href={routes.contestHub} className="lp-event-back-link mb-8">
          <ArrowLeft className="size-4 shrink-0" aria-hidden />
          Back to Events
        </Link>

        <div className="grid items-center gap-10 xl:grid-cols-[minmax(0,1fr)_min(38rem,40%)] xl:gap-14">
          <div className="order-2 xl:order-1">
            <div className="flex flex-wrap gap-2">
              {event.badges.map((b) => (
                <StatusBadge key={b} kind={b} />
              ))}
              {event.difficultyLabel ? (
                <DifficultyBadge label={event.difficultyLabel} />
              ) : null}
            </div>
            <h1 className="lp-event-ink mt-5 max-w-4xl text-[32px] font-bold tracking-tight sm:text-[44px] sm:leading-[1.08] lg:text-[48px]">
              {headTitle}
              {event.subtitle.trim() ? (
                <span className="lp-event-muted font-medium"> — {event.subtitle}</span>
              ) : null}
            </h1>
            <p className="lp-event-body mt-5 max-w-2xl text-base leading-relaxed md:text-[17px] md:leading-[1.65]">
              {event.leadParagraph}
            </p>
            <div className="mt-7">
              <DateStrip
                startAt={event.startAt}
                endAt={event.endAt}
                closesAt={event.closesAt}
                window={event.window}
              />
            </div>
            <EventHeroActions event={event} />
          </div>

          <div className="order-1 xl:order-2">
            <BannerCard title={cardTitle} variant="banner" />
          </div>
        </div>
      </div>
    </section>
  );
}
