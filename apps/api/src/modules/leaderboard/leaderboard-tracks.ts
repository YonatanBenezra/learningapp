import type { Simulator } from '@prisma/client';
import { calendarDateKey } from '../progress/calendar';
import { computeStreak } from '../progress/streak';

export type LeaderboardTrackKey = 'rag' | 'eval' | 'guard' | 'prompt';

export const LEADERBOARD_TRACK_KEYS: LeaderboardTrackKey[] = [
  'rag',
  'eval',
  'guard',
  'prompt',
];

export function simulatorToTrack(
  simulator: Simulator,
): LeaderboardTrackKey | null {
  switch (simulator) {
    case 'rag':
      return 'rag';
    case 'evaluation':
      return 'eval';
    case 'guardrails':
      return 'guard';
    case 'prompt_engineering':
      return 'prompt';
    default:
      return null;
  }
}

export function emptyTrackCounts(): Record<LeaderboardTrackKey, number> {
  return { rag: 0, eval: 0, guard: 0, prompt: 0 };
}

export function strongestTracksFromCounts(
  counts: Record<LeaderboardTrackKey, number>,
  limit = 2,
): LeaderboardTrackKey[] {
  return LEADERBOARD_TRACK_KEYS.filter((key) => counts[key] > 0)
    .sort((a, b) => counts[b] - counts[a] || a.localeCompare(b))
    .slice(0, limit);
}

/**
 * The current day streak (UTC days), as the dashboard counts it: days in a
 * row with a pass, ending today or yesterday. An older run is no streak.
 */
export function streakDaysFromPassDates(
  dates: Date[],
  now = new Date(),
): number {
  return computeStreak(
    dates.map((date) => calendarDateKey(date, 'UTC')),
    calendarDateKey(now, 'UTC'),
  ).current;
}
