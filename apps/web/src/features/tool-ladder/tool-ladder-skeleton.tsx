import { SkeletonBlock } from "@/components/ui/skeleton-block";

export function ToolLadderSkeleton() {
  return (
    <main className="lp-dash-figma-main lp-ladder-page !pb-24 !pt-6" aria-busy="true" aria-label="Loading tools">
      <header className="lp-ladder-head" aria-hidden>
        <div className="space-y-2">
          <SkeletonBlock width={140} height={28} style={{ borderRadius: 8 }} />
          <SkeletonBlock width="min(420px, 90vw)" height={14} style={{ borderRadius: 6 }} />
        </div>
        <SkeletonBlock width={220} height={88} style={{ borderRadius: 12 }} />
      </header>
      <SkeletonBlock width={120} height={18} style={{ borderRadius: 6, marginBottom: 12 }} />
      <div className="grid gap-3 md:grid-cols-2" aria-hidden>
        <SkeletonBlock width="100%" height={140} style={{ borderRadius: 12 }} />
        <SkeletonBlock width="100%" height={140} style={{ borderRadius: 12 }} />
      </div>
      <div className="lp-tools-grid mt-6" aria-hidden>
        {Array.from({ length: 6 }, (_, i) => (
          <SkeletonBlock key={i} width="100%" height={130} style={{ borderRadius: 12 }} />
        ))}
      </div>
    </main>
  );
}