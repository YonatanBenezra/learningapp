export type ProgressItem = {
  attemptId: string;
  exerciseSlug: string;
  title: string;
  status: string;
  startedAt: string;
  runId: string | null;
  verdict: string | null;
};

export type SkillScore = {
  slug: string;
  name: string;
  /** Decayed by recency — the value to display. */
  score: number;
  /** Score as grading stored it, before decay. */
  rawScore: number;
  daysSincePractice: number | null;
  /** True once the surface should explain the gap. */
  stale: boolean;
};

export type Streak = {
  current: number;
  longest: number;
  timezone: string;
  today: string;
  lastQualifiedDate: string | null;
};

export type DailyDrill = {
  date: string;
  slug: string;
  title: string;
  difficulty: string;
  simulator: string;
  completed: boolean;
};

/** Worked out from activity on the API; the profile shows the earned ones. */
export type Badge = {
  id: string;
  name: string;
  description: string;
  category: "labs";
  target: number;
  /** Toward the target, never above it. */
  progress: number;
  earned: boolean;
  /** YYYY-MM-DD in the learner's time zone. */
  earnedAt?: string;
};

export type Progress = {
  attempts: number;
  solves: number;
  /** Live exercises solved (a pass on any version); `solves` is its size. */
  solvedSlugs?: string[];
  /** The most recent attempts only. */
  items: ProgressItem[];
  skills: SkillScore[];
  streak: Streak;
  dailyDrill: DailyDrill | null;
  badges?: Badge[];
};
