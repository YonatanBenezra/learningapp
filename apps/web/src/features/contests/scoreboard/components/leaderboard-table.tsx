"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ScoreboardEntry } from "../types";
import { cn } from "@/lib/utils";
import { LeaderboardRow } from "./leaderboard-row";

type LeaderboardTableProps = {
  rows: ScoreboardEntry[];
  hasMore: boolean;
  loadingMore: boolean;
  onLoadMore: () => void;
  showCountry?: boolean;
};

const GRID_WITH_COUNTRY =
  "grid-cols-[56px_1fr_100px_88px] md:grid-cols-[80px_1fr_180px_160px_140px]";
const GRID_DEFAULT = "grid-cols-[56px_1fr_88px_72px] md:grid-cols-[80px_1fr_160px_140px]";

export function LeaderboardTable({
  rows,
  hasMore,
  loadingMore,
  onLoadMore,
  showCountry = false,
}: LeaderboardTableProps) {
  const [useInfinite, setUseInfinite] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const grid = showCountry ? GRID_WITH_COUNTRY : GRID_DEFAULT;

  const load = useCallback(() => {
    if (!loadingMore && hasMore) {
      onLoadMore();
    }
  }, [hasMore, loadingMore, onLoadMore]);

  useEffect(() => {
    if (!useInfinite) {
      return;
    }
    const node = sentinelRef.current;
    if (!node) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          load();
        }
      },
      { rootMargin: "120px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [load, useInfinite]);

  return (
    <section className="lp-sb-container pb-24" aria-label="Leaderboard">
      <div className="lp-sb-table-shell overflow-x-auto">
        <div className="min-w-[520px]" role="table" aria-rowcount={rows.length}>
          <div className={cn("lp-sb-table-head", grid)} role="row">
            <div className="text-center" role="columnheader">
              Rank
            </div>
            <div role="columnheader">Operator</div>
            {showCountry ? (
              <div className="hidden md:block" role="columnheader">
                Country
              </div>
            ) : null}
            <div role="columnheader">Points</div>
            <div role="columnheader">Flags</div>
          </div>

          {rows.map((entry) => (
            <LeaderboardRow
              key={`${entry.rank}-${entry.id}`}
              entry={entry}
              mobile
              showCountry={showCountry}
              gridClass={grid}
            />
          ))}
        </div>
      </div>

      {hasMore ? (
        <div className="mt-6 flex justify-center">
          {useInfinite ? (
            <div ref={sentinelRef} className="h-8 w-full" aria-hidden />
          ) : (
            <button
              type="button"
              disabled={loadingMore}
              onClick={() => {
                load();
                setUseInfinite(true);
              }}
              className="lp-sb-btn-ghost px-5"
            >
              {loadingMore ? "Loading…" : "Load more"}
            </button>
          )}
        </div>
      ) : null}
    </section>
  );
}