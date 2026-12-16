export const routes = {
  /** Public app root — redirects to {@link routes.signIn}. */
  home: "/",
  contact: "/contact",
  /** Canonical sign-in page (LoginCard). */
  signIn: "/sign-in",
  signUp: "/sign-up",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  /** @deprecated Redirects to {@link routes.forgotPassword} */
  magicLink: "/magic-link",
  /** @deprecated Use {@link routes.signIn} */
  login: "/login",
  /** @deprecated Use {@link routes.signUp} */
  register: "/register",
  /** @deprecated Redirects to {@link routes.practiceHub}. */
  problems: "/problems",
  /** Legacy — redirects to {@link routes.problems}. */
  simulations: "/simulations",
  /** Static UI preview — mocked grading, no API catalogue required. */
  demoRagWorkspace: "/demo/rag-workspace",
  demoRagTrace: "/demo/rag-trace",
  demoG1Run: "/demo/g1-run",
  paths: "/paths",
  path: (slug: string) => `/paths/${slug}`,
  onboarding: "/onboarding",
  exercise: (slug: string) => `/exercises/${slug}`,
  run: (id: string) => `/runs/${id}`,
  trace: (id: string) => `/runs/${id}/trace`,
  /** Platform rankings (requires sign-in). */
  dashboardRanking: "/dashboard/ranking",
  /** @deprecated Redirects to {@link routes.dashboardRanking}. */
  leaderboard: "/leaderboard",
  /** Root redirects to {@link routes.contestHub}; `/contests/:slug/*` stays for live events. */
  contests: "/contests",
  /** Legacy path — `/contests/[slug]` redirects to {@link routes.ctfEvent}. */
  contest: (slug: string) => `/contests/${slug}`,
  /** Canonical pre-join event overview (hub → enroll). */
  contestEventOverview: (slug: string) => `/events/${slug}`,
  /** Live CTF challenge board (formerly `/play`). */
  contestPlay: (slug: string) => `/contests/${slug}/arena`,
  contestArena: (slug: string) => `/contests/${slug}/arena`,
  contestScoreboard: (slug: string) => `/contests/${slug}/scoreboard`,
  /** Alias — redirects to {@link routes.contestScoreboard}. */
  contestLeaderboard: (slug: string) => `/contests/${slug}/leaderboard`,
  contestProblem: (contestSlug: string, exerciseSlug: string) =>
    `/contests/${contestSlug}/problems/${exerciseSlug}`,
  contestPracticeProblem: (contestSlug: string, exerciseSlug: string) =>
    `/contests/${contestSlug}/practice/${exerciseSlug}`,
  assessments: "/assessments",
  assessment: (slug: string) => `/assessments/${slug}`,
  assessmentProblem: (assessmentSlug: string, exerciseSlug: string) =>
    `/assessments/${assessmentSlug}/problems/${exerciseSlug}`,
  dashboard: "/dashboard",
  dashboardProfile: "/dashboard/profile",
  dashboardSettings: "/dashboard/settings",
  /** The tool ladders: what each simulator has handed the learner so far. */
  dashboardTools: "/dashboard/tools",
  /** HTB-style contests workspace (dashboard shell, not under /dashboard/*). */
  /** CTF contests workspace — label: "Contests" ({@link workspaceContests}). */
  contestHub: "/contest",
  /** Hands-on labs listing (dashboard workspace, CTF-style hub). */
  /** Practice workspace — label: "Practice" ({@link workspacePractice}). */
  practiceHub: "/practice",
  /** CTF event details (first stop after picking an event from the hub). */
  ctfEvent: (id: string) => `/events/${id}`,
  /** Same URL as dashboard — kept for call sites that still use `routes.progress`. */
  progress: "/dashboard",
  billing: "/billing",
  /** Account / edit profile (dashboard workspace). */
  account: "/dashboard/profile",
  profile: (slug: string) => `/u/${slug}`,
  profileReport: (slug: string) => `/u/${slug}/report`,
  verifyResult: (resultId: string) => `/verify/${resultId}`,
} as const;

export function loginPath(next?: string) {
  const entry = routes.signIn;
  if (
    !next ||
    next === routes.home ||
    next === entry ||
    next === routes.login ||
    next === "/root"
  ) {
    return entry;
  }
  return `${entry}?next=${encodeURIComponent(next)}`;
}

export function safeNext(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return routes.dashboard;
  }
  return value;
}

function isGenericPostAuthLanding(path: string): boolean {
  return (
    path === routes.dashboard ||
    path === routes.practiceHub ||
    path === routes.contestHub ||
    path === routes.dashboardRanking ||
    path === routes.problems ||
    path === routes.contests ||
    path === routes.home ||
    path === routes.login ||
    path === routes.signIn
  );
}

export function postAuthPath(
  onboardingNeeded: boolean,
  intended?: string | null,
): string {
  const next = safeNext(intended);
  if (onboardingNeeded && isGenericPostAuthLanding(next)) {
    return routes.onboarding;
  }
  return next;
}
