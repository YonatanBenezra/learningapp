import { ScrollReveal, StaggerGrid, StaggerItem } from "./motion-ui";

const CAPABILITIES = [
  {
    title: "Deterministic grading",
    body: "Class-A gates on metrics and traces — scores move when your pipeline moves.",
    tag: "Harness",
  },
  {
    title: "Hidden evaluation",
    body: "Public smoke cases train intuition; hidden sets prove generalization.",
    tag: "Eval",
  },
  {
    title: "Production simulators",
    body: "RAG workspaces, guardrail levels, and tool-loop sandboxes — not slide decks.",
    tag: "Lab",
  },
  {
    title: "Competitive arenas",
    body: "Live CTF boards, category tracks, and operator stats during events.",
    tag: "Arena",
  },
] as const;

export function PlatformSection() {
  return (
    <section id="product" className="lp-platform-band" aria-labelledby="platform-title">
      <div className="lp-site-col">
        <div className="lp-inset lp-platform-band__head">
          <ScrollReveal>
            <p className="lp-bracket">Platform</p>
            <div className="lp-platform-band__intro">
              <h2 id="platform-title" className="lp-platform-band__title">
                Infrastructure for AI engineering practice
              </h2>
              <p className="lp-platform-band__lede">
                Designed for teams who ship retrieval, safety, and agent systems — not prompt guessing
                games.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <StaggerGrid className="lp-platform-band__grid">
          {CAPABILITIES.map((item, index) => (
            <StaggerItem key={item.tag}>
              <article className="lp-platform-cell">
                <span className="lp-platform-cell__index" aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="lp-platform-cell__tag">{item.tag}</p>
                <h3 className="lp-platform-cell__title">{item.title}</h3>
                <p className="lp-platform-cell__body">{item.body}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}