import { ScrollReveal, StaggerGrid, StaggerItem } from "./motion-ui";
import { WhyFeatureVisual } from "./why-feature-visual";

const FEATURES = [
  {
    id: "harness" as const,
    title: "Harness-first labs",
    body: "Built around metrics, traces, and class gates you can defend in review.",
  },
  {
    id: "catalogue" as const,
    title: "Scale-ready catalogue",
    body: "Design tracks for retrieval, agents, and red team — structured for teams, not one-offs.",
  },
  {
    id: "judgment" as const,
    title: "Human-grade decisions",
    body: "Public smoke teaches intuition; hidden eval proves you generalize before you ship.",
  },
] as const;

export function WhyChooseSection() {
  return (
    <section id="why" className="lp-why-band" aria-labelledby="why-title">
      <div className="lp-site-col">
        <div className="lp-inset lp-why-band__head">
          <ScrollReveal>
            <p className="lp-bracket">Why choose us</p>
            <div className="lp-why-band__intro">
              <h2 id="why-title" className="lp-why-band__title">
                Because serious AI systems need serious reps
              </h2>
              <p className="lp-why-band__lede">
                Our harness-first workflow helps engineers ship judgment — not just prompts — without
                sacrificing speed or scoreboard clarity.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <StaggerGrid className="lp-why-band__features">
          {FEATURES.map((item) => (
            <StaggerItem key={item.id}>
              <article className="lp-why-feature">
                <WhyFeatureVisual variant={item.id} />
                <h3 className="lp-why-feature__title">{item.title}</h3>
                <p className="lp-why-feature__body">{item.body}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}