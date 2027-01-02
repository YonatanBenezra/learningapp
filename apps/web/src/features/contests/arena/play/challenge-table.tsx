"use client";

import { Check, ChevronDown, Frown, Search } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useMemo, useState, type CSSProperties } from "react";
import { ARENA_CATEGORIES } from "@/features/contests/arena/lib/categories";
import { HTB_DIFFICULTY } from "@/features/contests/arena/play/htb-tokens";
import type { PlayBoardChallenge } from "@/features/contests/arena/lib/play-types";
import { cn } from "@/lib/utils";
import { filterAndSortChallenges } from "./ChallengeGrid";
import type { PlayFilterState } from "./FilterSidebar";

function difficultyLabel(d: string) {
  return d.toLowerCase();
}

function DifficultyPill({ difficulty }: { difficulty: string }) {
  const key = difficulty.charAt(0).toUpperCase() + difficulty.slice(1).toLowerCase();
  const tone = HTB_DIFFICULTY[key as keyof typeof HTB_DIFFICULTY] ?? HTB_DIFFICULTY.Medium;
  return (
    <span
      className="ap-difficulty-pill"
      style={
        {
          "--ap-diff-color": tone.color,
          "--ap-diff-bg": tone.bg,
        } as CSSProperties
      }
    >
      {difficultyLabel(difficulty)}
    </span>
  );
}

function ChallengeRow({
  challenge,
  active,
  onSelect,
}: {
  challenge: PlayBoardChallenge;
  active: boolean;
  onSelect: () => void;
}) {
  const solved = challenge.variant === "solved";
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "ap-challenge-row hover:cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ap-accent)]/40 focus-visible:ring-inset",
        active && "is-active",
      )}
    >
      <span className="ap-challenge-row__title">
        {solved ? (
          <Check className="size-3.5 shrink-0 text-[var(--ap-accent)]" aria-hidden />
        ) : null}
        <span className="truncate">{challenge.title}</span>
        {!solved && challenge.solves > 0 ? (
          <span className="ap-challenge-row__meta">{challenge.solves} solves</span>
        ) : null}
        {solved ? (
          <span className="ap-challenge-row__meta">
            {challenge.solveTime ? `Solved in ${challenge.solveTime}` : "Solved"}
          </span>
        ) : null}
      </span>
      <span
        className={cn("ap-challenge-row__points", solved && "is-solved")}
      >
        {challenge.currentPoints}
      </span>
      <DifficultyPill difficulty={challenge.difficulty} />
      <span className="ap-challenge-row__status">
        {solved ? "Captured" : challenge.variant === "attempted" ? "In progress" : "Not started"}
      </span>
    </button>
  );
}

function TableSection({
  kind,
  title,
  challenges,
  activeId,
  onSelect,
}: {
  kind: "unsolved" | "solved";
  title: string;
  challenges: PlayBoardChallenge[];
  activeId: string | null;
  onSelect: (id: string) => void;
}) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(true);
  return (
    <section className="mt-7 first:mt-0">
      <div className="flex h-9 items-end gap-3">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={cn(
            "ap-section-tab",
            kind === "unsolved" ? "is-unsolved" : "is-solved",
          )}
          aria-expanded={open}
        >
          {kind}
          <ChevronDown
            className={cn("size-3.5 transition-transform", open && "rotate-180")}
            aria-hidden
          />
        </button>
        <p className="ap-section-head">{title}</p>
      </div>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            key="body"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.22 }}
            className="ap-section-panel"
          >
            {challenges.length > 0 ? (
              <div className="ap-challenge-head" aria-hidden>
                <span>Challenge</span>
                <span>Pts</span>
                <span>Level</span>
                <span>Status</span>
              </div>
            ) : null}
            {challenges.length === 0 && kind === "solved" ? (
              <div className="ap-empty-state flex h-[180px] flex-col items-center justify-center gap-2 text-center">
                <Frown className="size-6" aria-hidden />
                <p className="text-sm">No challenges solved yet.</p>
                <p className="text-sm">Open a scenario from the list above.</p>
              </div>
            ) : null}
            {challenges.map((ch) => (
              <ChallengeRow
                key={ch.id}
                challenge={ch}
                active={activeId === ch.id}
                onSelect={() => onSelect(ch.id)}
              />
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}

export function ChallengeBoardTable({
  board,
  filters,
  onFiltersChange,
  activeId,
  onSelect,
}: {
  board: PlayBoardChallenge[];
  filters: PlayFilterState;
  onFiltersChange: (f: PlayFilterState) => void;
  activeId: string | null;
  onSelect: (id: string) => void;
}) {
  const filtered = useMemo(() => filterAndSortChallenges(board, filters), [board, filters]);
  const unsolved = filtered.filter((c) => c.variant !== "solved");
  const solved = filtered.filter((c) => c.variant === "solved");

  const sectionTitle =
    filters.category === "all"
      ? `${filtered.length} challenges`
      : `${filtered.length} ${ARENA_CATEGORIES[filters.category].name} challenges`.toUpperCase();

  return (
    <div className="min-w-0 lg:mt-1">
      <label className="ap-search">
        <Search
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2"
          aria-hidden
        />
        <input
          type="search"
          value={filters.query}
          onChange={(e) => onFiltersChange({ ...filters, query: e.target.value })}
          placeholder="Search challenges by name or category"
        />
      </label>

      <TableSection
        kind="unsolved"
        title={sectionTitle}
        challenges={unsolved}
        activeId={activeId}
        onSelect={onSelect}
      />
      <TableSection
        kind="solved"
        title={`${solved.length} solved`}
        challenges={solved}
        activeId={activeId}
        onSelect={onSelect}
      />
    </div>
  );
}
