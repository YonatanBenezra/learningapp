import { BADGE_RULES, badgesFromPasses } from './badges';

const published = new Map([
  ['rag-001', { simulator: 'rag', difficulty: 'E' }],
  ['rag-002', { simulator: 'rag', difficulty: 'M' }],
  ['grd-001', { simulator: 'guardrails', difficulty: 'H' }],
  ['agt-001', { simulator: 'agent', difficulty: 'M' }],
]);

function at(day: string, hour = 12): Date {
  return new Date(`${day}T${String(hour).padStart(2, '0')}:00:00Z`);
}

function byId(views: ReturnType<typeof badgesFromPasses>) {
  return new Map(views.map((view) => [view.id, view]));
}

describe('badges', () => {
  const now = at('2026-11-29');

  it('has twelve badges with unique ids', () => {
    expect(BADGE_RULES).toHaveLength(12);
    expect(new Set(BADGE_RULES.map((rule) => rule.id)).size).toBe(12);
  });

  it('earns nothing before the first pass', () => {
    const views = badgesFromPasses({
      passes: [],
      published,
      timeZone: 'UTC',
      now,
    });
    expect(views.filter((view) => view.earned)).toEqual([]);
    expect(byId(views).get('solves-5')?.progress).toBe(0);
  });

  it('earns the first solve on the first pass, dated that day', () => {
    const views = byId(
      badgesFromPasses({
        passes: [{ slug: 'rag-002', at: at('2026-11-20') }],
        published,
        timeZone: 'UTC',
        now,
      }),
    );
    expect(views.get('first-solve')).toMatchObject({
      earned: true,
      earnedAt: '2026-11-20',
      progress: 1,
    });
    expect(views.get('rag-first')?.earned).toBe(true);
    expect(views.get('guard-first')?.earned).toBe(false);
    expect(views.get('solves-5')).toMatchObject({ earned: false, progress: 1 });
  });

  it('counts each exercise once and ignores retired ones', () => {
    const views = byId(
      badgesFromPasses({
        passes: [
          { slug: 'rag-001', at: at('2026-11-20') },
          { slug: 'rag-001', at: at('2026-11-21') },
          { slug: 'retired-001', at: at('2026-11-21') },
        ],
        published,
        timeZone: 'UTC',
        now,
      }),
    );
    expect(views.get('solves-5')?.progress).toBe(1);
  });

  it('reads simulator and difficulty from the catalogue', () => {
    const views = byId(
      badgesFromPasses({
        passes: [
          { slug: 'grd-001', at: at('2026-11-20') },
          { slug: 'agt-001', at: at('2026-11-22') },
        ],
        published,
        timeZone: 'UTC',
        now,
      }),
    );
    expect(views.get('hard-first')).toMatchObject({
      earned: true,
      earnedAt: '2026-11-20',
    });
    expect(views.get('agent-first')).toMatchObject({
      earned: true,
      earnedAt: '2026-11-22',
    });
    expect(views.get('rag-first')?.earned).toBe(false);
  });

  it('earns a streak on the day the run reaches it, in the learner time zone', () => {
    // 20:00 UTC is the next day in Dhaka (UTC+6).
    const passes = [
      { slug: 'rag-001', at: at('2026-11-19', 20) },
      { slug: 'rag-001', at: at('2026-11-21', 9) },
      { slug: 'rag-001', at: at('2026-11-22', 9) },
    ];
    const utc = byId(
      badgesFromPasses({ passes, published, timeZone: 'UTC', now }),
    );
    expect(utc.get('streak-3')?.earned).toBe(false);
    const dhaka = byId(
      badgesFromPasses({ passes, published, timeZone: 'Asia/Dhaka', now }),
    );
    expect(dhaka.get('streak-3')).toMatchObject({
      earned: true,
      earnedAt: '2026-11-22',
    });
  });

  it('shows the current streak as progress toward an unearned streak', () => {
    const views = byId(
      badgesFromPasses({
        passes: [
          { slug: 'rag-001', at: at('2026-11-28') },
          { slug: 'rag-002', at: at('2026-11-29') },
        ],
        published,
        timeZone: 'UTC',
        now,
      }),
    );
    expect(views.get('streak-3')).toMatchObject({
      earned: false,
      progress: 2,
    });
  });
});
