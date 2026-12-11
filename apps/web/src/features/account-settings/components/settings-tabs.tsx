"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

export type SettingsTabId = "user" | "security";

const TABS: {
  id: SettingsTabId;
  label: string;
}[] = [
  { id: "user", label: "Profile" },
  { id: "security", label: "Security" },
];

export function parseSettingsTab(raw: string | null): SettingsTabId {
  return raw === "security" ? "security" : "user";
}

export function getSettingsTabMeta(tab: SettingsTabId) {
  const item = TABS.find((t) => t.id === tab) ?? TABS[0];
  return {
    title: item.label,
    description:
      tab === "user"
        ? "How you appear on your public profile, rankings, and across the platform."
        : "Protect your account with passwords, two-factor auth, and session controls.",
  };
}

export function SettingsNav() {
  const searchParams = useSearchParams();
  const active = parseSettingsTab(searchParams.get("tab"));

  return (
    <div className="lp-hub-tabs" role="tablist" aria-label="Settings sections">
      {TABS.map((tab) => {
        const isActive = tab.id === active;
        const href = tab.id === "user" ? "?" : "?tab=security";
        return (
          <Link
            key={tab.id}
            href={href}
            scroll={false}
            role="tab"
            aria-selected={isActive}
            className={cn("lp-hub-tab", isActive && "is-active")}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}