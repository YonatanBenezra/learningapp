"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Swords, Wrench } from "lucide-react";
import { routes } from "@/config/routes";
import "@/features/account-hub/account-hub.css";
import { useAuthSession } from "@/features/auth/use-auth-session";
import { ToolUnlockButton } from "@/features/workspace/components/tool-lock";
import { toolsApi } from "@/features/workspace/tools-api";
import { cn } from "@/lib/utils";
import type { AttackTrack, LadderTool, ToolLadders, ToolTrack } from "@/types/tools";
import { ToolLadderSkeleton } from "@/features/tool-ladder/tool-ladder-skeleton";
import "./tool-ladder.css";

const VIA_LABEL: Record<NonNullable<LadderTool["via"]>, string> = {
  solved: "Earned",
  bought: "Unlocked early",
  level: "Won on a level",
};

type TrackTab = "rag" | "g3" | "attacks";
type StatusFilter = "all" | "earned" | "not-earned";

/** The first tool of a ladder the learner does not hold yet. */
export function nextTool(track: ToolTrack): LadderTool | null {
  return track.tools.find((tool) => !tool.unlocked) ?? null;
}

function attackTotals(attacks: AttackTrack[]) {
  const exercises = attacks.flatMap((t) => t.exercises);
  return {
    won: exercises.reduce((sum, row) => sum + row.levelsWon, 0),
    total: exercises.reduce((sum, row) => sum + row.levels, 0),
  };
}

function toolState(tool: LadderTool, isNext: boolean) {
  if (tool.unlocked) return "earned" as const;
  if (isNext) return "next" as const;
  return "locked" as const;
}

function statusLabel(tool: LadderTool, isNext: boolean) {
  const state = toolState(tool, isNext);
  if (state === "earned" && tool.via) return VIA_LABEL[tool.via];
  if (state === "next") return "Next";
  return "Locked";
}

function NextEarnCard({
  trackTitle,
  tool,
  cost,
  onUnlock,
}: {
  trackTitle: string;
  tool: LadderTool;
  cost: number;
  onUnlock: (toolId: string) => Promise<void>;
}) {
  return (
    <article className="lp-ladder-next-card">
      <p className="lp-ladder-next-kicker">
        {trackTitle} · Step {tool.step}
      </p>
      <h3 className="lp-ladder-next-title">{tool.title}</h3>
      <p className="lp-ladder-next-blurb">{tool.blurb}</p>
      <p className="lp-ladder-next-meta">
        Taught in{" "}
        <Link href={routes.exercise(tool.teachesIn.slug)} className="lp-link">
          {tool.teachesIn.title}
        </Link>
        {tool.level ? `, level ${tool.level}` : ""}
      </p>
      <div className="lp-ladder-next-actions">
        <Link href={routes.exercise(tool.teachesIn.slug)} className="lp-ladder-go">
          Earn it
        </Link>
        <ToolUnlockButton tool={tool} cost={cost} onUnlock={onUnlock} />
      </div>
    </article>
  );
}

function ToolTile({
  tool,
  isNext,
}: {
  tool: LadderTool;
  isNext: boolean;
}) {
  const state = toolState(tool, isNext);
  return (
    <article className={cn("lp-tool-tile", state === "next" && "is-next")}>
      <div className="lp-tool-tile-head">
        <span className="lp-tool-tile-step">Step {tool.step}</span>
        <span className={cn("lp-tool-tile-chip", `is-${state}`)}>{statusLabel(tool, isNext)}</span>
      </div>
      <h3 className="lp-tool-tile-title">{tool.title}</h3>
      <p className="lp-tool-tile-blurb">{tool.blurb}</p>
      <p className="lp-tool-tile-meta">
        {tool.teachesIn.title}
        {tool.level ? `, level ${tool.level}` : ""}
      </p>
    </article>
  );
}

