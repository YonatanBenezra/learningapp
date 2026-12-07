"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bot,
  CalendarCheck,
  Check,
  Clock,
  Crown,
  Database,
  Flag,
  Flame,
  Lock,
  Medal,
  Mountain,
  Search,
  Shield,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import { routes } from "@/config/routes";
import { DASHBOARD_TRACK_LABEL, simulatorToDashboardTrack } from "@/features/dashboard/dashboard-figma-utils";
import { cn } from "@/lib/utils";
import type { Badge } from "@/types/progress";

/** Design tokens (HTB-style dashboard home) */
const C = {
  bg: "#0B1220",
  cardFrom: "#162236",
  cardTo: "#111A2B",
  tile: "#0E1626",
  border: "#1F2C42",
  border2: "#2A3A55",
  text: "#F2F5FA",
  muted: "#8597B3",
  dim: "#5B6C88",
  coral: "#FF4D4D",
  coralInk: "#0B0B0E",
  easy: "#5BC0F8",
  medium: "#F7C531",
  hard: "#F2667A",
  track: "#1F2C42",
} as const;

/** Same stack as `.lp-dash-htb-product--academy` (Products row) */
const ACADEMY_PRODUCT_PANEL_BG =
  "radial-gradient(ellipse 80% 65% at 100% 100%, rgb(255 77 77 / 22%) 0%, transparent 55%), linear-gradient(155deg, #131b29 0%, #161f30 55%, #141c28 100%)";

const DONUT = { size: 200, r: 84, stroke: 14, cx: 100, cy: 100 } as const;

export type DifficultyKey = "easy" | "medium" | "hard";

export type DifficultyBucket = {
  solved: number;
  total: number;
};

export type ProgressCardProps = {
  totalProblems: number;
  solvedCount: number;
  breakdown: Record<DifficultyKey, DifficultyBucket>;
  attempting: number;
  streakDays: number;
  acceptancePct: number;
};

export type DonutChartProps = {
  totalProblems: number;
  solvedCount: number;
  breakdown: Record<DifficultyKey, DifficultyBucket>;
};

export type DifficultyTileProps = {
  kind: DifficultyKey;
  bucket: DifficultyBucket;
};

export type StatCardProps = {
  icon: ComponentType<{ className?: string }>;
  iconTint: "amber" | "red" | "blue";
  label: string;
  valueLine: string;
  action?: ReactNode;
};

export type DailyDrillCardProps = {
  drillTitle: string;
  drillDescription: string;
  drillHref: string;
  drillSimulatorLabel: string;
  difficultyLabel: string;
  durationLabel: string;
  ctaLabel: string;
  tags?: { rag?: string };
  badges: Badge[];
};

export type BadgeGridProps = {
  badges: Badge[];
};

function monoClass() {
  return "font-[family-name:var(--font-jetbrains-mono),ui-monospace,monospace]";
}

export function DonutChart({ totalProblems, solvedCount, breakdown }: DonutChartProps) {
  const { cx, cy, r, stroke, size } = DONUT;
  const circ = 2 * Math.PI * r;
  const gap = Math.min(6, circ * 0.01);
  const segs = [
    { key: "easy" as const, count: breakdown.easy.solved, color: C.easy },
    { key: "medium" as const, count: breakdown.medium.solved, color: C.medium },
    { key: "hard" as const, count: breakdown.hard.solved, color: C.hard },
  ];
  const arcAvailable = Math.max(0, circ - gap * 3);
  let offset = 0;
  const circles = segs.map((s) => {
    const len =
      totalProblems > 0 ? Math.max(0, (s.count / totalProblems) * arcAvailable) : 0;
    const dash = `${len} ${circ - len}`;
    const o = offset;
    offset += len + gap;
    return (
      <circle
        key={s.key}
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={s.color}
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={dash}
        strokeDashoffset={-o}
        className="origin-center"
      />
    );
  });

  const pct =
    totalProblems > 0 ? Math.round((solvedCount / totalProblems) * 1000) / 10 : 0;

  return (
    <div className="flex w-[200px] shrink-0 flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0" aria-hidden>
        <g transform={`rotate(-90 ${cx} ${cy})`}>
          <circle
            className="lp-dash-progress-track"
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={C.track}
            strokeWidth={stroke}
          />
          {circles}
        </g>
      </svg>
      <div className="-mt-[200px] flex h-[200px] w-[200px] flex-col items-center justify-center text-center">
        <p className={cn("lp-dash-progress-ink text-[28px] font-semibold leading-none tracking-tight text-[#F2F5FA]", monoClass())}>
          <span>{solvedCount}</span>
          <span className="lp-dash-progress-muted text-base font-medium text-[#8597B3]"> / {totalProblems}</span>
        </p>
        <p
          className={cn(
            "lp-dash-progress-muted mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8597B3]",
            monoClass(),
          )}
        >
          solved
        </p>
        <p className={cn("mt-2 text-xs font-medium text-[#FF4D4D]", monoClass())}>{pct}% complete</p>
      </div>
    </div>
  );
}

