import { SkeletonBlock } from "@/components/ui/skeleton-block";

function PodiumCardSkeleton({ tall }: { tall?: boolean }) {
  return (
    <div
      className={`lp-rk-podium-card lp-rk-skel-card${tall ? " is-first" : ""}`}
      aria-hidden
    >
      <div className="lp-rk-podium-top">
        <SkeletonBlock
          width={tall ? 52 : 46}
          height={tall ? 52 : 46}
          circle
          style={{ flexShrink: 0 }}
        />
        <div className="lp-rk-podium-identity min-w-0 flex-1 space-y-2">
          <SkeletonBlock width="72%" height={16} style={{ borderRadius: 4 }} />
          <SkeletonBlock width="58%" height={12} style={{ borderRadius: 4 }} />
        </div>
      </div>
      <SkeletonBlock width="100%" height={36} style={{ borderRadius: 4 }} />
      <div className="lp-rk-podium-meta">
        {[1, 2, 3].map((i) => (
          <div key={i}>
            <SkeletonBlock width={48} height={10} style={{ borderRadius: 3, margin: "0 auto" }} />
            <SkeletonBlock
              width={28}
              height={16}
              style={{ borderRadius: 4, margin: "0.35rem auto 0" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function TableRowSkeleton({ index }: { index: number }) {
  return (
    <div className="lp-rk-row lp-rk-row-skel" aria-hidden>
      <SkeletonBlock width={36} height={18} style={{ borderRadius: 4 }} />
      <div className="flex min-w-0 items-center gap-2.5">
        <SkeletonBlock width={36} height={36} circle style={{ flexShrink: 0 }} />
        <div className="min-w-0 flex-1 space-y-1.5">
          <SkeletonBlock
            width={index % 2 === 0 ? "70%" : "55%"}
            height={14}
            style={{ borderRadius: 4 }}
          />
          <SkeletonBlock width="45%" height={11} style={{ borderRadius: 4 }} />
        </div>
      </div>
      <SkeletonBlock width="100%" height={28} style={{ borderRadius: 6 }} />
      <SkeletonBlock width={32} height={14} style={{ borderRadius: 4 }} />
      <SkeletonBlock width={28} height={14} style={{ borderRadius: 4 }} />
    </div>
  );
}

export function RankingHubSkeleton() {
  return (
    <main
      className="lp-dash-figma-main lp-rk-page lp-hub-page lp-ranking-hub-skel !pb-24 !pt-6"
      aria-busy="true"
      aria-label="Loading ranking"
    >
      <header className="lp-rk-head space-y-2" aria-hidden>
        <SkeletonBlock width="min(200px, 55vw)" height={28} style={{ borderRadius: 6 }} />
        <SkeletonBlock width="min(420px, 92%)" height={14} style={{ borderRadius: 4 }} />
      </header>

      <section className="lp-rk-podium-stage" aria-hidden>
        <SkeletonBlock width={160} height={16} style={{ borderRadius: 4, marginBottom: 12 }} />
        <div className="lp-rk-podium">
          <PodiumCardSkeleton />
          <PodiumCardSkeleton tall />
          <PodiumCardSkeleton />
        </div>
      </section>

      <section className="lp-rk-board-shell" aria-hidden>
        <div className="lp-rk-board-toolbar">
          <SkeletonBlock width={240} height={20} style={{ borderRadius: 4 }} />
          <SkeletonBlock width={220} height={44} style={{ borderRadius: 10 }} />
        </div>
        <div className="lp-rk-board">
          {Array.from({ length: 6 }, (_, i) => (
            <TableRowSkeleton key={i} index={i} />
          ))}
        </div>
      </section>
    </main>
  );
}