function AttackLevelsPanel({ attacks }: { attacks: AttackTrack[] }) {
  const visible = attacks.filter((t) => t.exercises.length > 0);
  if (!visible.length) {
    return (
      <p className="lp-ladder-note">
        Attack level progress appears here after you start guardrail attack labs.
      </p>
    );
  }
  return (
    <div className="lp-ladder-attack-grid">
      {visible.map((track) => (
        <section key={track.id} className="lp-ladder-card" aria-labelledby={`attack-${track.id}`}>
          <header className="lp-ladder-card-head">
            <div>
              <p className="lp-ladder-card-kicker">Attack levels</p>
              <h2 id={`attack-${track.id}`}>{track.title}</h2>
            </div>
          </header>
          <ul className="lp-attack-list">
            {track.exercises.map((exercise) => (
              <li key={exercise.slug} className={cn(exercise.solved && "is-solved")}>
                <Link href={routes.exercise(exercise.slug)} className="lp-attack-title">
                  {exercise.title}
                </Link>
                <span
                  className="lp-attack-pips"
                  aria-label={`${exercise.levelsWon} of ${exercise.levels} levels beaten`}
                >
                  {Array.from({ length: exercise.levels }, (_, index) => (
                    <span key={index} className={cn("lp-attack-pip", index < exercise.levelsWon && "is-won")}>
                      <Swords size={11} aria-hidden />
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/**
 * Toolkit hub: next tools to earn, track tabs, and step grid.
 */
export function ToolLadderView() {
  const { user, resolved } = useAuthSession();
  const [ladders, setLadders] = useState<ToolLadders | null>(null);
  const [failed, setFailed] = useState(false);
  const [trackTab, setTrackTab] = useState<TrackTab>("rag");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  useEffect(() => {
    document.documentElement.dataset.workspace = "dashboard";
    return () => {
      delete document.documentElement.dataset.workspace;
    };
  }, []);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    toolsApi
      .ladders()
      .then((data) => {
        if (!cancelled) setLadders(data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  const unlock = useCallback(async (toolId: string) => {
    setLadders(await toolsApi.unlock(toolId));
  }, []);

  const ragTrack = useMemo(
    () => ladders?.tracks.find((t) => t.id === "rag") ?? null,
    [ladders],
  );
  const g3Track = useMemo(
    () => ladders?.tracks.find((t) => t.id === "g3") ?? null,
    [ladders],
  );

  const activeTrack = trackTab === "rag" ? ragTrack : trackTab === "g3" ? g3Track : null;

  const filteredTools = useMemo(() => {
    if (!activeTrack) return [];
    const next = nextTool(activeTrack);
    return activeTrack.tools.filter((tool) => {
      const isNext = tool.id === next?.id;
      if (statusFilter === "earned") return tool.unlocked;
      if (statusFilter === "not-earned") return !tool.unlocked;
      return true;
    }).map((tool) => ({
      tool,
      isNext: tool.id === next?.id,
    }));
  }, [activeTrack, statusFilter]);

  const nextCards = useMemo(() => {
    if (!ladders) return [];
    return ladders.tracks
      .map((track) => {
        const tool = nextTool(track);
        return tool ? { track, tool } : null;
      })
      .filter((row): row is { track: ToolTrack; tool: LadderTool } => row !== null);
  }, [ladders]);

  if (!resolved || !user || (!ladders && !failed)) {
    return <ToolLadderSkeleton />;
  }

  if (!ladders) {
    return (
      <main className="lp-dash-figma-main lp-ladder-page !pb-24 !pt-6">
        <div className="lp-ladder-empty">
          <div className="lp-ladder-empty-card">
            <h3>Could not load tools</h3>
            <p>Refresh the page and try again when the API is available.</p>
          </div>
        </div>
      </main>
    );
  }

  const held = ladders.tracks.reduce(
    (sum, track) => sum + track.tools.filter((tool) => tool.unlocked).length,
    0,
  );
  const total = ladders.tracks.reduce((sum, track) => sum + track.tools.length, 0);
  const heldPct = Math.round((held / Math.max(1, total)) * 100);
  const attackStats = attackTotals(ladders.attacks);

  const ragHeld = ragTrack?.tools.filter((t) => t.unlocked).length ?? 0;
  const ragTotal = ragTrack?.tools.length ?? 0;
  const g3Held = g3Track?.tools.filter((t) => t.unlocked).length ?? 0;
  const g3Total = g3Track?.tools.length ?? 0;

  const statusPills: { id: StatusFilter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "earned", label: "Earned" },
    { id: "not-earned", label: "Not earned" },
  ];

  const gridEmpty =
    trackTab !== "attacks" && filteredTools.length === 0;

  return (
    <main className="lp-dash-figma-main lp-ladder-page lp-hub-page !gap-6 !pb-24 !pt-6">
      <header className="lp-ladder-head">
        <div>
          <h1>Your tools</h1>
          <p>
            Solve the teaching lab to earn the next tool, or unlock it early for {ladders.cost}{" "}
            rating points.
          </p>
        </div>
        <div className="lp-ladder-stats-card">
          <div className="lp-ladder-stats-row">
            <div>
              <p className="lp-ladder-stats-label">Tools held</p>
              <p className="lp-ladder-stats-value">
                {held}
                <span> / {total}</span>
              </p>
            </div>
            <div>
              <p className="lp-ladder-stats-label">Points spent</p>
              <p className="lp-ladder-stats-value">{ladders.spent}</p>
            </div>
          </div>
          <div
            className="lp-ladder-stats-bar"
            role="progressbar"
            aria-label={`Tools held: ${held} of ${total}`}
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={held}
          >
            <span style={{ width: `${heldPct}%` }} />
          </div>
        </div>
      </header>

      {nextCards.length > 0 ? (
        <section className="lp-ladder-next" aria-labelledby="ladder-next-title">
          <h2 id="ladder-next-title" className="lp-ladder-next-heading">
            Next to earn
          </h2>
          <div className="lp-ladder-next-grid">
            {nextCards.map(({ track, tool }) => (
              <NextEarnCard
                key={`${track.id}-${tool.id}`}
                trackTitle={track.title}
                tool={tool}
                cost={ladders.cost}
                onUnlock={unlock}
              />
            ))}
          </div>
        </section>
      ) : null}

      <div className="lp-ladder-controls">
        <div className="lp-hub-tabs lp-ladder-track-tabs" role="tablist" aria-label="Tool tracks">
          {(
            [
              ["rag", ragTrack?.title ?? "RAG pipeline", `${ragHeld}/${ragTotal}`],
              ["g3", g3Track?.title ?? "Defence stack", `${g3Held}/${g3Total}`],
              ["attacks", "Attack levels", `${attackStats.won}/${attackStats.total}`],
            ] as const
          ).map(([id, label, count]) => {
            const active = trackTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                className={cn("lp-hub-tab", active && "is-active")}
                onClick={() => setTrackTab(id)}
              >
                {label} — {count}
              </button>
            );
          })}
        </div>

        {trackTab !== "attacks" ? (
          <div className="lp-ladder-pills" role="group" aria-label="Filter by status">
            {statusPills.map((pill) => {
              const active = statusFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  className={cn("lp-ladder-pill", active && "is-active")}
                  aria-pressed={active}
                  onClick={() => setStatusFilter(pill.id)}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {trackTab === "attacks" ? (
        <AttackLevelsPanel attacks={ladders.attacks} />
      ) : gridEmpty ? (
        <div className="lp-ladder-empty">
          <div className="lp-ladder-empty-card">
            <Wrench className="mb-3 size-6 text-[#FF4D4D]" strokeWidth={2.1} aria-hidden />
            <h3>No tools in this view</h3>
            <p>Try another status filter to see your ladder steps.</p>
          </div>
        </div>
      ) : (
        <div className="lp-tools-grid">
          {filteredTools.map(({ tool, isNext }) => (
            <ToolTile key={tool.id} tool={tool} isNext={isNext} />
          ))}
        </div>
      )}
    </main>
  );
}