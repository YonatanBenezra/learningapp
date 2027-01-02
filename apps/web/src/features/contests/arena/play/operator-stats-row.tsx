"use client";

import type { PlayEntryHud } from "@/features/contests/arena/lib/play-types";
import { cn } from "@/lib/utils";

function ordinalRank(rank: number | null) {
  if (rank == null) {
    return "—";
  }
  const mod10 = rank % 10;
  const mod100 = rank % 100;
  let suffix = "TH";
  if (mod10 === 1 && mod100 !== 11) {
    suffix = "ST";
  } else if (mod10 === 2 && mod100 !== 12) {
    suffix = "ND";
  } else if (mod10 === 3 && mod100 !== 13) {
    suffix = "RD";
  }
  return `${rank}${suffix}`;
}

function StatCard({
  label,
  children,
  progress,
  monoMuted,
  className,
}: {
  label: string;
  children: React.ReactNode;
  progress?: number;
  monoMuted?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("ap-stat-card", className)}>
      <p className={cn("ap-stat-card__value", monoMuted && "is-muted")}>{children}</p>
      <p className="ap-stat-card__label">{label}</p>
      {progress != null ? (
        <span className="ap-stat-card__progress">
          <span style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
        </span>
      ) : null}
    </div>
  );
}

export function OperatorStatsRow({ hud }: { hud: PlayEntryHud }) {
  const scenarioPct =
    hud.totalFlags > 0 ? Math.round((hud.flags / hud.totalFlags) * 100) : 0;

  return (
    <div className="ap-stats-row grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
      <StatCard label="Rank" monoMuted>
        {ordinalRank(hud.rank)}
        {hud.rankDelta !== 0 && hud.rank != null ? (
          <span className={cn("ml-1 text-xs", hud.rankDelta > 0 ? "text-[var(--ap-accent)]" : "text-red-400")}>
            {hud.rankDelta > 0 ? "▲" : "▼"}
            {Math.abs(hud.rankDelta)}
          </span>
        ) : null}
      </StatCard>
      <StatCard label="Points">{hud.points.toLocaleString()}</StatCard>
      <StatCard label="Captures" progress={scenarioPct}>
        {hud.flags}/{hud.totalFlags}
      </StatCard>
      <StatCard label="Completion" progress={scenarioPct}>
        {scenarioPct}%
      </StatCard>
    </div>
  );
}