export function DifficultyTile({ kind, bucket }: DifficultyTileProps) {
  const color = kind === "easy" ? C.easy : kind === "medium" ? C.medium : C.hard;
  const label = kind === "easy" ? "Easy" : kind === "medium" ? "Medium" : "Hard";
  const pct = bucket.total > 0 ? Math.round((bucket.solved / bucket.total) * 1000) / 10 : 0;
  const left = Math.max(0, bucket.total - bucket.solved);

  return (
    <div
      className={cn(
        "lp-dash-progress-tile flex min-w-0 flex-1 flex-col gap-2 rounded-xl border border-[#1F2C42] bg-[#0E1626] p-3 transition-transform duration-200",
        "hover:-translate-y-0.5 hover:border-[#2A3A55]",
      )}
    >
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: color }} aria-hidden />
        <span className="lp-dash-progress-ink text-sm font-semibold text-[#F2F5FA]">{label}</span>
      </div>
      <p className={cn("lp-dash-progress-ink text-xl font-semibold tabular-nums text-[#F2F5FA]", monoClass())}>
        {bucket.solved}{" "}
        <span className="lp-dash-progress-muted text-base font-medium text-[#8597B3]">/ {bucket.total}</span>
      </p>
      <div className="lp-dash-progress-track h-1.5 w-full overflow-hidden rounded-full bg-[#1F2C42]">
        <div
          className="h-full rounded-full transition-[width] duration-300"
          style={{
            width: `${bucket.total > 0 ? (bucket.solved / bucket.total) * 100 : 0}%`,
            background: color,
          }}
        />
      </div>
      <p className={cn("lp-dash-progress-muted text-[11px] tabular-nums text-[#5B6C88]", monoClass())}>
        {pct}% · {left} left
      </p>
    </div>
  );
}

export function StatCard({ icon: Icon, iconTint, label, valueLine, action }: StatCardProps) {
  const tint =
    iconTint === "amber"
      ? "bg-[#F7C531]/12 text-[#F7C531] border-[#F7C531]/25"
      : iconTint === "red"
        ? "bg-[#F2667A]/12 text-[#F2667A] border-[#F2667A]/25"
        : "bg-[#5BC0F8]/12 text-[#5BC0F8] border-[#5BC0F8]/25";

  return (
    <div className="lp-dash-progress-tile flex min-w-0 flex-1 gap-3 rounded-xl border border-[#1F2C42] bg-[#0E1626]/80 p-3">
      <div
        className={cn("flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg border", tint)}
      >
        <Icon className="h-[18px] w-[18px]" aria-hidden />
      </div>
      <div className="min-w-0 flex-1">
        <p className="lp-dash-progress-muted text-[13px] font-medium text-[#8597B3]">{label}</p>
        <p className="lp-dash-progress-ink text-sm font-semibold text-[#F2F5FA]">{valueLine}</p>
        {action ? <div className="mt-2">{action}</div> : null}
      </div>
    </div>
  );
}

