"use client";

import { useEffect } from "react";
import { PlatformWorkspaceSkeleton } from "@/components/ui/platform-workspace-skeleton";
import { SkeletonBlock } from "@/components/ui/skeleton-block";

export function ProfilePlatformSkeleton() {
  useEffect(() => {
    document.documentElement.dataset.workspace = "profile";
    return () => {
      delete document.documentElement.dataset.workspace;
    };
  }, []);
  return (
    <PlatformWorkspaceSkeleton label="Loading profile">
      <main className="lp-dash-figma-main lp-pf-page lp-hub-page !gap-5 !pb-24 !pt-6" aria-hidden>
        <section className="lp-pf-hero-card space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-start">
            <SkeletonBlock width={88} height={88} circle />
            <div className="min-w-0 flex-1 space-y-2">
              <SkeletonBlock width="min(240px, 70vw)" height={24} style={{ borderRadius: 6 }} />
              <SkeletonBlock width="min(320px, 85vw)" height={14} style={{ borderRadius: 6 }} />
            </div>
            <div className="flex flex-wrap gap-2">
              <SkeletonBlock width={100} height={40} style={{ borderRadius: 8 }} />
              <SkeletonBlock width={92} height={40} style={{ borderRadius: 8 }} />
            </div>
          </div>
          <SkeletonBlock width="100%" height={12} style={{ borderRadius: 999 }} />
        </section>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <SkeletonBlock key={i} width="100%" height={72} style={{ borderRadius: 12 }} />
          ))}
        </div>

        <div className="lp-hub-tabs border-b-0 pb-0">
          <SkeletonBlock width={72} height={18} style={{ borderRadius: 4 }} />
          <SkeletonBlock width={64} height={18} style={{ borderRadius: 4 }} />
          <SkeletonBlock width={96} height={18} style={{ borderRadius: 4 }} />
        </div>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,340px)]">
          <div className="flex flex-col gap-6">
            <SkeletonBlock width="100%" height={220} style={{ borderRadius: 12 }} />
            <SkeletonBlock width="100%" height={200} style={{ borderRadius: 12 }} />
          </div>
          <aside className="flex flex-col gap-4">
            <SkeletonBlock width="100%" height={240} style={{ borderRadius: 12 }} />
            <SkeletonBlock width="100%" height={180} style={{ borderRadius: 12 }} />
          </aside>
        </div>
      </main>
    </PlatformWorkspaceSkeleton>
  );
}