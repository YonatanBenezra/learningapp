"use client";

import Link from "next/link";
import { routes } from "@/config/routes";
import { ProblemBadge } from "@/features/practice-hub/components/problem-badge";
import type { PracticeProblemCard } from "@/features/practice-hub/types";
import { cn } from "@/lib/utils";

function statusLabel(problem: PracticeProblemCard): string {
  if (problem.cleared) {
    return "Completed";
  }
  if (problem.solveRate != null && problem.solveRate > 0) {
    return `${Math.round(problem.solveRate * 100)}% pass rate`;
  }
  return "Not started";
}

export function ProblemTable({ problems }: { problems: PracticeProblemCard[] }) {
  if (problems.length === 0) {
    return (
      <p className="py-16 text-center text-sm tracking-[0.14px] text-platform-muted">
        No problems in this tab. Try another filter or clear your search.
      </p>
    );
  }

  return (
    <section className="lp-practice-hub-table-wrap mt-6" aria-label="Practice problems">
      <table className="lp-practice-hub-table w-full border-collapse text-left text-sm">
        <thead>
          <tr>
            <th scope="col">Lab</th>
            <th scope="col" className="hidden md:table-cell">
              Type
            </th>
            <th scope="col">Difficulty</th>
            <th scope="col" className="hidden sm:table-cell">
              Status
            </th>
            <th scope="col" className="lp-practice-hub-table-action">
              <span className="sr-only">Action</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {problems.map((problem) => (
            <tr
              key={problem.slug}
              className={cn(problem.cleared && "lp-practice-hub-table-row--cleared")}
            >
              <td data-label="Lab">
                <Link
                  href={routes.exercise(problem.slug)}
                  className="lp-practice-hub-table-title font-semibold text-platform-text hover:text-platform-accent"
                >
                  {problem.title}
                </Link>
                {problem.tags.length > 0 ? (
                  <p className="lp-practice-hub-card-meta mt-1 line-clamp-1 text-platform-muted">
                    {problem.tags.join(" · ")}
                  </p>
                ) : null}
              </td>
              <td data-label="Type" className="hidden md:table-cell">
                <ProblemBadge tone="mcp">{problem.simulatorLabel}</ProblemBadge>
              </td>
              <td data-label="Difficulty">
                <ProblemBadge tone="difficulty">{problem.difficultyLabel}</ProblemBadge>
              </td>
              <td data-label="Status" className="hidden sm:table-cell">
                <span className="lp-practice-hub-card-meta font-medium text-platform-text">
                  {statusLabel(problem)}
                </span>
              </td>
              <td className="lp-practice-hub-table-action" data-label="Action">
                <Link
                  href={routes.exercise(problem.slug)}
                  className="lp-practice-hub-cta inline-flex h-9 shrink-0 items-center justify-center rounded-sm bg-platform-accent px-4 text-sm font-semibold text-platform-accent-on shadow-sm transition-[filter] hover:brightness-110"
                >
                  {problem.cleared ? "Review" : "Start"}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}