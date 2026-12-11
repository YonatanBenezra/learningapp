"use client";

import { Fragment } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ProfilePlatformSkeleton } from "@/features/profile/platform/profile-platform-skeleton";
import { routes } from "@/config/routes";
import { authApi } from "@/features/auth/auth-api";
import { useAuthSession } from "@/features/auth/use-auth-session";
import { BadgesGrid, BadgeCategoryIcon } from "@/features/profile/platform/components/badges-grid";
import {
  GhostAddButton,
  PlatformCard,
  ProfileHeader,
  ProfileQuickStats,
  ProfileTabs,
  type ProfileTabId,
} from "@/features/profile/platform/components/profile-header";
import { ProfileSidebar } from "@/features/profile/platform/components/profile-sidebar";
import { ProfileSkillsBoard } from "@/features/profile/platform/components/profile-skills-board";
import { AddItemModal, EditProfileModal } from "@/features/profile/platform/components/platform-modals";
import { XpActivityCard } from "@/features/profile/platform/components/xp-activity-card";
import { brand } from "@/config/brand";
import {
  aggregateDaysIntoWeeks,
  mockWeeksEmpty,
  mockWeeksRandom,
} from "@/features/profile/platform/xp-weeks-utils";
import { profileWorkspaceApi } from "@/features/profile/platform/profile-workspace-api";
import type { AddItemKind, ProfileWorkspace } from "@/features/profile/platform/types";
import { FILLED_PREVIEW_WORKSPACE } from "@/features/profile/platform/types";
import { ApiError } from "@/lib/api-client";
import type { User } from "@/types/user";
import "@/features/account-hub/account-hub.css";
import "./profile-theme-polish.css";

