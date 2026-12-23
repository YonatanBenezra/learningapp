/** Public `/u/:slug` profiles are disabled — leaderboard names are not links. */
export function operatorProfileHref(_id: string): string | null {
  return null;
}