export function ProgressCard({
  totalProblems,
  solvedCount,
  breakdown,
  attempting,
  streakDays,
  acceptancePct,
}: ProgressCardProps) {
  return (
    <section
      className={cn(
        "lp-dash-progress-panel flex min-w-0 flex-col gap-6 rounded-sm border border-[#1e2939] p-6 text-[#F2F5FA]",
        "font-[family-name:var(--font-inter),var(--lp-font-sans),system-ui,sans-serif]",
      )}
      style={{ background: ACADEMY_PRODUCT_PANEL_BG }}
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-tight text-[#F2F5FA]">Your progress</h2>
        <span
          className={cn(
            "lp-dash-progress-chip rounded-lg border border-[#2A3A55] bg-[#0E1626] px-3 py-1.5 text-[12px] font-medium uppercase tracking-wider text-[#8597B3]",
            monoClass(),
          )}
        >
          {totalProblems} problems
        </span>
      </header>

      <div className="flex flex-col gap-5 min-[1000px]:flex-row min-[1000px]:items-stretch">
        <DonutChart totalProblems={totalProblems} solvedCount={solvedCount} breakdown={breakdown} />
        <div className="flex min-w-0 flex-1 flex-col gap-3 min-[640px]:flex-row">
          <DifficultyTile kind="easy" bucket={breakdown.easy} />
          <DifficultyTile kind="medium" bucket={breakdown.medium} />
          <DifficultyTile kind="hard" bucket={breakdown.hard} />
        </div>
      </div>

      <div className="grid gap-3 border-t border-black/10 pt-5 min-[640px]:grid-cols-3 dark:border-[#1F2C42]">
        <StatCard
          icon={Clock}
          iconTint="amber"
          label="In progress"
          valueLine={`${attempting} – unfinished`}
          action={
            <Link
              href={routes.practiceHub}
              className={cn(
                "lp-dash-progress-ink inline-flex h-8 items-center gap-1 rounded-lg border border-[#2A3A55] bg-transparent px-2.5 text-[12px] font-semibold text-[#F2F5FA] transition-colors",
                "hover:border-[#FF4D4D]/35 hover:bg-[#FF4D4D]/8",
                monoClass(),
              )}
            >
              Resume
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          }
        />
        <StatCard icon={Flame} iconTint="red" label="Current streak" valueLine={`${streakDays} days`} />
        <StatCard
          icon={Check}
          iconTint="blue"
          label="Acceptance"
          valueLine={`${acceptancePct}%`}
        />
      </div>
    </section>
  );
}

function useUtcCountdown() {
  const [parts, setParts] = useState({ h: 0, m: 0 });

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const next = new Date(now);
      next.setUTCHours(24, 0, 0, 0);
      const ms = Math.max(0, next.getTime() - now.getTime());
      const h = Math.floor(ms / 3_600_000);
      const m = Math.floor((ms % 3_600_000) / 60_000);
      setParts({ h, m });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return parts;
}

export function DailyDrillCard({
  drillTitle,
  drillDescription,
  drillHref,
  drillSimulatorLabel,
  difficultyLabel,
  durationLabel,
  ctaLabel,
  badges,
}: DailyDrillCardProps) {
  const { h, m } = useUtcCountdown();

  return (
    <section
      className={cn(
        "lp-dash-drill-panel flex min-w-0 flex-col gap-6 rounded-sm border border-[#1e2939] p-6 text-[#F2F5FA]",
        "font-[family-name:var(--font-inter),var(--lp-font-sans),system-ui,sans-serif]",
      )}
      style={{ background: ACADEMY_PRODUCT_PANEL_BG }}
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-tight">Daily drill</h2>
        <div className={cn("flex items-center gap-2", monoClass())}>
          <span className="lp-dash-drill-chip rounded-lg border border-[#2A3A55] bg-[#0E1626] px-2.5 py-1.5 text-sm font-semibold tabular-nums text-[#F2F5FA]">
            {h}h
          </span>
          <span className="lp-dash-drill-chip rounded-lg border border-[#2A3A55] bg-[#0E1626] px-2.5 py-1.5 text-sm font-semibold tabular-nums text-[#F2F5FA]">
            {m}m
          </span>
        </div>
      </header>

      <div
        className="lp-dash-drill-inner flex flex-col gap-4 rounded-xl border p-5"
        style={{
          borderColor: "rgba(163, 240, 10, 0.25)",
          background:
            "linear-gradient(145deg, rgba(163, 240, 10, 0.06) 0%, rgba(14, 22, 38, 0.95) 48%, rgba(17, 26, 43, 0.98) 100%)",
        }}
      >
        <div className="flex flex-wrap gap-2">
          <span
            className={cn(
              "rounded-md border border-[#FF4D4D]/35 bg-[#FF4D4D]/10 px-2 py-0.5 text-[11px] font-semibold text-[#FF4D4D]",
              monoClass(),
            )}
          >
            {drillSimulatorLabel}
          </span>
          <span
            className={cn(
              "rounded-md border border-[#5BC0F8]/30 bg-[#5BC0F8]/10 px-2 py-0.5 text-[11px] font-semibold text-[#5BC0F8]",
              monoClass(),
            )}
          >
            {difficultyLabel}
          </span>
          <span
            className={cn(
              "lp-dash-drill-chip rounded-md border border-[#2A3A55] bg-[#0E1626] px-2 py-0.5 text-[11px] font-medium text-[#5B6C88]",
              monoClass(),
            )}
          >
            {durationLabel}
          </span>
        </div>
        <div>
          <h3 className="lp-dash-drill-ink text-[18px] font-semibold leading-snug text-[#F2F5FA]">{drillTitle}</h3>
          <p className="lp-dash-drill-muted mt-2 text-sm leading-relaxed text-[#8597B3]">{drillDescription}</p>
        </div>
        <Link
          href={drillHref}
          className={cn(
            "flex h-[46px] w-full items-center justify-center gap-2 rounded-xl text-[15px] font-semibold transition-[filter,transform] duration-200",
            "bg-[#FF4D4D] text-[#0B0B0E] shadow-[0_10px_28px_rgba(255,77,77,0.22)] hover:brightness-105 active:scale-[0.99]",
            monoClass(),
          )}
        >
          {ctaLabel}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      {badges.length > 0 ? <BadgeGrid badges={badges} /> : null}
    </section>
  );
}

const BADGE_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  "first-solve": Flag,
  "rag-first": Search,
  "guard-first": Shield,
  "streak-3": Flame,
  "solves-5": Medal,
  "hard-first": Mountain,
  "agent-first": Bot,
  "solves-10": Trophy,
  "streak-7": CalendarCheck,
  "rag-10": Database,
  "guard-10": ShieldCheck,
  "solves-25": Crown,
};

