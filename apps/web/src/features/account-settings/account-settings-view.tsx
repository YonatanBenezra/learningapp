"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { SettingsHubSkeleton } from "@/features/account-settings/settings-hub-skeleton";
import { mapWorkspaceToAccountSettings } from "@/features/account-settings/lib/map-account-settings";
import { fetchAccountSettingsSource } from "@/features/account-settings/lib/persist-account-settings";
import { parseSettingsTab, SettingsNav } from "@/features/account-settings/components/settings-tabs";
import { SecuritySettingsTab } from "@/features/account-settings/tabs/security-settings-tab";
import { UserSettingsTab } from "@/features/account-settings/tabs/user-settings-tab";
import { useAuthSession } from "@/features/auth/use-auth-session";
import { mockUser, type MockUser } from "@/lib/mock-user";
import { useSearchParams } from "next/navigation";
import "./settings-hub.css";

function AccountSettingsContent() {
  const searchParams = useSearchParams();
  const tab = parseSettingsTab(searchParams.get("tab"));
  const { user, resolved: sessionResolved } = useAuthSession();
  const [data, setData] = useState<MockUser | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [settingsFormKey, setSettingsFormKey] = useState(0);
  const isFirstSettingsLoad = useRef(true);

  const loadSettings = useCallback(async () => {
    if (!user) return;
    setLoadError(false);
    try {
      const { user: me, workspace } = await fetchAccountSettingsSource();
      setData({
        settings: mapWorkspaceToAccountSettings(me, workspace),
        security: mockUser.security,
      });
      if (!isFirstSettingsLoad.current) {
        setSettingsFormKey((k) => k + 1);
      }
      isFirstSettingsLoad.current = false;
    } catch {
      setLoadError(true);
    }
  }, [user]);

  useEffect(() => {
    document.documentElement.dataset.workspace = "dashboard";
    return () => {
      delete document.documentElement.dataset.workspace;
    };
  }, []);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  if (!sessionResolved || !user || !data) {
    if (loadError) {
      return (
        <main className="lp-dash-figma-main lp-stg-page !pb-24 !pt-6">
          <div className="lp-stg-empty">
            <p className="lp-stg-empty-card">Could not load settings. Is the API running?</p>
          </div>
        </main>
      );
    }
    return <SettingsHubSkeleton />;
  }

  return (
    <main className="lp-dash-figma-main lp-stg-page lp-hub-page !pb-24 !pt-6">
      <header className="lp-stg-top">
        <h1>Settings</h1>
        <p>Profile and security for your AI Warss account.</p>
      </header>

      <SettingsNav />

      <div className="lp-stg-body">
        {tab === "user" ? (
          <UserSettingsTab
            key={`${settingsFormKey}-${data.settings.username}-${data.settings.country}-${data.settings.jobTitle}`}
            initial={data.settings}
            onPatch={(patch) =>
              setData((prev) =>
                prev
                  ? {
                      ...prev,
                      settings: { ...prev.settings, ...patch },
                    }
                  : prev,
              )
            }
            onReload={loadSettings}
          />
        ) : (
          <SecuritySettingsTab
            security={data.security}
            username={data.settings.username}
            onSecurityPatch={(patch) =>
              setData((prev) =>
                prev
                  ? {
                      ...prev,
                      security: { ...prev.security, ...patch },
                    }
                  : prev,
              )
            }
          />
        )}
      </div>
    </main>
  );
}

export function AccountSettingsView() {
  return (
    <Suspense fallback={<SettingsHubSkeleton />}>
      <AccountSettingsContent />
    </Suspense>
  );
}