export function ProfilePlatformView() {
  const searchParams = useSearchParams();
  const previewFilled = searchParams.get("preview") === "filled";
  const previewRandom = searchParams.get("preview") === "random";
  const { user: sessionUser } = useAuthSession();
  const [user, setUser] = useState<User | null>(sessionUser);
  const [data, setData] = useState<ProfileWorkspace | null>(
    previewFilled ? FILLED_PREVIEW_WORKSPACE : null,
  );
  const [tab, setTab] = useState<ProfileTabId>("overview");
  const [addKind, setAddKind] = useState<AddItemKind | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.dataset.workspace = "dashboard";
    return () => {
      delete document.documentElement.dataset.workspace;
    };
  }, []);

  const load = useCallback(async () => {
    if (previewFilled) {
      setData(FILLED_PREVIEW_WORKSPACE);
      return;
    }
    try {
      const [me, workspace] = await Promise.all([authApi.me(), profileWorkspaceApi.get()]);
      setUser(me);
      setData(workspace);
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        setError("auth");
        return;
      }
      setError("load");
    }
  }, [previewFilled]);

  useEffect(() => {
    setUser(sessionUser);
  }, [sessionUser]);

  useEffect(() => {
    void load();
  }, [load]);

  const persistMeta = async (patch: Parameters<typeof profileWorkspaceApi.updateMeta>[0]) => {
    await profileWorkspaceApi.updateMeta(patch);
    const workspace = await profileWorkspaceApi.get();
    setData(workspace);
  };

  const onAddSave = async (kind: AddItemKind, value: string) => {
    if (!data || previewFilled) return;
    const parts = value.split(",").map((s) => s.trim()).filter(Boolean);
    try {
      if (kind === "summary") {
        await persistMeta({ summary: value });
      } else if (kind === "socials") {
        await persistMeta({
          socials: [...data.socials, { platform: "Link", url: value }],
        });
      } else if (kind === "interests") {
        await persistMeta({ interests: [...new Set([...data.interests, ...parts])] });
      } else if (kind === "skills") {
        await persistMeta({ skills: [...new Set([...data.skills, ...parts])] });
      } else if (kind === "tools") {
        await persistMeta({ tools: [...new Set([...data.tools, ...parts])] });
      } else if (kind === "languages") {
        await persistMeta({ languages: [...new Set([...data.languages, ...parts])] });
      } else if (kind === "certifications") {
        await persistMeta({
          certifications: [...data.certifications, { name: value }],
        });
      } else if (kind === "achievements") {
        await persistMeta({
          achievements: [...data.achievements, { name: value }],
        });
      } else if (kind === "events") {
        await persistMeta({ events: [...data.events, { name: value }] });
      }
    } catch {
      /* keep UI */
    }
  };

  const onEditSave = async (form: { name: string; username: string; country: string }) => {
    if (!data || previewFilled) return;
    setPending(true);
    try {
      await authApi.updateProfile({
        displayName: form.name,
        slug: form.username || null,
        enabled: data.published,
      });
      await persistMeta({ country: form.country });
      await load();
      setEditOpen(false);
    } finally {
      setPending(false);
    }
  };

  const onPublish = async () => {
    if (!data || previewFilled) return;
    setPending(true);
    try {
      const slug = data.settings.slug ?? data.username;
      await authApi.updateProfile({
        displayName: data.name,
        slug,
        enabled: true,
      });
      await load();
    } finally {
      setPending(false);
    }
  };

  if (error === "auth") {
    return (
      <main className="lp-dash-figma-main lp-pf-page">
        <div className="lp-pf-empty-hint max-w-md text-center">
          <p className="mb-3 font-semibold text-platform-text">Sign in to open your profile</p>
          <Link href={`${routes.login}?next=${encodeURIComponent(routes.account)}`} className="text-platform-accent hover:underline">
            Continue to sign in
          </Link>
        </div>
      </main>
    );
  }

  if (!data || !user) {
    if (error === "load") {
      return (
        <main className="lp-dash-figma-main lp-pf-page">
          <p className="lp-pf-empty-hint max-w-md">
            We could not load your profile. Check that the API is running, then refresh this page.
          </p>
        </main>
      );
    }
    return <ProfilePlatformSkeleton />;
  }

  const weeklyPct = Math.min(100, (data.weeklyXp / data.weeklyGoal) * 100);
  const activityWeeks = previewRandom
    ? mockWeeksRandom()
    : previewFilled && !data.xpHistory.length
      ? mockWeeksEmpty()
      : aggregateDaysIntoWeeks(data.xpHistory);
  const latestBadge = data.badges[0]?.name;

  return (
    <Fragment>
      <main className="lp-dash-figma-main lp-pf-page lp-hub-page !gap-5 !pb-24 !pt-6 text-platform-text">
        <ProfileHeader
          data={data}
          onEdit={() => setEditOpen(true)}
          onPublish={onPublish}
          publishPending={pending}
        />

        <ProfileQuickStats
          rank={data.rank}
          points={data.points}
          grade={data.grade}
          solves={data.solves}
          badges={data.badges.length}
          latestBadge={latestBadge}
          xpLastYear={data.xpGainedLastYear}
          weeksActive={data.weeksActive}
        />

        <ProfileTabs tab={tab} onTab={setTab} badgeCount={data.badges.length} />

        {tab === "overview" ? (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,340px)]">
            <div className="flex min-w-0 flex-col gap-6">
              <section className="lp-pf-surface">
                <div className="lp-pf-surface-head">
                  <div>
                    <h2>Activity</h2>
                    <p>XP earned per week · {new Date().getFullYear()}</p>
                  </div>
                </div>
                <XpActivityCard brand={brand.name} weeks={activityWeeks} className="!max-w-none !border-0 !p-0" />
              </section>

              {data.summary ? (
                <PlatformCard title="Summary" hint="Shown on your public profile.">
                  <p className="text-sm leading-relaxed text-platform-text">{data.summary}</p>
                  <GhostAddButton label="Edit summary" onClick={() => setAddKind("summary")} />
                </PlatformCard>
              ) : null}

              <ProfileSkillsBoard
                skills={data.skills}
                interests={data.interests}
                languages={data.languages}
                tools={data.tools}
                onEdit={() => setAddKind("skills")}
              />
            </div>

            <ProfileSidebar
              data={data}
              weeklyPct={weeklyPct}
              onAdd={setAddKind}
              onViewBadges={() => setTab("badges")}
            />
          </div>
        ) : null}

        {tab === "badges" ? <BadgesGrid badges={data.badges} /> : null}

        {tab === "recognition" ? (
          <div className="grid gap-4 lg:grid-cols-2">
            <PlatformCard title="Certifications" hint="External credentials you want employers to see.">
              {data.certifications.length ? (
                <ul className="lp-pf-list">
                  {data.certifications.map((c) => (
                    <li key={c.name}>{c.name}</li>
                  ))}
                </ul>
              ) : (
                <p className="lp-pf-empty-hint">Add certifications relevant to AI security or ML engineering.</p>
              )}
              <GhostAddButton label="Add certification" onClick={() => setAddKind("certifications")} />
            </PlatformCard>

            <PlatformCard title="Achievements" hint="Milestones from labs and challenges on AI Warss.">
              {data.achievements.length ? (
                <ul className="lp-pf-list">
                  {data.achievements.map((a) => (
                    <li key={a.name}>{a.name}</li>
                  ))}
                </ul>
              ) : (
                <p className="lp-pf-empty-hint">Pass Pro Labs to unlock achievements automatically.</p>
              )}
              <Link href={routes.problems} className="lp-pf-primary-link mt-3">
                Explore Pro Labs
              </Link>
            </PlatformCard>

            <PlatformCard title="Event certificates" hint="CTFs and live events you joined." className="lg:col-span-2">
              {data.events.length ? (
                <ul className="lp-pf-list">
                  {data.events.map((e) => (
                    <li key={e.name}>{e.name}</li>
                  ))}
                </ul>
              ) : (
                <p className="lp-pf-empty-hint">Join a CTF — your certificates appear here.</p>
              )}
              <Link href={routes.contestHub} className="lp-pf-primary-link mt-3">
                Browse CTFs
              </Link>
            </PlatformCard>
          </div>
        ) : null}

        {previewFilled ? (
          <p className="mt-8 text-xs text-platform-muted">
            Preview mode — use <code>?preview=filled</code> on this URL.
          </p>
        ) : null}
      </main>

      <AddItemModal
        kind={addKind}
        open={addKind !== null}
        onClose={() => setAddKind(null)}
        onSave={onAddSave}
      />
      <EditProfileModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        initial={{
          name: data.name,
          username: data.username,
          country: data.country,
        }}
        onSave={onEditSave}
        pending={pending}
      />
    </Fragment>
  );
}