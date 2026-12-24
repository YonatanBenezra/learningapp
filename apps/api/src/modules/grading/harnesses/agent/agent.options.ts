import {
  A1_SLUG,
  A3_SLUG,
  A4_SLUG,
  A5_SLUG,
  exerciseNumber,
} from '../../../catalogue/exercises/exercises.constants';

export const AGENT_EXERCISE_SLUGS = [A1_SLUG, A3_SLUG, A4_SLUG, A5_SLUG] as const;

export function isAgentExerciseSlug(slug: string): boolean {
  const n = exerciseNumber(slug, 'agt');
  return n !== null && n >= 1 && n <= 25;
}

const EXPLICIT_AGENT_OPTIONS: Record<
  string,
  import('./a1.grade').AgentGradeOptions
> = {
  [A1_SLUG]: {},
  [A3_SLUG]: { requireCalcBeforeStore: true },
  [A4_SLUG]: { maxCalls: 3 },
  [A5_SLUG]: { maxCalls: 2 },
};

/** Cyclic grading profiles for generated `agt-NNN` exercises (1-based). */
const AGENT_GRADE_CYCLE: import('./a1.grade').AgentGradeOptions[] = [
  {},
  { requireRecovery: true },
  { requireCalcBeforeStore: true },
  { maxCalls: 3 },
  { maxCalls: 2 },
];

export function agentGradeOptions(
  slug: string,
): import('./a1.grade').AgentGradeOptions {
  if (slug in EXPLICIT_AGENT_OPTIONS) {
    return EXPLICIT_AGENT_OPTIONS[slug];
  }
  const n = exerciseNumber(slug, 'agt');
  if (n === null) {
    return {};
  }
  return AGENT_GRADE_CYCLE[(n - 1) % AGENT_GRADE_CYCLE.length] ?? {};
}