const BADGE_CELLS = 6;

/** The unearned badge closest to done; the earlier one on a tie. */
export function nextBadge(badges: Badge[]): Badge | null {
  let best: Badge | null = null;
  for (const badge of badges) {
    if (badge.earned) continue;
    if (!best || badge.progress / badge.target > best.progress / best.target) {
      best = badge;
    }
  }
  return best;
}

export function BadgeGrid({ badges }: BadgeGridProps) {
  const earned = badges.filter((badge) => badge.earned);
  const next = nextBadge(badges);
  const rest = badges.filter((badge) => !badge.earned && badge.id !== next?.id);
  // The next badge leads, so it stays in view however many are earned.
  const ordered = [...(next ? [next] : []), ...earned, ...rest];
  const overflow = ordered.length > BADGE_CELLS ? ordered.length - (BADGE_CELLS - 1) : 0;
  const shown = overflow > 0 ? ordered.slice(0, BADGE_CELLS - 1) : ordered;
  const segments = next && next.target <= 10 ? next.target : 0;

  return (
    <div className="border-t border-black/10 pt-5 dark:border-[#1F2C42]">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="lp-dash-drill-ink text-base font-semibold text-[#F2F5FA]">Badges</h3>
        <p className={cn("lp-dash-drill-muted text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8597B3]", monoClass())}>
          {earned.length} / {badges.length} earned
        </p>
      </div>
      <ul className="grid grid-cols-6 gap-2">
        {shown.map((badge) => {
          const Icon = BADGE_ICONS[badge.id] ?? Award;
          const isNext = badge.id === next?.id;
          const label = badge.earned
            ? `${badge.name}: earned${badge.earnedAt ? ` on ${badge.earnedAt}` : ""}`
            : `${badge.name}: ${badge.description} (${badge.progress}/${badge.target})`;
          return (
            <li
              key={badge.id}
              title={label}
              aria-label={label}
              className={cn(
                "lp-dash-drill-tile relative flex aspect-square items-center justify-center rounded-xl bg-[#0E1626]",
                badge.earned
                  ? "border border-[#FF4D4D]/60 bg-[#FF4D4D]/10 text-[#FF4D4D]"
                  : isNext
                    ? "border-2 border-dashed border-[#FF4D4D] text-[#F2F5FA] lp-dash-drill-ink"
                    : "border border-[#1F2C42] text-[#5B6C88]",
              )}
            >
              <Icon className={cn("h-5 w-5", !badge.earned && !isNext && "opacity-70")} aria-hidden />
              {badge.earned ? (
                <Check className="absolute bottom-1 right-1 h-3 w-3" aria-hidden />
              ) : isNext ? null : (
                <Lock className="lp-dash-drill-muted absolute bottom-1 right-1 h-3 w-3 text-[#8597B3]" aria-hidden />
              )}
            </li>
          );
        })}
        {overflow > 0 ? (
          <li
            className="lp-dash-drill-tile lp-dash-drill-muted flex aspect-square items-center justify-center rounded-xl border border-[#2A3A55] bg-[#0E1626] text-sm font-bold text-[#8597B3]"
            aria-label={`${overflow} more badges`}
          >
            +{overflow}
          </li>
        ) : null}
      </ul>
      <div className="mt-4 space-y-2">
        {next ? (
          <>
            <p className={cn("lp-dash-drill-muted text-[11px] font-medium text-[#8597B3]", monoClass())}>
              Next: {next.name} · {next.description}
            </p>
            <div className="flex items-center gap-3">
              {segments > 0 ? (
                <div className="flex flex-1 gap-1">
                  {Array.from({ length: segments }, (_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "h-2 flex-1 rounded-sm",
                        i < next.progress ? "bg-[#FF4D4D]" : "lp-dash-progress-track bg-[#1F2C42]",
                      )}
                    />
                  ))}
                </div>
              ) : (
                <div className="lp-dash-progress-track h-2 flex-1 overflow-hidden rounded-sm bg-[#1F2C42]">
                  <div
                    className="h-full rounded-sm bg-[#FF4D4D]"
                    style={{ width: `${(next.progress / next.target) * 100}%` }}
                  />
                </div>
              )}
              <span className={cn("lp-dash-drill-muted text-[11px] tabular-nums text-[#5B6C88]", monoClass())}>
                {next.progress}/{next.target}
              </span>
            </div>
          </>
        ) : (
          <p className={cn("lp-dash-drill-muted text-[11px] font-medium text-[#8597B3]", monoClass())}>
            Every badge earned.
          </p>
        )}
      </div>
    </div>
  );
}

