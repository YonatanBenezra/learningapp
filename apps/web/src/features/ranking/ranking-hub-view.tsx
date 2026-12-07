"use client";

import { ArrowRight, Search, Trophy, X } from "lucide-react";
import Link from "next/link";
import { Fragment, useEffect, useMemo, useState } from "react";
import { GlobalLoader } from "@/components/ui/global-loader";
import { routes } from "@/config/routes";
import { useAuthSession } from "@/features/auth/use-auth-session";
import { leaderboardApi } from "@/features/leaderboard/leaderboard-api";
import {
  buildPodiumSlots,
  LEADERBOARD_NEXT_GOAL,
  LEADERBOARD_PAGE_SUBTITLE,
  mapLeaderboardEntry,
  PODIUM_OPEN_SPOT_MESSAGE,
  PODIUM_OPEN_SPOT_START_SLUG,
  primaryTrackLabel,
  rankTitleFromRating,
  sortEntriesForPeriod,
  totalTrackPasses,
  type PeriodFilter,
  type PodiumLearner,
  type PodiumSlot,
  type RankingRow,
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

function RankingRowLink({
  row,
  showGoal,
}: {
  row: RankingRow;
  showGoal?: boolean;
}) {
  return (
    <>
      <Link
        href={routes.profile(row.id)}
        className={cn("lp-rk-row", row.isYou && "is-you")}
      >
        <div className="lp-rk-rank">
          <RankTrend trend={row.trend} />
          <span className="lp-rk-rank-badge">{row.rank}</span>
        </div>
        <div className="lp-rk-player">
          <span className={cn("lp-rk-avatar", `is-${row.tone}`)}>{row.initials}</span>
          <div className="lp-rk-player-text">
            <span className="lp-rk-player-name">
              {row.name}
              {row.isYou ? <span className="lp-rk-you-chip">YOU</span> : null}
            </span>
            <span className="lp-rk-player-meta">
              {row.handle} · {rankTitleFromRating(row.rating)}
              {totalTrackPasses(row.trackPasses) > 0
                ? ` · ${primaryTrackLabel(row.trackPasses)}`
                : ""}
            </span>
          </div>
        </div>
        <span className="lp-rk-cell">{row.country || "—"}</span>
        <span className="lp-rk-cell is-points">{row.rating.toLocaleString("en-US")}</span>
        <span className="lp-rk-cell">{row.solves.toLocaleString("en-US")}</span>
        <span className="lp-rk-cell">{row.recent.toLocaleString("en-US")}</span>
        <span className="lp-rk-cell">
          {row.streakDays > 0 ? `${row.streakDays}d` : "—"}
        </span>
      </Link>
      {showGoal ? (
        <div className="lp-rk-goal">
          <p>
            <ArrowRight size={14} aria-hidden className="mr-1 inline" />
            Pass one more problem to climb.{" "}
            <strong>{LEADERBOARD_NEXT_GOAL.title}</strong> has a{" "}
            {LEADERBOARD_NEXT_GOAL.solveRate}% solve rate.
          </p>
          <Link href={routes.exercise(LEADERBOARD_NEXT_GOAL.slug)} className="lp-rk-goal-btn">
            Start {LEADERBOARD_NEXT_GOAL.id}
            <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      ) : null}
    </>
  );
}

function PodiumCard({
  learner,
  isYou,
}: {
  learner: PodiumLearner;
  isYou?: boolean;
}) {
  const isFirst = learner.rank === 1;
  return (
    <Link
      href={routes.profile(learner.id)}
      className={cn("lp-rk-podium-card", isFirst && "is-first")}
    >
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
            {isYou ? <span className="lp-rk-you-chip">YOU</span> : null}
          </p>
          <p className="lp-rk-podium-handle">
            {learner.handle} · {rankTitleFromRating(learner.rating)}
          </p>
        </div>
        <span className="lp-rk-podium-rank">#{learner.rank}</span>
      </div>
      <div className="lp-rk-podium-rating">
        <span>Rating</span>
        <strong>{learner.rating.toLocaleString("en-US")}</strong>
      </div>
      <dl className="lp-rk-podium-meta">
        <div>
          <dt>Solves</dt>
          <dd>{learner.solves}</dd>
        </div>
        <div>
          <dt>Recent</dt>
          <dd>{learner.recent}</dd>
        </div>
        <div>
          <dt>Streak</dt>
          <dd>{learner.streakDays > 0 ? `${learner.streakDays}d` : "—"}</dd>
        </div>
      </dl>
    </Link>
  );
}

function PodiumOpenCard({ rank }: { rank: 2 | 3 }) {
  const href =
    rank === 2 ? routes.exercise(PODIUM_OPEN_SPOT_START_SLUG) : routes.practiceHub;
  const cta = rank === 2 ? "Start P1-R3" : "Browse labs";
  return (
    <div className="lp-rk-podium-card is-open" aria-label={`Rank ${rank} — open spot`}>
      <span className="lp-rk-podium-open-rank">#{rank}</span>
      <p className="lp-rk-podium-open-msg">{PODIUM_OPEN_SPOT_MESSAGE}</p>
      <Link href={href} className="lp-rk-podium-open-btn">
        {cta}
        <ArrowRight size={14} aria-hidden />
      </Link>
    </div>
  );
}

function PodiumSoonCard({ rank }: { rank: 1 | 2 | 3 }) {
  return (
    <div className="lp-rk-podium-card is-soon" aria-label={`Rank ${rank} — coming soon`}>
      <span className="lp-rk-podium-open-rank">#{rank}</span>
      <p className="lp-rk-podium-open-msg">This rank opens as more learners pass problems.</p>
    </div>
  );
}

function renderPodiumSlot(slot: PodiumSlot, mySlug: string | null, openSpots: boolean) {
  if (slot.kind === "learner") {
    return (
      <PodiumCard
        key={`learner-${slot.learner.id}`}
        learner={slot.learner}
        isYou={slot.learner.id === mySlug}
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

  const podiumSlots = useMemo((): PodiumSlot[] => {
    if (searching || filteredItems.length === 0) return [];
    return buildPodiumSlots(filteredItems);
  }, [filteredItems, searching]);

  const youEntry = useMemo(
    () => (mySlug ? sortedItems.find((row) => row.slug === mySlug) : undefined),
    [sortedItems, mySlug],
  );

  const tableSource = useMemo(() => {
    return searching ? filteredItems : filteredItems.filter((row) => row.rank > 3);
  }, [filteredItems, searching]);

  const visibleRows = useMemo(() => {
    return tableSource
      .slice(0, tablePages * TABLE_PAGE_SIZE)
      .map((entry) => mapLeaderboardEntry(entry, entry.slug === mySlug));
  }, [tableSource, tablePages, mySlug]);

  const youRowPinned = useMemo(() => {
    if (!youEntry || searching || youEntry.rank <= 3) return null;
    if (visibleRows.some((row) => row.isYou)) return null;
    return mapLeaderboardEntry(youEntry, true);
  }, [youEntry, searching, visibleRows]);

  const aggregates = useMemo(() => {
    const items = board?.items ?? [];
    return {
      ranked: items.length,
      recentPasses: items.reduce((sum, row) => sum + row.recentPasses, 0),
    };
  }, [board]);

  const hasMore = visibleRows.length < tableSource.length;
  const openPodiumSpots = !searching && filteredItems.length > 0 && filteredItems.length < 3;
  const showSparseTableEmpty =
    !searching && tableSource.length === 0 && aggregates.ranked > 0 && aggregates.ranked <= 3;
  const showingFrom = visibleRows[0]?.rank ?? 0;
  const showingTo = visibleRows[visibleRows.length - 1]?.rank ?? 0;

  if (!resolved || !user) {
    return <GlobalLoader platform fullPage label="Loading ranking…" />;
  }

  if (loadError) {
    return (
      <main className="lp-dash-figma-main lp-rk-page">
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
    return <GlobalLoader platform fullPage label="Loading ranking…" />;
  }

  const yourRankLabel = youEntry ? `#${youEntry.rank}` : mySlug ? "—" : "—";

  return (
    <main className="lp-dash-figma-main lp-rk-page">
      <header className="lp-rk-head">
        <div>
          <p className="lp-rk-kicker">Leaderboard</p>
          <h1>Ranking</h1>
          <p>{LEADERBOARD_PAGE_SUBTITLE}</p>
        </div>
        <dl className="lp-rk-stats">
          <div>
            <dt>Ranked</dt>
            <dd>{aggregates.ranked.toLocaleString("en-US")}</dd>
          </div>
          <div>
            <dt>Passes · 30d</dt>
            <dd>{aggregates.recentPasses.toLocaleString("en-US")}</dd>
          </div>
          <div className={youEntry ? "is-you" : undefined}>
            <dt>Your rank</dt>
            <dd>
              {yourRankLabel}
              {youEntry ? (
                <span> · {youEntry.rating.toLocaleString("en-US")}</span>
              ) : null}
            </dd>
          </div>
        </dl>
      </header>

      <div className="lp-rk-toolbar">
        <div className="lp-rk-filters" role="tablist" aria-label="Ranking views">
          <div className="lp-rk-filter-track">
            {PERIOD_TABS.map((tab) => {
              const active = period === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={cn("lp-rk-tab", active ? "lp-rk-tab--active" : "lp-rk-tab--idle")}
                  onClick={() => setPeriod(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <label className="lp-rk-search-wrap">
          <Search className="lp-rk-search-icon" strokeWidth={2.25} aria-hidden />
          <span className="sr-only">Search players</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search players…"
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

      {podiumSlots.length > 0 ? (
        <section className="lp-rk-podium" aria-label="Top learners">
          {podiumSlots.map((slot) => renderPodiumSlot(slot, mySlug, openPodiumSpots))}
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
      ) : showSparseTableEmpty ? (
        <div className="lp-rk-empty">
          <div className="lp-rk-empty-card">
            <h3>Ranks 4+ appear next</h3>
            <p>The table fills in as more learners pass problems. Share AI Warss to start a race.</p>
            <Link href={routes.practiceHub}>Open practice</Link>
          </div>
        </div>
      ) : (
        <section className="lp-rk-board" aria-label="Rankings table">
          {visibleRows.length > 0 || searching ? (
            <>
              <div className="lp-rk-board-head">
                <span>Rank</span>
                <span>Player</span>
                <span>Country</span>
                <span>Points</span>
                <span>Solved</span>
                <span>30d</span>
                <span>Streak</span>
              </div>
              {visibleRows.length === 0 && searching ? (
                <p className="lp-rk-note">No learners match this search.</p>
              ) : (
                visibleRows.map((row) => (
                  <Fragment key={row.id}>
                    <RankingRowLink
                      row={row}
                      showGoal={Boolean(row.isYou && youEntry && youEntry.rank > 1 && !searching)}
                    />
                  </Fragment>
                ))
              )}
              {youRowPinned ? (
                <RankingRowLink
                  row={youRowPinned}
                  showGoal={Boolean(youEntry && youEntry.rank > 1)}
                />
              ) : null}
              <div className="lp-rk-foot">
                <span className="lp-rk-foot-meta">
                  {visibleRows.length > 0
                    ? `Showing ${showingFrom}–${showingTo} of ${aggregates.ranked}`
                    : `${aggregates.ranked} on the board`}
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
            </>
          ) : (
            <p className="lp-rk-note">
              Top {Math.min(3, filteredItems.length)} ranked learners are shown above. The table
              lists rank #4 and below as more people pass problems.
            </p>
          )}
        </section>
      )}
    </main>
  );
}
