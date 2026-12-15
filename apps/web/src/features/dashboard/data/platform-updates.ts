export type PlatformUpdateKind = "new" | "improved";

export type PlatformUpdate = {
  id: string;
  kind: PlatformUpdateKind;
  title: string;
  body: string;
};

/** In-app release notes — populate when shipping; no mock entries. */
export const platformUpdates: PlatformUpdate[] = [];

export const AIWARSS_CHANGELOG_URL = "https://github.com/YonatanBenezra/learningapp/releases";
export const AIWARSS_CHANGELOG_RSS_URL = "https://github.com/YonatanBenezra/learningapp/releases.atom";