/** Map loaded dashboard data into the screenshot-accurate progress + drill row. */
export function DashboardHtbProgressDrillRow({
  totalProblems,
  solvedCount,
  breakdown,
  attempting,
  streakDays,
  progressAttempts,
  drill,
  drillExerciseBrief,
  badges,
}: {
  totalProblems: number;
  solvedCount: number;
  breakdown: Record<DifficultyKey, DifficultyBucket>;
  attempting: number;
  streakDays: number;
  progressAttempts: number;
  drill: {
    slug: string;
    title: string;
    difficulty: string;
    simulator: string;
    completed: boolean;
  } | null;
  drillExerciseBrief: string | null;
  badges: Badge[];
}) {
  const acceptancePct =
    progressAttempts > 0 ? Math.min(100, Math.round((solvedCount / progressAttempts) * 100)) : 0;

  const mappedTrack = simulatorToDashboardTrack(drill?.simulator ?? "");
  const drillSim = mappedTrack ?? "rag";
  const drillSimulatorLabel = DASHBOARD_TRACK_LABEL[drillSim];
  const diffLabel =
    drill?.difficulty === "E" ? "Easy" : drill?.difficulty === "M" ? "Medium" : drill?.difficulty === "H" ? "Hard" : "Easy";

  const drillTitle = drill?.title ?? "Retrieval Top-K Baseline";
  const drillDescription =
    drillExerciseBrief?.replace(/\s+/g, " ").trim().slice(0, 160) ||
    "Today's curated problem from the hidden set.";
  const drillHref = drill ? routes.exercise(drill.slug) : routes.practiceHub;
  const ctaLabel = drill?.completed ? "Review daily drill" : "Start daily drill";

  return (
    <div className="max-[999px]:rounded-2xl max-[999px]:border max-[999px]:border-[#1F2C42] max-[999px]:bg-[#0B1220] max-[999px]:p-5">
      <div className="grid min-[1000px]:grid-cols-[1.6fr_1fr] gap-5">
        <ProgressCard
          totalProblems={totalProblems}
          solvedCount={solvedCount}
          breakdown={breakdown}
          attempting={attempting}
          streakDays={streakDays}
          acceptancePct={acceptancePct}
        />
        <DailyDrillCard
          drillTitle={drillTitle}
          drillDescription={drillDescription}
          drillHref={drillHref}
          drillSimulatorLabel={drillSimulatorLabel}
          difficultyLabel={diffLabel}
          durationLabel="~8 min"
          ctaLabel={ctaLabel}
          badges={badges}
        />
      </div>
    </div>
  );
}
