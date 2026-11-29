import { apiClient } from "@/lib/api-client";
import { browserTimeZone } from "@/features/progress/progress-api";
import type { ProfileWorkspace } from "@/features/profile/platform/types";
import type { ProfileMeta } from "@/features/profile/platform/types";

export const profileWorkspaceApi = {
  // The time zone puts the day streak and badges on the dashboard's days.
  get: () =>
    apiClient<ProfileWorkspace>(
      `/me/profile/workspace?timezone=${encodeURIComponent(browserTimeZone())}`,
    ),
  updateMeta: (body: Partial<ProfileMeta>) =>
    apiClient<ProfileMeta>("/me/profile/meta", {
      method: "PATCH",
      body: JSON.stringify(body),
    }),
};
