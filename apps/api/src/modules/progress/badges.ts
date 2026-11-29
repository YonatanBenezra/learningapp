import { addCalendarDays, calendarDateKey } from './calendar';
import { computeStreak } from './streak';

/**
 * Badges are worked out from what the learner has done, never stored: the
 * dashboard and the profile read the same list, so they always agree.
 */
type SolvedRow = {
  slug: string;
  simulator: string;
  difficulty: string;
  /** When this exercise was first passed. */
  at: Date;
  /** That day in the learner's time zone (YYYY-MM-DD). */
  day: string;
};

type BadgeRule =
  | {
      kind: 'solves';
      id: string;
      name: string;
      description: string;
      target: number;
      counts?: (row: SolvedRow) => boolean;
    }
  | {
      kind: 'streak';
      id: string;
      name: string;
      description: string;
      target: number;
    };

const isSimulator = (simulator: string) => (row: SolvedRow) =>
  row.simulator === simulator;

/** In the order a learner usually meets them. */
export const BADGE_RULES: readonly BadgeRule[] = [
  {
    kind: 'solves',
    id: 'first-solve',
    name: 'First solve',
    description: 'Pass your first problem on the hidden set.',
    target: 1,
  },
  {
    kind: 'solves',
    id: 'rag-first',
    name: 'Retriever',
    description: 'Solve a RAG problem.',
    target: 1,
    counts: isSimulator('rag'),
  },
  {
    kind: 'solves',
    id: 'guard-first',
    name: 'Gatekeeper',
    description: 'Solve a Guardrails problem.',
    target: 1,
    counts: isSimulator('guardrails'),
  },
  {
    kind: 'streak',
    id: 'streak-3',
    name: 'Three-day streak',
    description: 'Pass a problem three days in a row.',
    target: 3,
  },
  {
    kind: 'solves',
    id: 'solves-5',
    name: 'Five solved',
    description: 'Solve 5 problems.',
    target: 5,
  },
  {
    kind: 'solves',
    id: 'hard-first',
    name: 'Hard target',
    description: 'Solve a Hard problem.',
    target: 1,
    counts: (row) => row.difficulty === 'H',
  },
  {
    kind: 'solves',
    id: 'agent-first',
    name: 'Agent handler',
    description: 'Solve an agent lab.',
    target: 1,
    counts: isSimulator('agent'),
  },
  {
    kind: 'solves',
    id: 'solves-10',
    name: 'Ten solved',
    description: 'Solve 10 problems.',
    target: 10,
  },
  {
    kind: 'streak',
    id: 'streak-7',
    name: 'Week-long streak',
    description: 'Pass a problem seven days in a row.',
    target: 7,
  },
  {
    kind: 'solves',
    id: 'rag-10',
    name: 'RAG specialist',
    description: 'Solve 10 RAG problems.',
    target: 10,
    counts: isSimulator('rag'),
  },
  {
    kind: 'solves',
    id: 'guard-10',
    name: 'Guardrails specialist',
    description: 'Solve 10 Guardrails problems.',
    target: 10,
    counts: isSimulator('guardrails'),
  },
  {
    kind: 'solves',
    id: 'solves-25',
    name: 'Twenty-five solved',
    description: 'Solve 25 problems.',
    target: 25,
  },
];

export type BadgeView = {
  id: string;
  name: string;
  description: string;
  category: 'labs';
  target: number;
  /** Toward the target, never above it. */
  progress: number;
  earned: boolean;
  /** The day it was earned (YYYY-MM-DD, the learner's time zone). */
  earnedAt?: string;
};

/** The first day a run of `target` days in a row was complete, if any. */
function streakReachedOn(days: string[], target: number): string | null {
  const unique = [...new Set(days)].sort();
  let run = 0;
  for (let index = 0; index < unique.length; index += 1) {
    run =
      index > 0 && unique[index] === addCalendarDays(unique[index - 1], 1)
        ? run + 1
        : 1;
    if (run >= target) {
      return unique[index];
    }
  }
  return null;
}

export function badgesFromPasses(input: {
  /** Every pass, on any exercise. */
  passes: { slug: string; at: Date }[];
  /** The live catalogue: only these count as solved, as everywhere else. */
  published: Map<string, { simulator: string; difficulty: string }>;
  timeZone: string;
  now?: Date;
}): BadgeView[] {
  const now = input.now ?? new Date();
  const firstPass = new Map<string, Date>();
  for (const pass of input.passes) {
    if (!input.published.has(pass.slug)) {
      continue;
    }
    const seen = firstPass.get(pass.slug);
    if (!seen || pass.at < seen) {
      firstPass.set(pass.slug, pass.at);
    }
  }
  const solved: SolvedRow[] = [...firstPass.entries()]
    .map(([slug, at]) => {
      const info = input.published.get(slug)!;
      return {
        slug,
        simulator: info.simulator,
        difficulty: info.difficulty,
        at,
        day: calendarDateKey(at, input.timeZone),
      };
    })
    .sort((left, right) => left.at.getTime() - right.at.getTime());

  // Streak days count every pass, as the dashboard streak does.
  const passDays = input.passes.map((pass) =>
    calendarDateKey(pass.at, input.timeZone),
  );
  const streak = computeStreak(passDays, calendarDateKey(now, input.timeZone));

  return BADGE_RULES.map((rule) => {
    const base = {
      id: rule.id,
      name: rule.name,
      description: rule.description,
      category: 'labs' as const,
      target: rule.target,
    };
    if (rule.kind === 'streak') {
      const reached = streakReachedOn(passDays, rule.target);
      return reached
        ? { ...base, progress: rule.target, earned: true, earnedAt: reached }
        : {
            ...base,
            progress: Math.min(streak.current, rule.target),
            earned: false,
          };
    }
    const rows = rule.counts ? solved.filter(rule.counts) : solved;
    const reached = rows[rule.target - 1];
    return reached
      ? { ...base, progress: rule.target, earned: true, earnedAt: reached.day }
      : { ...base, progress: rows.length, earned: false };
  });
}
