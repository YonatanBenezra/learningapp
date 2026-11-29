import {
  RECENT_PASS_WINDOW_MS,
  leaderboardRating,
} from '../leaderboard/leaderboard-rank';
import { calendarDateKey } from '../progress/calendar';
import { computeStreak } from '../progress/streak';
import type { BadgeView } from '../progress/badges';
import type { ProfileBadge, ProfileMeta } from './profile-meta';

const XP_PER_PASS = 100;
const XP_PER_ATTEMPT = 5;
const XP_PER_LEVEL = 150;

export function rankTitleFromRating(rating: number): string {
  if (rating >= 5000) return 'Omniscient';
  if (rating >= 3500) return 'Guru';
  if (rating >= 2500) return 'Wizard';
  if (rating >= 1500) return 'Expert';
  if (rating >= 800) return 'Pro';
  if (rating >= 400) return 'Script Kiddie';
  return 'Beginner';
}

export function gradeFromRating(rating: number): 1 | 2 | 3 {
  if (rating >= 2500) return 3;
  if (rating >= 800) return 2;
  return 1;
}

/** XP for everything ever done: every attempt and every pass. */
export function totalXpFrom(attempts: number, passes: number): number {
  return attempts * XP_PER_ATTEMPT + passes * XP_PER_PASS;
}

export function levelFromXp(xp: number) {
  const level = Math.max(1, Math.floor(xp / XP_PER_LEVEL) + 1);
  const inLevel = xp % XP_PER_LEVEL;
  return { level, xpInLevel: inLevel, xpToNext: XP_PER_LEVEL };
}

export type XpDay = { date: string; xp: number };

export function buildXpDays(
  attemptDates: string[],
  passDates: string[],
  days = 371,
): XpDay[] {
  const xpByDate = new Map<string, number>();
  for (const iso of attemptDates) {
    const key = iso.slice(0, 10);
    xpByDate.set(key, (xpByDate.get(key) ?? 0) + XP_PER_ATTEMPT);
  }
  for (const iso of passDates) {
    const key = iso.slice(0, 10);
    xpByDate.set(key, (xpByDate.get(key) ?? 0) + XP_PER_PASS);
  }

  const result: XpDay[] = [];
  const today = new Date();
  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setDate(date.getDate() - offset);
    const key = date.toISOString().slice(0, 10);
    result.push({ date: key, xp: xpByDate.get(key) ?? 0 });
  }
  return result;
}

export function xpGainedInRange(days: XpDay[]) {
  return days.reduce((sum, d) => sum + d.xp, 0);
}

export function weeksActive(days: XpDay[]) {
  const active = days.filter((d) => d.xp > 0).length;
  return Math.max(0, Math.ceil(active / 7));
}

export function weeklyAverageXp(days: XpDay[]) {
  const total = xpGainedInRange(days);
  const weekCount = Math.max(1, Math.ceil(days.length / 7));
  return Math.round(total / weekCount);
}

export function computePracticeRating(
  solves: number,
  passRows: { createdAt: Date }[],
  now = new Date(),
  hintPoints = 0,
) {
  const recentCutoff = new Date(now.getTime() - RECENT_PASS_WINDOW_MS);
  let recentPasses = 0;
  for (const row of passRows) {
    if (row.createdAt >= recentCutoff) {
      recentPasses += 1;
    }
  }
  return {
    rating: leaderboardRating(solves, recentPasses, hintPoints),
    recentPasses,
  };
}

export function mergeMetaSkills(
  meta: ProfileMeta,
  skillNames: string[],
): ProfileMeta {
  const merged = new Set([...meta.skills, ...skillNames]);
  return { ...meta, skills: [...merged].slice(0, 24) };
}

export const WEEKLY_XP_GOAL = 200;

/** XP per calendar week (Monday to Sunday, UTC), oldest first. */
export function weeklyXpTotals(days: XpDay[]): number[] {
  const weeks: number[] = [];
  let current: string | null = null;
  for (const day of days) {
    const date = new Date(`${day.date}T00:00:00Z`);
    const monday = new Date(date);
    monday.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7));
    const key = monday.toISOString().slice(0, 10);
    if (key !== current) {
      weeks.push(0);
      current = key;
    }
    weeks[weeks.length - 1] += day.xp;
  }
  return weeks;
}

