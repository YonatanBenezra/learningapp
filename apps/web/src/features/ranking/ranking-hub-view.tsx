"use client";

import { Search, Trophy, X } from "lucide-react";
import Link from "next/link";
import { Fragment, useEffect, useMemo, useState } from "react";
import { RankingHubSkeleton } from "@/features/ranking/ranking-hub-skeleton";
import { routes } from "@/config/routes";
import "@/features/account-hub/account-hub.css";
import { useAuthSession } from "@/features/auth/use-auth-session";
import { leaderboardApi } from "@/features/leaderboard/leaderboard-api";
import {
  buildPodiumSlots,
  mapLeaderboardEntry,
  PODIUM_OPEN_SPOT_START_SLUG,
  PODIUM_OPEN_SPOT_MESSAGE,
  rankTitleFromRating,
  sortEntriesForPeriod,
  type PeriodFilter,
  type PodiumLearner,
  type PodiumSlot,
  type RankingRow,
  LEADERBOARD_PAGE_SUBTITLE,
} from "@/features/leaderboard/leaderboard-figma-catalog";
import { ApiError } from "@/lib/api-client";
import { cn } from "@/lib/utils";
import type { LeaderboardResponse } from "@/types/leaderboard";
import "./ranking-hub.css";

const TABLE_PAGE_SIZE = 10;

const PERIOD_TABS: { id: PeriodFilter; label: string }[] = [
  { id: "30d", label: "Global" },
  { id: "season", label: "Most solves" },
  { id: "all", label: "By rating" },
];

function RankTrend({ trend }: { trend: RankingRow["trend"] }) {
  if (trend.dir === "flat") {
    return <span className="lp-rk-trend is-flat" aria-hidden>•</span>;
  }
  return (
    <span className={cn("lp-rk-trend", trend.dir === "up" ? "is-up" : "is-down")} aria-hidden>
      {trend.dir === "up" ? "▲" : "▼"}
    </span>
  );
}

