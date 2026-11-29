export type LeaderboardTrackKey = "rag" | "eval" | "guard" | "prompt";

export type LeaderboardEntry = {
  rank: number;
  slug: string;
  displayName: string;
  solves: number;
  recentPasses: number;
  /** Points spent on hints for solved problems and on tools unlocked early. */
  hintPoints?: number;
  rating: number;
  streakDays?: number;
  trackPasses?: Record<LeaderboardTrackKey, number>;
  strongestTracks?: LeaderboardTrackKey[];
  /** From the learner's profile; empty when not set. */
  country?: string;
};

export type LeaderboardResponse = {
  rule: string;
  items: LeaderboardEntry[];
};
