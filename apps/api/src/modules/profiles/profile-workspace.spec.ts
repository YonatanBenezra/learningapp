import {
  buildWorkspacePayload,
  levelFromXp,
  totalXpFrom,
  weeklyStreak,
  weeklyXpTotals,
  type XpDay,
} from './profile-workspace';
import { parseProfileMeta } from './profile-meta';
import { badgesFromPasses } from '../progress/badges';

/** `count` days ending on `last` (YYYY-MM-DD), each with `xp(index)`. */
function days(
  last: string,
  count: number,
  xp: (index: number) => number,
): XpDay[] {
  const end = new Date(`${last}T00:00:00Z`);
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(end);
    date.setUTCDate(end.getUTCDate() - (count - 1 - index));
    return { date: date.toISOString().slice(0, 10), xp: xp(index) };
  });
}

describe('profile workspace numbers', () => {
  it('groups XP into Monday-to-Sunday weeks', () => {
    // 2026-11-29 is a Sunday: 14 days are exactly two weeks.
    expect(weeklyXpTotals(days('2026-11-29', 14, () => 10))).toEqual([70, 70]);
    // Ending on a Monday opens a third week with one day.
    expect(weeklyXpTotals(days('2026-11-30', 15, () => 10))).toEqual([
      70, 70, 10,
    ]);
  });

  it('counts weeks in a row that reached the goal', () => {
    // 22 days from Monday 2026-11-09: three full weeks and one day.
    // Weeks of 0, 300, 250, and 50 so far this week (goal 200).
    const totals = [0, 300, 250, 50];
    const xpOn: Record<number, number> = { 7: 300, 14: 250, 21: 50 };
    const history = days('2026-11-30', 22, (index) => xpOn[index] ?? 0);
    expect(weeklyXpTotals(history)).toEqual(totals);
    // This week has not reached 200 yet: the streak of two still stands.
    expect(weeklyStreak(history)).toEqual({
      current: 2,
      best: 2,
      thisWeek: 50,
    });
  });

  it('adds the week in progress once it reaches the goal', () => {
    const history = days('2026-11-29', 14, (index) =>
      index === 0 || index === 7 ? 200 : 0,
    );
    expect(weeklyStreak(history)).toEqual({
      current: 2,
      best: 2,
      thisWeek: 200,
    });
  });

  it('breaks the streak on a past week below the goal', () => {
    const history = days('2026-11-29', 21, (index) =>
      index === 0 || index === 14 ? 200 : 0,
    );
    expect(weeklyStreak(history).current).toBe(1);
    expect(weeklyStreak(history).best).toBe(1);
  });

  it('takes level and XP from activity, and the rank title from the rating', () => {
    const history = days('2026-11-29', 30, (index) =>
      index % 3 === 0 ? 105 : 0,
    );
    const payload = buildWorkspacePayload({
      email: 'learner@example.test',
      displayName: 'Learner',
      profileSlug: 'learner',
      profilePublic: true,
      imageUrl: null,
      meta: parseProfileMeta({}),
      solves: 9,
      attempts: 40,
      rating: 900,
      totalXp: totalXpFrom(40, 19),
      streakCurrent: 2,
      xpDays: history,
      tier: 'free',
    });
    expect(payload.totalXp).toBe(40 * 5 + 19 * 100);
    expect(payload.totalXp).toBeGreaterThanOrEqual(payload.xpGainedLastYear);
    expect(payload.level).toBe(levelFromXp(payload.totalXp).level);
    expect(payload.level).toBeGreaterThan(1);
    expect(payload.rank).toBe('Pro');
    expect(payload.points).toBe(900);
    expect(payload.weeklyXp).toBeLessThanOrEqual(payload.weeklyGoal);
  });

  it('lists the earned badges before the ones saved on the profile', () => {
    const payload = buildWorkspacePayload({
      email: 'learner@example.test',
      displayName: 'Learner',
      profileSlug: 'learner',
      profilePublic: true,
      imageUrl: null,
      meta: parseProfileMeta({
        badges: [{ id: 'event-1', name: 'Event', category: 'event' }],
      }),
      solves: 1,
      attempts: 1,
      rating: 100,
      totalXp: totalXpFrom(1, 1),
      streakCurrent: 1,
      xpDays: days('2026-11-29', 7, () => 0),
      badges: badgesFromPasses({
        passes: [{ slug: 'rag-001', at: new Date('2026-11-20T12:00:00Z') }],
        published: new Map([
          ['rag-001', { simulator: 'rag', difficulty: 'E' }],
        ]),
        timeZone: 'UTC',
        now: new Date('2026-11-29T12:00:00Z'),
      }),
      tier: 'free',
    });
    expect(payload.badges.map((badge) => badge.id)).toEqual([
      'first-solve',
      'rag-first',
      'event-1',
    ]);
    expect(payload.badges[0].earnedAt).toBe('2026-11-20');
  });
});