/**
 * The weekly streak: weeks in a row that reached the weekly goal. The week
 * in progress counts once it reaches the goal and never breaks the streak
 * before it ends.
 */
export function weeklyStreak(days: XpDay[], goal = WEEKLY_XP_GOAL) {
  const weeks = weeklyXpTotals(days);
  const thisWeek = weeks[weeks.length - 1] ?? 0;
  let current = thisWeek >= goal ? 1 : 0;
  for (
    let index = weeks.length - 2;
    index >= 0 && weeks[index] >= goal;
    index -= 1
  ) {
    current += 1;
  }
  let best = 0;
  let run = 0;
  for (const total of weeks) {
    run = total >= goal ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return { current, best: Math.max(best, current), thisWeek };
}

export function buildWorkspacePayload(input: {
  email: string;
  displayName: string | null;
  profileSlug: string | null;
  profilePublic: boolean;
  imageUrl: string | null;
  meta: ProfileMeta;
  solves: number;
  attempts: number;
  rating: number;
  /** All-time XP: every attempt and pass (see totalXpFrom). */
  totalXp: number;
  streakCurrent: number;
  xpDays: XpDay[];
  /** Worked out from activity; the earned ones join the profile's badges. */
  badges?: BadgeView[];
  tier: string;
}) {
  const name =
    input.displayName?.trim() ||
    input.email.split('@')[0]?.replace(/[._-]+/g, ' ') ||
    'Learner';
  const username = input.profileSlug ?? input.email.split('@')[0] ?? 'learner';
  // Level and XP come from activity, the same XP the history counts; the
  // rank title comes from the rating, as on the leaderboard.
  const xpTotal = Math.max(input.totalXp, xpGainedInRange(input.xpDays));
  const level = levelFromXp(xpTotal);
  const yearXp = xpGainedInRange(input.xpDays);
  const weekly = weeklyStreak(input.xpDays);
  const earned: ProfileBadge[] = (input.badges ?? [])
    .filter((badge) => badge.earned)
    .map((badge) => ({
      id: badge.id,
      name: badge.name,
      earnedAt: badge.earnedAt,
      category: badge.category,
    }));
  const earnedIds = new Set(earned.map((badge) => badge.id));

  return {
    name,
    username,
    email: input.email,
    country: input.meta.country ?? '',
    avatar: input.meta.avatarUrl ?? input.imageUrl ?? null,
    cover: input.meta.coverUrl ?? null,
    published: Boolean(input.profilePublic && input.profileSlug),
    settings: {
      slug: input.profileSlug,
      canPublish: true,
      urlPath:
        input.profilePublic && input.profileSlug
          ? `/u/${input.profileSlug}`
          : null,
    },
    level: level.level,
    xp: level.xpInLevel,
    xpToNext: level.xpToNext,
    totalXp: xpTotal,
    rank: rankTitleFromRating(input.rating),
    /** The ranking points the rank title comes from, as on the leaderboard. */
    points: input.rating,
    grade: gradeFromRating(input.rating),
    summary: input.meta.summary ?? '',
    xpHistory: input.xpDays,
    xpGainedLastYear: yearXp,
    weeklyAverageXp: weeklyAverageXp(input.xpDays),
    weeksActive: weeksActive(input.xpDays),
    streakWeeks: weekly.current,
    weeklyXp: Math.min(weekly.thisWeek, WEEKLY_XP_GOAL),
    weeklyGoal: WEEKLY_XP_GOAL,
    streakSavers: 3,
    personalBestWeeks: weekly.best,
    streakDays: input.streakCurrent,
    solves: input.solves,
    attempts: input.attempts,
    socials: input.meta.socials,
    interests: input.meta.interests,
    skills: input.meta.skills,
    tools: input.meta.tools,
    languages: input.meta.languages,
    certifications: input.meta.certifications,
    achievements: input.meta.achievements,
    events: input.meta.events,
    badges: [
      ...earned,
      ...input.meta.badges.filter((badge) => !earnedIds.has(badge.id)),
    ],
    accountSettings: input.meta.accountSettings ?? {},
  };
}

export function qualifiedDaysFromPasses(passRows: { createdAt: Date }[]) {
  return passRows.map((row) => calendarDateKey(row.createdAt, 'UTC'));
}

export { computeStreak };
