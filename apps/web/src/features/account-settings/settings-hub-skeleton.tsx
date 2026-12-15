import { SkeletonBlock } from "@/components/ui/skeleton-block";

function SectionSkeleton({ fields }: { fields: number }) {
  return (
    <div className="lp-hub-section" aria-hidden>
      <aside className="space-y-2">
        <SkeletonBlock width="min(120px, 40vw)" height={14} style={{ borderRadius: 6 }} />
        <SkeletonBlock width="min(160px, 55vw)" height={12} style={{ borderRadius: 6 }} />
      </aside>
      <section className="lp-stg-section--panel space-y-3">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {Array.from({ length: fields }, (_, i) => (
            <SkeletonBlock key={i} width="100%" height={46} style={{ borderRadius: 12 }} />
          ))}
        </div>
        <SkeletonBlock width={128} height={40} style={{ borderRadius: 12, marginTop: "0.5rem" }} />
      </section>
    </div>
  );
}

export function SettingsHubSkeleton() {
  return (
    <main
      className="lp-dash-figma-main lp-stg-page lp-hub-page lp-settings-hub-skel !pb-24 !pt-6"
      aria-busy="true"
      aria-label="Loading settings"
    >
      <header className="lp-stg-top space-y-2" aria-hidden>
        <SkeletonBlock width={120} height={26} style={{ borderRadius: 8 }} />
        <SkeletonBlock width="min(280px, 70vw)" height={14} style={{ borderRadius: 6 }} />
      </header>

      <div className="lp-hub-tabs" aria-hidden>
        <SkeletonBlock width={64} height={18} style={{ borderRadius: 4, marginBottom: 8 }} />
        <SkeletonBlock width={72} height={18} style={{ borderRadius: 4, marginBottom: 8 }} />
      </div>

      <div className="lp-stg-body lp-stg-sections-stack" aria-hidden>
        <SectionSkeleton fields={6} />
        <SectionSkeleton fields={2} />
      </div>
    </main>
  );
}