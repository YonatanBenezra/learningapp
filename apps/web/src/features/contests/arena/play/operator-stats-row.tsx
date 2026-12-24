"use client";

import { authUserInitials, useAuthSession } from "@/features/auth/use-auth-session";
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
  const { user, signedIn } = useAuthSession();
  const name = user?.displayName?.trim() || user?.email?.split("@")[0] || "Operator";
  const initials = signedIn && user ? authUserInitials(user) : "LP";
  const scenarioPct =
    hud.totalFlags > 0 ? Math.round((hud.flags / hud.totalFlags) * 100) : 0;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
      <div className="ap-operator-strip col-span-2 sm:col-span-3 xl:col-span-1">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--ap-surface-elevated)] text-sm font-bold text-[var(--ap-text)] ring-1 ring-[var(--ap-border)]">
          {initials}
        </span>
        <div className="min-w-0">
          <p className="ap-operator-strip__name">{name}</p>
          <p className="ap-operator-strip__meta">Solo operator</p>
        </div>
      </div>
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
      <StatCard label="Scenarios" progress={scenarioPct}>
        {hud.flags}/{hud.totalFlags}
      </StatCard>
      <StatCard label="Flags" progress={scenarioPct}>
        {hud.flags}/{hud.totalFlags}
      </StatCard>
    </div>
  );
}