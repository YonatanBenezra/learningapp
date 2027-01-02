"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { Crown, Trophy } from "lucide-react";
import type { ScoreboardEntry } from "../types";
import { RANK_TINT } from "../types";
import { operatorProfileHref } from "../lib/profile-href";
import { Flag } from "./flag";
import { TeamAvatar } from "./team-avatar";
import { cn } from "@/lib/utils";

type PodiumCardProps = {
  entry: ScoreboardEntry;
  place: 1 | 2 | 3;
  variant?: "stage" | "compact";
};

const PLACE_META = {
  1: {
    tint: RANK_TINT.gold,
    label: "1st",
    icon: Crown,
    stageOffset: "md:-translate-y-4",
  },
  2: {
    tint: RANK_TINT.silver,
    label: "2nd",
    icon: Trophy,
    stageOffset: "",
  },
  3: {
    tint: RANK_TINT.bronze,
    label: "3rd",
    icon: Trophy,
    stageOffset: "",
  },
} as const;

export function PodiumCard({ entry, place, variant = "stage" }: PodiumCardProps) {
  const profileHref = operatorProfileHref(entry.id);
  const meta = PLACE_META[place];
  const Icon = meta.icon;
  const pct = entry.total > 0 ? Math.round((entry.solved / entry.total) * 100) : 0;
  const compact = variant === "compact";

  const flagsNode = (
    <span className="lp-sb-podium-flags">
      {entry.solved}/{entry.total} flags
    </span>
  );

  return (
    <article
      className={cn(
        "lp-sb-podium-tile",
        `lp-sb-podium-tile--p${place}`,
        compact && "lp-sb-podium-tile--compact",
        !compact && meta.stageOffset,
      )}
      style={{ "--lp-sb-podium-tint": meta.tint } as CSSProperties}
    >
      <div className="lp-sb-podium-tile__rail" aria-hidden />
      <RankBadge place={place} tint={meta.tint} Icon={Icon} label={meta.label} compact={compact} />

      <div className={cn("lp-sb-podium-tile__body", compact && "lp-sb-podium-tile__body--compact")}>
        <div className="lp-sb-podium-tile__avatar">
          <TeamAvatar name={entry.name} avatarUrl={entry.avatarUrl} size={compact ? 44 : 72} />
        </div>

        <div className="lp-sb-podium-tile__copy">
          <p className="lp-sb-podium-tile__name">{entry.name}</p>
          {!compact && entry.country ? (
            <p className="lp-sb-podium-tile__locale">
              <Flag country={entry.country} size={16} />
              <span>{entry.country}</span>
            </p>
          ) : null}
          <p className="lp-sb-podium-tile__score">
            {entry.points.toLocaleString()}
            <span className="lp-sb-podium-tile__score-unit">pts</span>
          </p>
          {compact ? (
            <p className="lp-sb-podium-flags lp-sb-podium-flags--inline">{flagsNode}</p>
          ) : null}
        </div>

        <div className="lp-sb-podium-tile__footer">
          <div className="lp-sb-podium-tile__progress" aria-hidden>
            <PodiumProgress pct={pct} />
          </div>
          {profileHref ? (
            <Link href={profileHref} className="lp-sb-podium-tile__link">
              {flagsNode}
            </Link>
          ) : (
            flagsNode
          )}
        </div>
      </div>
    </article>
  );
}

function RankBadge({
  place,
  tint,
  Icon,
  label,
  compact,
}: {
  place: 1 | 2 | 3;
  tint: string;
  Icon: typeof Crown;
  label: string;
  compact: boolean;
}) {
  return (
    <div
      className={cn("lp-sb-podium-tile__badge", compact && "lp-sb-podium-tile__badge--compact")}
      style={{ backgroundColor: tint }}
      aria-label={`Rank ${place}`}
    >
      {place === 1 ? <Icon className="size-4 text-[#1a1200]" strokeWidth={2.35} /> : <span>{label}</span>}
    </div>
  );
}

function PodiumProgress({ pct }: { pct: number }) {
  return <div className="lp-sb-podium-tile__progress-fill" style={{ width: `${pct}%` }} />;
}