function PointsCell({ rating, maxRating, isYou }: { rating: number; maxRating: number; isYou?: boolean }) {
  const pct = Math.max(4, Math.round((rating / Math.max(1, maxRating)) * 100));
  return (
    <div className={cn("lp-rk-points-cell", isYou && "is-you")}>
      <span className="lp-rk-points-value">{rating.toLocaleString("en-US")}</span>
      <div
        className="lp-rk-points-bar"
        role="presentation"
        aria-hidden
      >
        <span style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function RankingRowLink({
  row,
  maxRating,
}: {
  row: RankingRow;
  maxRating: number;
}) {
  const className = cn("lp-rk-row", row.isYou && "is-you");
  const cells = (
    <>
      <div className="lp-rk-rank">
        <RankTrend trend={row.trend} />
        <span className="lp-rk-rank-badge">{row.rank}</span>
      </div>
      <div className="lp-rk-player">
        <span className={cn("lp-rk-avatar", `is-${row.tone}`)}>{row.initials}</span>
        <div className="lp-rk-player-text">
          <span className="lp-rk-player-name">
            {row.name}
            {row.isYou ? <span className="lp-rk-you-chip">You</span> : null}
          </span>
          <span className="lp-rk-player-meta">
            {row.handle} · {rankTitleFromRating(row.rating)}
          </span>
        </div>
      </div>
      <PointsCell rating={row.rating} maxRating={maxRating} isYou={row.isYou} />
      <span className="lp-rk-cell">{row.solves.toLocaleString("en-US")}</span>
      <span className="lp-rk-cell">{row.recent.toLocaleString("en-US")}</span>
    </>
  );

  if (row.isYou) {
    return (
      <Link href={routes.dashboardProfile} className={className}>
        {cells}
      </Link>
    );
  }

  return <div className={className}>{cells}</div>;
}

function PodiumCard({
  learner,
  isYou,
  leaderRating,
  secondRating,
}: {
  learner: PodiumLearner;
  isYou?: boolean;
  leaderRating: number;
  secondRating: number;
}) {
  const isFirst = learner.rank === 1;
  const gap = isFirst
    ? Math.max(0, learner.rating - secondRating)
    : Math.max(0, leaderRating - learner.rating);

  const className = cn(
    "lp-rk-podium-card",
    isFirst && "is-first",
    isYou && "is-you",
  );
  const body = (
    <>
      <span className={cn("lp-rk-podium-medal", isFirst && "is-gold")} aria-hidden>
        {learner.rank}
      </span>
      <div className="lp-rk-podium-top">
        <span
          className={cn(
            "lp-rk-podium-avatar",
            isFirst ? "is-first" : `is-${learner.tone}`,
          )}
        >
          {learner.initials}
        </span>
        <div className="lp-rk-podium-identity">
          <p className="lp-rk-podium-name">
            {learner.name}
            {isYou ? <span className="lp-rk-you-chip">You</span> : null}
          </p>
          <p className="lp-rk-podium-handle">
            {learner.handle} · {rankTitleFromRating(learner.rating)}
          </p>
        </div>
      </div>
      <div className="lp-rk-podium-rating">
        <span>Points</span>
        <strong>{learner.rating.toLocaleString("en-US")}</strong>
      </div>
      <dl className="lp-rk-podium-meta">
        <div>
          <dt>Problems solved</dt>
          <dd>{learner.solves}</dd>
        </div>
        <div>
          <dt>{isFirst ? "Leading by" : "pts behind #1"}</dt>
          <dd>{isFirst ? gap : gap}</dd>
        </div>
        <div>
          <dt>30d passes</dt>
          <dd>{learner.recent}</dd>
        </div>
      </dl>
    </>
  );

  if (isYou) {
    return (
      <Link href={routes.dashboardProfile} className={className}>
        {body}
      </Link>
    );
  }

  return <article className={className}>{body}</article>;
}

function PodiumOpenCard({ rank }: { rank: 2 | 3 }) {
  const href =
    rank === 2 ? routes.exercise(PODIUM_OPEN_SPOT_START_SLUG) : routes.practiceHub;
  const cta = rank === 2 ? "Start P1-R3" : "Browse labs";
  return (
    <div className="lp-rk-podium-card is-open" aria-label={`Rank ${rank} — open spot`}>
      <span className="lp-rk-podium-medal">{rank}</span>
      <p className="lp-rk-podium-open-msg">{PODIUM_OPEN_SPOT_MESSAGE}</p>
      <Link href={href} className="lp-rk-podium-open-btn">
        {cta}
      </Link>
    </div>
  );
}

function PodiumSoonCard({ rank }: { rank: 1 | 2 | 3 }) {
  return (
    <div className="lp-rk-podium-card is-soon" aria-label={`Rank ${rank} — coming soon`}>
      <span className="lp-rk-podium-medal">{rank}</span>
      <p className="lp-rk-podium-open-msg">This rank opens as more learners pass problems.</p>
    </div>
  );
}

function renderPodiumSlot(
  slot: PodiumSlot,
  mySlug: string | null,
  openSpots: boolean,
  leaderRating: number,
  secondRating: number,
) {
  if (slot.kind === "learner") {
    return (
      <PodiumCard
        key={`learner-${slot.learner.id}`}
        learner={slot.learner}
        isYou={slot.learner.id === mySlug}
        leaderRating={leaderRating}
        secondRating={secondRating}
      />
    );
  }
  if (openSpots && slot.rank !== 1) {
    return <PodiumOpenCard key={`open-${slot.rank}`} rank={slot.rank} />;
  }
  return <PodiumSoonCard key={`soon-${slot.rank}`} rank={slot.rank} />;
}

export function RankingHubView() {
  const { user, resolved } = useAuthSession();
  const mySlug = user?.profile?.slug ?? null;

  const [board, setBoard] = useState<LeaderboardResponse | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [period, setPeriod] = useState<PeriodFilter>("30d");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [tablePages, setTablePages] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.workspace = "dashboard";
    return () => {
      delete document.documentElement.dataset.workspace;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    leaderboardApi
      .list()
      .then((result) => {
        if (!cancelled) setBoard(result);
      })
      .catch((caught: unknown) => {
        if (!cancelled && !(caught instanceof ApiError && caught.status === 401)) {
          setLoadError(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setDebouncedSearch(search.trim()), 120);
    return () => window.clearTimeout(t);
  }, [search]);

  useEffect(() => {
    setTablePages(1);
  }, [debouncedSearch, period]);

  const sortedItems = useMemo(() => {
    if (!board) return [];
    return sortEntriesForPeriod(board.items, period);
  }, [board, period]);

  const filteredItems = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    if (!q) return sortedItems;
    return sortedItems.filter(
      (row) =>
        row.displayName.toLowerCase().includes(q) || row.slug.toLowerCase().includes(q),
    );
  }, [sortedItems, debouncedSearch]);

  const searching = Boolean(debouncedSearch);

  const leaderRating = useMemo(() => {
    return filteredItems.find((row) => row.rank === 1)?.rating ?? filteredItems[0]?.rating ?? 0;
  }, [filteredItems]);

  const secondRating = useMemo(() => {
    return filteredItems.find((row) => row.rank === 2)?.rating ?? 0;
  }, [filteredItems]);

  const maxRating = useMemo(
    () => Math.max(1, ...filteredItems.map((row) => row.rating)),
    [filteredItems],
  );

  const podiumSlots = useMemo((): PodiumSlot[] => {
    if (searching || filteredItems.length === 0) return [];
    return buildPodiumSlots(filteredItems);
  }, [filteredItems, searching]);

  const visibleRows = useMemo(() => {
    return filteredItems
      .slice(0, tablePages * TABLE_PAGE_SIZE)
      .map((entry) => mapLeaderboardEntry(entry, entry.slug === mySlug));
  }, [filteredItems, tablePages, mySlug]);

  const aggregates = useMemo(() => {
    const items = board?.items ?? [];
    return {
      ranked: items.length,
      recentPasses: items.reduce((sum, row) => sum + row.recentPasses, 0),
    };
  }, [board]);

  const hasMore = visibleRows.length < filteredItems.length;
  const openPodiumSpots = !searching && filteredItems.length > 0 && filteredItems.length < 3;

  if (!resolved || !user) {
    return <RankingHubSkeleton />;
  }

  if (loadError) {
    return (
      <main className="lp-dash-figma-main lp-rk-page lp-hub-page !pb-24 !pt-6">
        <div className="lp-rk-empty">
          <div className="lp-rk-empty-card">
            <Trophy className="mx-auto mb-3 size-6 text-[#FF4D4D]" strokeWidth={2.1} aria-hidden />
            <h3>Could not load rankings</h3>
            <p>Check that the API is running, then refresh.</p>
          </div>
        </div>
      </main>
    );
  }

  if (!board) {
    return <RankingHubSkeleton />;
  }

  return (
    <main className="lp-dash-figma-main lp-rk-page lp-hub-page !gap-6 !pb-24 !pt-6">
      <header className="lp-rk-head">
        <h1>Ranking</h1>
        <p>{LEADERBOARD_PAGE_SUBTITLE}</p>
      </header>

      {podiumSlots.length > 0 ? (
        <section className="lp-rk-podium-stage" aria-labelledby="rk-top-title">
          <div className="lp-rk-podium-stage-head">
            <h2 id="rk-top-title">Top performers</h2>
            <p>
              {aggregates.ranked} players ranked · {aggregates.recentPasses} passes in the last 30
              days
            </p>
          </div>
          <div className="lp-rk-podium">
            {podiumSlots.map((slot) =>
              renderPodiumSlot(slot, mySlug, openPodiumSpots, leaderRating, secondRating),
            )}
          </div>
        </section>
      ) : null}

      {filteredItems.length === 0 ? (
        <div className="lp-rk-empty">
          <div className="lp-rk-empty-card">
            <Trophy className="mx-auto mb-3 size-6 text-[#FF4D4D]" strokeWidth={2.1} aria-hidden />
            <h3>{board.items.length === 0 ? "No one on the board yet" : "No matches"}</h3>
            <p>
              {board.items.length === 0
                ? "Pass a published problem and enable your public profile to appear here."
                : "Try a different search term."}
            </p>
            {board.items.length === 0 ? (
              <Link href={routes.practiceHub}>Open practice</Link>
            ) : null}
          </div>
        </div>
      ) : (
        <section className="lp-rk-board-shell" aria-label="Ranking table">
          <div className="lp-rk-board-toolbar">
            <div className="lp-rk-period-track" role="tablist" aria-label="Ranking views">
              {PERIOD_TABS.map((tab) => {
                const active = period === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={cn("lp-rk-period-tab", active && "is-active")}
                    onClick={() => setPeriod(tab.id)}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <label className="lp-rk-search-wrap">
              <Search className="lp-rk-search-icon" strokeWidth={2.25} aria-hidden />
              <span className="sr-only">Search players</span>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name or handle"
                className="lp-rk-search"
                autoComplete="off"
              />
              {search ? (
                <button
                  type="button"
                  className="lp-rk-search-clear"
                  aria-label="Clear search"
                  onClick={() => setSearch("")}
                >
                  <X className="size-3.5" strokeWidth={2.4} aria-hidden />
                </button>
              ) : null}
            </label>
          </div>

          <div className="lp-rk-board">
            <div className="lp-rk-board-head">
              <span>Rank</span>
              <span>Player</span>
              <span>Points</span>
              <span>Solved</span>
              <span>Last 30 days</span>
            </div>
            {visibleRows.length === 0 && searching ? (
              <p className="lp-rk-note">No learners match this search.</p>
            ) : (
              visibleRows.map((row) => (
                <Fragment key={row.id}>
                  <RankingRowLink row={row} maxRating={maxRating} />
                </Fragment>
              ))
            )}
            <div className="lp-rk-foot">
              <span className="lp-rk-foot-meta">
                Showing {visibleRows.length} of {filteredItems.length} players
              </span>
              {hasMore ? (
                <button
                  type="button"
                  className="lp-rk-load-more"
                  disabled={loadingMore}
                  onClick={() => {
                    setLoadingMore(true);
                    window.setTimeout(() => {
                      setTablePages((p) => p + 1);
                      setLoadingMore(false);
                    }, 220);
                  }}
                >
                  {loadingMore ? "Loading…" : "Load more"}
                </button>
              ) : null}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}