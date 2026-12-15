import { cookies, headers } from "next/headers";
import { THEME_KEY, resolveTheme, type Theme, type ThemePreference } from "./theme";

export function parseThemePreference(value: string | undefined | null): ThemePreference {
  if (value === "light" || value === "dark" || value === "system") {
    return value;
  }
  return "dark";
}

export async function getServerResolvedTheme(): Promise<Theme> {
  const cookieStore = await cookies();
  const preference = parseThemePreference(cookieStore.get(THEME_KEY)?.value);
  if (preference !== "system") {
    return preference;
  }

  const headerStore = await headers();
  const clientScheme = headerStore.get("sec-ch-prefers-color-scheme");
  if (clientScheme === "light" || clientScheme === "dark") {
    return resolveTheme(clientScheme);
  }

  return "dark";
}

export const htmlThemeBackground: Record<Theme, string> = {
  dark: "#070e1e",
  light: "#f4f4f2",
};