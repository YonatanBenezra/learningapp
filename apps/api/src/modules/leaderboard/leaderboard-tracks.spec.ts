import {
  emptyTrackCounts,
  simulatorToTrack,
  streakDaysFromPassDates,
  strongestTracksFromCounts,
} from './leaderboard-tracks';

describe('leaderboard tracks', () => {
  it('maps simulators to catalog tracks', () => {
    expect(simulatorToTrack('rag')).toBe('rag');
    expect(simulatorToTrack('evaluation')).toBe('eval');
    expect(simulatorToTrack('guardrails')).toBe('guard');
    expect(simulatorToTrack('prompt_engineering')).toBe('prompt');
    expect(simulatorToTrack('agent')).toBeNull();
  });

  it('picks strongest tracks by unique pass count', () => {
    const counts = { ...emptyTrackCounts(), rag: 5, eval: 2, guard: 3 };
    expect(strongestTracksFromCounts(counts)).toEqual(['rag', 'guard']);
  });

  it('counts the current day streak, ending today or yesterday', () => {
    const dates = [
      new Date('2026-10-10T12:00:00.000Z'),
      new Date('2026-10-11T08:00:00.000Z'),
      new Date('2026-10-12T20:00:00.000Z'),
    ];
    const sameDay = new Date('2026-10-12T22:00:00.000Z');
    const nextDay = new Date('2026-10-13T09:00:00.000Z');
    expect(streakDaysFromPassDates(dates, sameDay)).toBe(3);
    expect(streakDaysFromPassDates(dates, nextDay)).toBe(3);
    expect(streakDaysFromPassDates([dates[0], dates[2]], sameDay)).toBe(1);
  });

  it('shows no streak once a day is missed', () => {
    const dates = [new Date('2026-10-10T12:00:00.000Z')];
    expect(
      streakDaysFromPassDates(dates, new Date('2026-10-13T09:00:00.000Z')),
    ).toBe(0);
  });
});
