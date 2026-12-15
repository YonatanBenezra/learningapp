"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

export type LevelCardProps = {
  level: number;
  xp: number;
  xpMax: number;
  rankName: string;
  /** Ranking points the rank comes from (the leaderboard's points). */
  points?: number;
  /** Filled diamond count 0–3 */
  grade: number;
  emblemSrc?: string;
  className?: string;
};

function GradeDiamond({ filled }: { filled: boolean }) {
  return (
    <span
      className={cn(
        "inline-block size-3 rotate-45 rounded-[1px]",
        filled ? "lp-level-diamond-filled" : "lp-level-diamond-empty",
      )}
      aria-hidden
    />
  );
}

export function LevelCard({
  level,
  xp,
  xpMax,
  rankName,
  points,
  grade,
  emblemSrc = "/emblem.svg",
  className,
}: LevelCardProps) {
  const fillPct = xpMax > 0 ? Math.max(2, Math.min(100, (xp / xpMax) * 100)) : 2;
  const filledGrade = Math.max(0, Math.min(3, grade));

  return (
    <article
      className={cn(
        "lp-level-card relative h-[196px] w-full max-w-[760px] overflow-hidden rounded-lg p-6",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
        aria-hidden
      />
      <span className="lp-level-dot pointer-events-none absolute left-[38%] top-5 size-2.5 rounded-full" aria-hidden />
      <span className="lp-level-dot pointer-events-none absolute left-3 top-1/2 size-2.5 -translate-y-1/2 rotate-45" aria-hidden />

      <div className="relative flex h-full items-center gap-6">
        <div className="flex w-[250px] shrink-0 items-center justify-center">
          <Image src={emblemSrc} alt="" width={110} height={110} className="h-[110px] w-[110px]" priority />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-end gap-6">
            <div className="flex w-[70px] shrink-0 items-baseline gap-2">
              <span className="lp-level-muted text-base font-medium">Lvl</span>
              <span className="lp-level-ink text-[26px] font-semibold leading-none">{level}</span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="lp-level-ink text-[13px] font-medium">Level</span>
                  <span
                    className="inline-flex h-[14px] w-4 items-center justify-center rounded-[3px] bg-[#9F6BFF] text-[9px] font-bold leading-none text-white"
                    aria-hidden
                  >
                    XP
                  </span>
                </div>
                <span
                  className="lp-level-muted text-xs"
                  style={{ fontFamily: "var(--font-roboto-mono, ui-monospace, monospace)" }}
                >
                  {xp}/{xpMax}
                </span>
              </div>
              <div
                className="lp-level-track mt-2 h-[4px] overflow-hidden rounded-[2px]"
                role="progressbar"
                aria-valuenow={xp}
                aria-valuemin={0}
                aria-valuemax={xpMax}
                aria-label="Level progress"
              >
                <div
                  className="h-full rounded-[2px] bg-[#FF4D4D] transition-[width] duration-150"
                  style={{ width: `${fillPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-7 flex h-[82px] gap-2">
            <div className="lp-level-panel flex flex-[2] flex-col justify-center rounded-md px-4 py-5">
              <p className="lp-level-ink text-lg font-medium">{rankName}</p>
              <p className="lp-level-muted mt-1.5 text-xs">
                {points === undefined ? "Rank" : `Rank · ${points.toLocaleString("en-US")} points`}
              </p>
            </div>
            <div className="lp-level-panel flex flex-1 flex-col items-start justify-center rounded-md px-4 py-5">
              <div className="flex gap-3" aria-label={`Grade ${filledGrade} out of 3`}>
                {[0, 1, 2].map((i) => (
                  <GradeDiamond key={i} filled={i < filledGrade} />
                ))}
              </div>
              <p className="lp-level-muted mt-3 text-xs">Grade</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
