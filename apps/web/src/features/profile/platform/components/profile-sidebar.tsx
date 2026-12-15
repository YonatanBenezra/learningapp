"use client";

import { Flame } from "lucide-react";
import Link from "next/link";
import { BadgeCategoryIcon } from "@/features/profile/platform/components/badges-grid";
import { ProfileCompletionCard } from "@/features/profile/platform/components/profile-completion-card";
import { routes } from "@/config/routes";
import { LEADERBOARD_NEXT_GOAL } from "@/features/leaderboard/leaderboard-figma-catalog";
import type { ProfileBadge, ProfileWorkspace } from "@/features/profile/platform/types";
import type { AddItemKind } from "@/features/profile/platform/types";

type ProfileSidebarProps = {
  data: ProfileWorkspace;
  weeklyPct: number;
  onAdd: (kind: AddItemKind) => void;
  onViewBadges: () => void;
};

function formatBadgeDate(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function RecentBadge({ badge }: { badge: ProfileBadge }) {
  return (
    <div className="lp-pf-recent-badge">
      <span className="lp-pf-recent-badge-icon" aria-hidden>
        <BadgeCategoryIcon category={badge.category} className="size-4 text-platform-accent" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-platform-text">{badge.name}</p>
        {badge.earnedAt ? (
          <p className="text-xs text-platform-muted">{formatBadgeDate(badge.earnedAt)}</p>
        ) : null}
      </div>
    </div>
  );
}

const TEN_SOLVED_GOAL = 10;

export function ProfileSidebar({ data, weeklyPct, onAdd, onViewBadges }: ProfileSidebarProps) {
  const recent = [...data.badges]
    .sort((a, b) => (b.earnedAt ?? "").localeCompare(a.earnedAt ?? ""))
    .slice(0, 3);

  const badgeProgress = Math.min(TEN_SOLVED_GOAL, data.solves);
  const badgePct = (badgeProgress / TEN_SOLVED_GOAL) * 100;

  return (
    <aside className="flex flex-col gap-4">
      <section className="lp-pf-widget">
        <h3 className="lp-pf-nextup-label">Next up</h3>
        <p className="text-sm font-semibold text-platform-text">Badge: Ten solved</p>
        <p className="mt-0.5 text-xs text-platform-muted">
          {badgeProgress} / {TEN_SOLVED_GOAL}
        </p>
        <div
          className="lp-pf-completion-track mt-2"
          role="progressbar"
          aria-valuenow={badgeProgress}
          aria-valuemin={0}
          aria-valuemax={TEN_SOLVED_GOAL}
        >
          <span style={{ width: `${badgePct}%` }} />
        </div>

        <div className="mt-5 flex items-center gap-2 border-t border-platform-border pt-4">
          <Flame className="size-6 text-platform-accent" aria-hidden />
          <div>
            <p className="text-xs font-semibold text-platform-muted">This week&apos;s streak</p>
            <p className="text-sm font-semibold tabular-nums text-platform-text">
              {data.weeklyXp.toLocaleString("en-US")} / {data.weeklyGoal.toLocaleString("en-US")} XP
            </p>
          </div>
        </div>
        <div
          className="lp-pf-completion-track mt-2"
          role="progressbar"
          aria-valuenow={data.weeklyXp}
          aria-valuemin={0}
          aria-valuemax={data.weeklyGoal}
        >
          <span style={{ width: `${weeklyPct}%` }} />
        </div>

        <div className="mt-5 border-t border-platform-border pt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-platform-muted">
            Suggested lab
          </p>
          <h4 className="mt-1 text-base font-semibold leading-snug text-platform-text">
            {LEADERBOARD_NEXT_GOAL.title}
          </h4>
          <Link href={routes.exercise(LEADERBOARD_NEXT_GOAL.slug)} className="lp-pf-primary-link mt-3">
            Start lab
          </Link>
        </div>
      </section>

      <ProfileCompletionCard data={data} onAdd={(kind) => onAdd(kind)} />

      {recent.length > 0 ? (
        <section className="lp-pf-widget">
          <div className="lp-pf-widget-head">
            <h3>Recent badges</h3>
            <button type="button" className="lp-pf-text-btn" onClick={onViewBadges}>
              View all {data.badges.length}
            </button>
          </div>
          <div className="space-y-2">
            {recent.map((b) => (
              <RecentBadge key={b.id} badge={b} />
            ))}
          </div>
        </section>
      ) : null}
    </aside>
  );
}