"use client";

import type { KeyboardEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ScoreboardEntry } from "../types";
import { RANK_TINT } from "../types";
import { operatorProfileHref } from "../lib/profile-href";
import { Flag } from "./flag";
import { TeamAvatar } from "./team-avatar";
import { cn } from "@/lib/utils";

function rankColor(rank: number): string | undefined {
  if (rank === 1) {
    return RANK_TINT.gold;
  }
  if (rank === 2) {
    return RANK_TINT.silver;
  }
  if (rank === 3) {
    return RANK_TINT.bronze;
  }
  return undefined;
}

type LeaderboardRowProps = {
  entry: ScoreboardEntry;
  mobile?: boolean;
  showCountry?: boolean;
  gridClass: string;
};

export function LeaderboardRow({
  entry,
  mobile,
  showCountry = false,
  gridClass,
}: LeaderboardRowProps) {
  const router = useRouter();
  const tint = rankColor(entry.rank);
  const pct = entry.total > 0 ? (entry.solved / entry.total) * 100 : 0;
  const profileHref = operatorProfileHref(entry.id);

  const onRowClick = () => {
    if (profileHref) {
      router.push(profileHref);
    }
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (!profileHref) {
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onRowClick();
    }
  };

  return (
    <div
      role="row"
      tabIndex={profileHref ? 0 : undefined}
      onClick={onRowClick}
      onKeyDown={onKeyDown}
      id={entry.isYou ? "scoreboard-you-row" : undefined}
      className={cn(
        "lp-sb-row focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--ap-accent)]",
        gridClass,
        profileHref && "is-clickable",
        entry.isYou && "is-you",
        entry.rank <= 3 && "is-top",
        entry.rank === 1 && "is-gold",
        entry.rank === 2 && "is-silver",
        entry.rank === 3 && "is-bronze",
      )}
    >
      <div className="lp-sb-row__rank-cell" role="cell">
        <span className="lp-sb-row__rank" style={{ color: tint ?? undefined }}>
          {entry.rank}
        </span>
      </div>

      <div className="flex min-w-0 items-center gap-2 pr-2" role="cell">
        <TeamAvatar name={entry.name} avatarUrl={entry.avatarUrl} size={24} />
        <span className="lp-sb-row__name">{entry.name}</span>
        {entry.isYou ? (
          <span className="lp-sb-pill-you hidden md:inline">You</span>
        ) : null}
        {mobile && showCountry && entry.country ? (
          <span className="lp-sb-muted inline-flex items-center gap-1 md:hidden">
            <Flag country={entry.country} size={16} />
            {entry.country}
          </span>
        ) : null}
      </div>

      {showCountry ? (
        <div className="lp-sb-muted hidden items-center gap-2 md:flex" role="cell">
          <Flag country={entry.country || "WO"} size={18} />
          {entry.country || "—"}
        </div>
      ) : null}

      <div className="font-mono tabular-nums text-[var(--ap-text)]" role="cell">
        {entry.points.toLocaleString()}
      </div>

      <div className="flex flex-col gap-1 pr-2" role="cell">
        {profileHref ? (
          <Link
            href={profileHref}
            onClick={(e) => e.stopPropagation()}
            className="lp-sb-muted text-[13px] underline underline-offset-2 hover:text-[var(--ap-accent)] md:text-sm"
          >
            <span className="md:hidden">{entry.solved}</span>
            <span className="hidden md:inline">
              {entry.solved}/{entry.total}
            </span>
          </Link>
        ) : (
          <span className="lp-sb-muted text-[13px] md:text-sm">
            <span className="md:hidden">{entry.solved}</span>
            <span className="hidden md:inline">
              {entry.solved}/{entry.total}
            </span>
          </span>
        )}
        <div className="lp-sb-progress-track hidden md:block" aria-hidden>
          <div className="lp-sb-progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}