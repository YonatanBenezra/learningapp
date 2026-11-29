import type { PrismaService } from '../../../core/prisma/prisma.service';

/**
 * Slugs of the exercises in the live catalogue. "Solved" means a pass on any
 * version of one of these: a pass on an older version of a live exercise
 * still counts, a pass on a retired exercise does not. Every solve count
 * (dashboard, practice, profile, leaderboard) uses this one rule.
 */
export async function publishedExerciseSlugs(
  prisma: PrismaService,
): Promise<Set<string>> {
  const rows = await prisma.exercise.findMany({
    where: { isPublished: true },
    select: { slug: true },
    distinct: ['slug'],
  });
  return new Set(rows.map((row) => row.slug));
}

/** The live catalogue with each exercise's simulator and difficulty. */
export async function publishedExercises(
  prisma: PrismaService,
): Promise<Map<string, { simulator: string; difficulty: string }>> {
  const rows = await prisma.exercise.findMany({
    where: { isPublished: true },
    select: { slug: true, simulator: true, difficulty: true },
    orderBy: [{ slug: 'asc' }, { version: 'desc' }],
  });
  const bySlug = new Map<string, { simulator: string; difficulty: string }>();
  for (const row of rows) {
    if (!bySlug.has(row.slug)) {
      bySlug.set(row.slug, {
        simulator: row.simulator,
        difficulty: row.difficulty,
      });
    }
  }
  return bySlug;
}
