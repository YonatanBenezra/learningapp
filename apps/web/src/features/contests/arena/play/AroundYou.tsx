import Link from "next/link";
import { routes } from "@/config/routes";
import type { AroundYouRow } from "@/features/contests/arena/lib/play-types";
import { cn } from "@/lib/utils";

export function AroundYou({
  rows,
  contestSlug,
  embedded,
}: {
  rows: AroundYouRow[];
  contestSlug: string;
  embedded?: boolean;
}) {
  const youIdx = rows.findIndex((r) => r.isYou);
  const ahead = youIdx > 0 ? rows[youIdx - 1] : null;
  const you = youIdx >= 0 ? rows[youIdx] : null;
  const hint =
    ahead && you
      ? `+${(ahead.score - you.score + 1).toLocaleString()} pts to pass ${ahead.name}`
      : null;

  return (
    <section
      className={cn(
        "overflow-hidden bg-[var(--ap-surface)]",
        !embedded && "rounded-sm border border-[var(--ap-border-strong)]",
      )}
    >
      {embedded ? null : (
        <div className="flex h-12 items-center justify-between gap-2 px-5">
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ap-text-muted)]">
            Around you
          </h2>
          <Link
            href={routes.contestScoreboard(contestSlug)}
            className="text-xs text-[var(--ap-text-muted)] transition-colors hover:text-[var(--ap-text-secondary)]"
          >
            Scoreboard →
          </Link>
        </div>
      )}
      <ul>
        {rows.length === 0 ? (
          <li className="border-t border-[var(--ap-border-strong)] px-5 py-8 text-center text-sm text-[var(--ap-text-muted)]">
            Join and climb the board to see operators near your rank.
          </li>
        ) : null}
        {rows.map((row) => (
          <li
            key={row.rank}
            className={cn(
              "relative flex h-11 items-center gap-3 border-t border-[var(--ap-border-strong)] px-5",
              row.isYou && "bg-[color-mix(in_srgb,var(--ap-accent)_6%,transparent)]",
            )}
          >
            {row.isYou ? (
              <span
                className="absolute top-2 bottom-2 left-0 w-0.5 bg-[color-mix(in_srgb,var(--ap-accent)_70%,transparent)]"
                aria-hidden
              />
            ) : null}
            <span
              className={cn(
                "w-7 font-mono text-sm tabular-nums",
                row.isYou ? "text-[var(--ap-accent)]" : "text-[var(--ap-text-muted)]",
              )}
            >
              {row.rank}
            </span>
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[var(--ap-surface-elevated)] text-[10px] font-medium text-[var(--ap-text-secondary)]">
              {row.name.slice(0, 2).toUpperCase()}
            </span>
            <span className="flex min-w-0 flex-1 items-center gap-2 truncate text-sm text-[var(--ap-text-secondary)]">
              {row.name}
              {row.isYou ? (
                <span className="shrink-0 rounded border border-[color-mix(in_srgb,var(--ap-accent)_40%,transparent)] px-1.5 py-0.5 text-[9px] font-semibold uppercase text-[var(--ap-accent)]">
                  You
                </span>
              ) : null}
            </span>
            <span
              className={cn(
                "font-mono text-sm tabular-nums",
                row.isYou ? "text-[var(--ap-accent)]" : "text-[var(--ap-text-secondary)]",
              )}
            >
              {row.score.toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
      {hint ? (
        <p className="border-t border-[var(--ap-border-strong)] py-2.5 text-center text-xs text-[var(--ap-text-muted)]">
          {hint}
        </p>
      ) : null}
    </section>
  );
}