"use client";

import { Copy, Pencil } from "lucide-react";
import Link from "next/link";
import { useCallback, useState, type ReactNode } from "react";
import { routes } from "@/config/routes";
import type { ProfileWorkspace } from "@/features/profile/platform/types";
import { cn } from "@/lib/utils";

type ProfileHeaderProps = {
  data: ProfileWorkspace;
  onEdit: () => void;
  onPublish: () => void;
  publishPending?: boolean;
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export function ProfileHeader({ data, onEdit, onPublish, publishPending }: ProfileHeaderProps) {
  const publicHref = data.settings.urlPath;
  const [copied, setCopied] = useState(false);

  const jobTitle = data.accountSettings?.jobTitle?.trim() ?? "";
  const country = data.country?.trim() ?? "";
  const xpRemaining = Math.max(0, data.xpToNext - data.xp);
  const xpPct = data.xpToNext > 0 ? Math.min(100, (data.xp / data.xpToNext) * 100) : 0;

  const onCopyLink = useCallback(async () => {
    if (typeof window === "undefined") return;
    const url = publicHref
      ? `${window.location.origin}${publicHref}`
      : window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }, [publicHref]);

  const metaParts: ReactNode[] = [
    <span key="user" style={{ fontFamily: "var(--font-roboto-mono)" }}>
      @{data.username}
    </span>,
  ];
  if (jobTitle) {
    metaParts.push(<span key="job" className="is-ink">{jobTitle}</span>);
  } else {
    metaParts.push(
      <Link key="job" href={`${routes.dashboardSettings}#career`}>
        Add job title
      </Link>,
    );
  }
  if (country) {
    metaParts.push(<span key="country" className="is-ink">{country}</span>);
  } else {
    metaParts.push(
      <Link key="country" href={`${routes.dashboardSettings}#basic-information`}>
        Add your country
      </Link>,
    );
  }

  return (
    <section className="lp-pf-hero-card" aria-label="Profile header">
      <div className="lp-pf-hero-top">
        <div className="lp-pf-hero-avatar" aria-hidden>
          {data.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={data.avatar} alt="" />
          ) : (
            initials(data.name)
          )}
        </div>

        <div className="lp-pf-hero-main">
          <div className="lp-pf-hero-name-row">
            <h1>{data.name}</h1>
            <span
              className={cn(
                "lp-pf-status",
                data.published ? "is-public" : "is-private",
              )}
            >
              {data.published ? "Public profile" : "Private — only you"}
            </span>
          </div>
          <p className="lp-pf-hero-meta">
            {metaParts.map((part, index) => (
              <span key={index}>
                {index > 0 ? <span aria-hidden> · </span> : null}
                {part}
              </span>
            ))}
          </p>
        </div>

        <div className="lp-pf-hero-actions">
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-platform-border bg-platform-input px-3.5 text-sm font-semibold text-platform-text transition-colors hover:bg-platform-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platform-accent"
          >
            <Pencil className="size-4" strokeWidth={2.25} aria-hidden />
            Edit profile
          </button>
          <button
            type="button"
            onClick={() => void onCopyLink()}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-platform-border bg-platform-input px-3.5 text-sm font-semibold text-platform-text transition-colors hover:bg-platform-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platform-accent"
          >
            <Copy className="size-4" strokeWidth={2.25} aria-hidden />
            {copied ? "Copied" : "Copy link"}
          </button>
          {!data.published ? (
            <button
              type="button"
              disabled={publishPending}
              onClick={onPublish}
              className="inline-flex h-10 items-center rounded-lg bg-platform-accent px-4 text-sm font-bold text-platform-accent-on transition-[opacity,filter] hover:brightness-105 disabled:opacity-60"
            >
              Make public
            </button>
          ) : publicHref ? (
            <Link
              href={publicHref}
              className="inline-flex h-10 items-center rounded-lg bg-platform-accent px-4 text-sm font-bold text-platform-accent-on transition-[filter] hover:brightness-105"
            >
              View public profile
            </Link>
          ) : null}
        </div>
      </div>

      <div className="lp-pf-hero-level-row">
        <p className="lp-pf-hero-level-label">Level {data.level}</p>
        <div className="lp-pf-hero-xp-wrap">
          <p className="text-right text-sm tabular-nums text-platform-muted sm:text-left">
            {data.xp.toLocaleString("en-US")} / {data.xpToNext.toLocaleString("en-US")} XP
            <span className="text-platform-text/85">
              {" "}
              · {xpRemaining.toLocaleString("en-US")} XP to Level {data.level + 1}
            </span>
          </p>
          <div
            className="lp-pf-xp-track mt-1.5"
            role="progressbar"
            aria-valuenow={data.xp}
            aria-valuemin={0}
            aria-valuemax={data.xpToNext}
          >
            <span style={{ width: `${xpPct}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

export type ProfileTabId = "overview" | "badges" | "recognition";

export function ProfileTabs({
  tab,
  onTab,
  badgeCount = 0,
}: {
  tab: ProfileTabId;
  onTab: (t: ProfileTabId) => void;
  badgeCount?: number;
}) {
  return (
    <div className="lp-hub-tabs" role="tablist" aria-label="Profile sections">
      {(
        [
          ["overview", "Overview", null] as const,
          ["badges", "Badges", badgeCount] as const,
          ["recognition", "Recognition", null] as const,
        ]
      ).map(([id, label, count]) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={tab === id}
          className={cn("lp-hub-tab", tab === id && "is-active")}
          onClick={() => onTab(id)}
        >
          {label}
          {typeof count === "number" && count > 0 ? (
            <span className="ml-1 text-[0.85em] font-semibold text-platform-muted">· {count}</span>
          ) : null}
        </button>
      ))}
    </div>
  );
}

export function PlatformCard({
  title,
  hint,
  children,
  className,
  id,
}: {
  title?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn("lp-pf-surface", className)}
    >
      {title ? (
        <div className="lp-pf-card-head">
          <h2>{title}</h2>
          {hint ? <p className="lp-pf-card-hint">{hint}</p> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function ProfileQuickStats({
  rank,
  points,
  grade,
  solves,
  badges,
  latestBadge,
  xpLastYear,
  weeksActive,
}: {
  rank: string;
  points?: number;
  grade: 1 | 2 | 3;
  solves: number;
  badges: number;
  latestBadge?: string;
  xpLastYear: number;
  weeksActive: number;
}) {
  return (
    <dl className="lp-pf-stat-strip lp-pf-stat-strip--main lp-pf-stat-strip--four" aria-label="Profile highlights">
      <div>
        <dt>Rank</dt>
        <dd className="text-base font-semibold">{rank}</dd>
        <p className="lp-pf-stat-sub">
          {points != null ? `${points.toLocaleString("en-US")} points` : "—"}
          <span> · Grade {grade} of 3</span>
        </p>
      </div>
      <div>
        <dt>Labs solved</dt>
        <dd>{solves.toLocaleString("en-US")}</dd>
        <p className="lp-pf-stat-sub">of 50 labs</p>
      </div>
      <div>
        <dt>Badges</dt>
        <dd>{badges}</dd>
        <p className="lp-pf-stat-sub">{latestBadge ? `Latest: ${latestBadge}` : "of 12"}</p>
      </div>
      <div>
        <dt>XP, last 12 months</dt>
        <dd>{xpLastYear.toLocaleString("en-US")}</dd>
        <p className="lp-pf-stat-sub">
          {weeksActive} active week{weeksActive === 1 ? "" : "s"}
        </p>
      </div>
    </dl>
  );
}

export function GhostAddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="mt-3 inline-flex items-center gap-2 rounded border border-dashed border-platform-border px-4 py-2 text-sm font-semibold text-platform-muted transition-colors duration-150 hover:border-platform-muted hover:text-platform-text"
    >
      <span className="text-platform-accent" aria-hidden>
        +
      </span>
      {label}
    </button>
  );
}