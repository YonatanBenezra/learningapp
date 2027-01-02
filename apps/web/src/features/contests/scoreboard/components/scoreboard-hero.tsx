"use client";

import type { ScoreboardEntry } from "../types";

type ScoreboardHeroProps = {
  totalOperators: number;
  leader?: ScoreboardEntry;
  maxScore: number;
  isRefreshing?: boolean;
};

export function ScoreboardHero({
  totalOperators,
  leader,
  maxScore,
  isRefreshing,
}: ScoreboardHeroProps) {
  return (
    <header className="lp-sb-hero">
      <div className="lp-sb-container lp-sb-hero__inner">
        <div className="lp-sb-hero__copy">
          <p className="lp-sb-hero__eyebrow">
            <span className="lp-sb-live-dot" aria-hidden />
            Live standings
            {isRefreshing ? (
              <span className="lp-sb-hero__refresh" aria-live="polite">
                Updating…
              </span>
            ) : null}
          </p>
          <h1 className="lp-sb-hero__title">Scoreboard</h1>
          <p className="lp-sb-hero__lede">
            Track rank shifts, progression, and solves as the contest runs.
          </p>
        </div>

        <dl className="lp-sb-hero__stats">
          <div className="lp-sb-stat">
            <dt>Operators</dt>
            <dd>{totalOperators.toLocaleString()}</dd>
          </div>
          <div className="lp-sb-stat">
            <dt>Leader</dt>
            <dd className="lp-sb-stat__truncate">{leader?.name ?? "—"}</dd>
          </div>
          <div className="lp-sb-stat lp-sb-stat--accent">
            <dt>Top score</dt>
            <dd>
              {(leader?.points ?? 0).toLocaleString()}
              {maxScore > 0 ? (
                <span className="lp-sb-stat__of"> / {maxScore.toLocaleString()}</span>
              ) : null}
            </dd>
          </div>
        </dl>
      </div>
    </header>
  );
}