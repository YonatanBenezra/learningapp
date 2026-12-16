import type { LobbyRule } from "@/features/contests/arena/lib/lobby-types";

function splitRule(rule: LobbyRule): { title: string; description: string } {
  const em = rule.text.indexOf(" — ");
  if (em > 0) {
    return { title: rule.text.slice(0, em), description: rule.text.slice(em + 3) };
  }
  const dot = rule.text.indexOf(". ");
  if (dot > 0 && dot < 80) {
    return {
      title: rule.text.slice(0, dot),
      description: rule.text.slice(dot + 2),
    };
  }
  return { title: rule.text, description: "" };
}

export function MissionBriefingCard({ rules }: { rules: LobbyRule[] }) {
  return (
    <section
      className="lp-event-sunken mt-7 overflow-hidden rounded-[10px] border"
      aria-labelledby="mission-briefing-heading"
    >
      <div className="flex h-10 items-center justify-between border-b border-[var(--evt-border)] bg-[var(--evt-mission-header)] px-4">
        <div className="flex items-center gap-2">
          <span className="flex gap-1" aria-hidden>
            <span className="size-2.5 rounded-full bg-[#3D4659]" />
            <span className="size-2.5 rounded-full bg-[#3D4659]" />
            <span className="size-2.5 rounded-full bg-[#3D4659]" />
          </span>
          <span className="text-[#FF4D4D]" aria-hidden>
            &gt;_
          </span>
          <span
            id="mission-briefing-heading"
            className="lp-event-body font-[family-name:var(--font-jetbrains-mono)] text-xs"
          >
            mission_briefing.md
          </span>
        </div>
        <span className="lp-event-muted text-[11px]">{rules.length} rules</span>
      </div>
      <div className="grid gap-px bg-[var(--evt-border)] sm:grid-cols-2">
        {rules.map((rule) => {
          const { title, description } = splitRule(rule);
          return (
            <article key={rule.num} className="lp-event-sunken flex gap-3.5 p-[18px]">
              <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-md border border-[#FF4D4D]/25 bg-[#FF4D4D]/5 font-[family-name:var(--font-jetbrains-mono)] text-xs font-semibold text-[#FF4D4D]">
                {rule.num}
              </span>
              <div className="min-w-0">
                <h3 className="lp-event-ink text-sm font-semibold">{title}</h3>
                {description ? (
                  <p className="lp-event-body mt-1 text-[13px] leading-relaxed">{description}</p>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
