/** Public marketing site config (no secrets). */
export const site = {
  name: "AI Warss",
  tagline: "Practice platform for ai engineering",
  description:
    "Train on real grading harnesses — RAG, agents, evals, and security — with deterministic scores, not vibes.",
  heroHeadline: "Build AI systems that pass real graders",
  /** Visual line breaks (Dev Monks–style hero). */
  heroHeadlineLines: ["Build AI systems that pass", "real graders"] as const,
  heroHeadlineAccent: "",
  heroSub:
    "The practice platform for RAG, guardrails, evals, and agent workflows — deterministic harnesses, hidden evaluation sets, and traces you can ship to production reviews.",
  heroAside:
    "We combine simulator-native labs and trace-backed grading so engineers practice the same gates their production teams rely on.",
  /** Centered rays video band (Dev Monks–style). */
  raysEyebrow: "Deterministic practice platform",
  raysTrustLabel: "Harness-first scoring",
  raysHeadlineLines: [
    "AI engineering practice for builders",
    "who ship RAG, guardrails, and agents",
    "that must pass real graders —",
    "and hold up on contest day.",
  ] as const,
} as const;

/** In-page anchors — must match section/card `id`s on the landing page. */
export const navLinks = [
  { label: "Platform", href: "/#product" },
  { label: "Practice", href: "/#practice" },
  { label: "Contests", href: "/#contests" },
  { label: "How it works", href: "/#how" },
  { label: "Why", href: "/#why" },
] as const;

/** Product app paths (web hub). */
export const appPaths = {
  signIn: "/sign-in",
  signUp: "/sign-up",
  practice: "/practice",
  contests: "/contests",
  ranking: "/dashboard/ranking",
} as const;

export const landingAnchors = {
  platform: "/#product",
  practice: "/#practice",
  contests: "/#contests",
  how: "/#how",
  productSurfaces: "/#product-surfaces",
  why: "/#why",
} as const;

/** Main product app (login, dashboard, practice). */
export function signUpAppUrl(): string {
  return productAppUrl(appPaths.signUp);
}

export function productAppUrl(path = ""): string {
  const base = (
    process.env.NEXT_PUBLIC_WEB_APP_URL ?? "http://localhost:3000"
  ).replace(/\/$/, "");
  const suffix = path.startsWith("/") ? path : path ? `/${path}` : "";
  return `${base}${suffix}`;
}