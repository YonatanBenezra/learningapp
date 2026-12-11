import { SkeletonBlock } from "@/components/ui/skeleton-block";

const TAB_WIDTHS = [52, 48, 96, 64, 56, 64] as const;
const CARD_COUNT = 8;

function PracticeCardSkeleton({ index }: { index: number }) {
  return (
    <article
      className="lp-practice-hub-card pointer-events-none flex min-h-[320px] flex-col rounded-sm bg-platform-card p-2.5"
      aria-hidden
    >
      <div className="aspect-video w-full shrink-0 overflow-hidden rounded-sm">
        <SkeletonBlock width="100%" height="100%" className="!h-full !w-full" style={{ borderRadius: 2 }} />
      </div>
      <div className="flex min-h-0 flex-1 flex-col gap-3 px-1.5 pb-1 pt-3">
        <div className="space-y-2">
          <SkeletonBlock
            width={index % 2 === 0 ? "92%" : "78%"}
            height={18}
            style={{ borderRadius: 4 }}
          />
          <SkeletonBlock width="55%" height={14} style={{ borderRadius: 4 }} />
          <SkeletonBlock width="88%" height={14} style={{ borderRadius: 4 }} />
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <div className="space-y-1.5">
            <SkeletonBlock width={72} height={14} style={{ borderRadius: 4 }} />
            <SkeletonBlock width={56} height={12} style={{ borderRadius: 4 }} />
          </div>
          <SkeletonBlock width={72} height={36} style={{ borderRadius: 2 }} />
        </div>
      </div>
    </article>
  );
}

export function PracticeHubSkeleton() {
  return (
    <main
      className="lp-dash-figma-main lp-practice-hub lp-practice-hub-skel !gap-0 !pb-16 !pt-6"
      aria-busy="true"
      aria-label="Loading labs"
    >
      <div className="lp-practice-hub-toolbar flex flex-row items-center gap-3">
        <div className="min-w-0 shrink overflow-hidden">
          <div
            className="lp-practice-hub-filter-track inline-flex w-max max-w-full items-center gap-2 rounded-sm p-1.5"
            aria-hidden
          >
            {TAB_WIDTHS.map((w, i) => (
              <SkeletonBlock key={i} width={w} height={36} style={{ borderRadius: 2 }} />
            ))}
          </div>
        </div>
        <SkeletonBlock
          width={220}
          height={40}
          className="ml-auto shrink-0"
          style={{ borderRadius: 2, maxWidth: "min(220px, 28vw)" }}
        />
      </div>

      <section
        className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        aria-hidden
      >
        {Array.from({ length: CARD_COUNT }, (_, i) => (
          <PracticeCardSkeleton key={i} index={i} />
        ))}
      </section>
    </main>
  );
}