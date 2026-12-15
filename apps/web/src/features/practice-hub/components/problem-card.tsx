"use client";

import Link from "next/link";
import { routes } from "@/config/routes";
import { ProblemBadge } from "@/features/practice-hub/components/problem-badge";
import { ProblemBanner } from "@/features/practice-hub/components/problem-banner";
import type { PracticeProblemCard } from "@/features/practice-hub/types";

export function ProblemCard({ problem }: { problem: PracticeProblemCard }) {
  const statusLabel = problem.cleared
    ? "Completed"
    : problem.solveRate != null && problem.solveRate > 0
      ? `${Math.round(problem.solveRate * 100)}% pass rate`
      : "Not started";

  return (
    <article className="lp-practice-hub-card group relative flex h-full min-h-[320px] flex-col rounded-sm bg-platform-card p-2.5 transition-[transform,background-color,border-color] duration-150 hover:-translate-y-0.5 hover:bg-platform-card-hover">
      <Link
        href={routes.exercise(problem.slug)}
        className="absolute inset-0 z-0 rounded-sm"
        aria-label={problem.title}
      />

      <div className="relative z-[1] shrink-0 pointer-events-none">
        <ProblemBanner title={problem.title} variant={problem.bannerVariant} />
        <div className="absolute left-2.5 top-2.5 flex flex-wrap gap-1.5">
          <ProblemBadge tone="mcp">{problem.simulatorLabel}</ProblemBadge>
          <ProblemBadge tone="difficulty">{problem.difficultyLabel}</ProblemBadge>
          {problem.cleared ? <ProblemBadge tone="solved">Solved</ProblemBadge> : null}
        </div>
      </div>

      <div className="relative z-[1] flex min-h-0 flex-1 flex-col gap-3 px-1.5 pb-1 pt-3">
        <div className="min-w-0 pointer-events-none">
          <h2 className="lp-practice-hub-card-title line-clamp-2 font-semibold leading-snug text-platform-text">
            {problem.title}
          </h2>
          <p className="lp-practice-hub-card-meta mt-1.5 line-clamp-2 text-platform-muted">
            {problem.tags.length > 0 ? problem.tags.join(" · ") : problem.simulatorLabel}
          </p>
        </div>

        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <div className="min-w-0 pointer-events-none">
            <p className="lp-practice-hub-card-meta font-medium text-platform-text">{statusLabel}</p>
            {problem.cleared ? (
              <p className="lp-practice-hub-card-meta mt-0.5 text-platform-muted">Review this lab</p>
            ) : null}
          </div>

          <Link
            href={routes.exercise(problem.slug)}
            className="lp-practice-hub-cta pointer-events-auto relative z-[2] inline-flex h-9 shrink-0 items-center justify-center rounded-sm bg-platform-accent px-4 text-sm font-semibold text-platform-accent-on shadow-sm transition-[filter] hover:brightness-110"
          >
            {problem.cleared ? "Review" : "Start"}
          </Link>
        </div>
      </div>
    </article>
  );
}
