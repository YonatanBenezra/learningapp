import type { CSSProperties } from "react";
import { ScrollReveal, StaggerGrid, StaggerItem } from "./motion-ui";

const STEPS = [
  {
    n: "01",
    title: "Select a track",
    body: "Structured curricula from retrieval basics to policy windows and red-team labs.",
  },
  {
    n: "02",
    title: "Configure in sim",
    body: "Tune chunking, filters, prompts, or tool policies inside typed workspaces.",
  },
  {
    n: "03",
    title: "Submit with trace",
    body: "Metrics, failure classes, and spans stored for review — not a single chat transcript.",
  },
  {
    n: "04",
    title: "Clear hidden eval",
    body: "Ship when harnesses pass both public smoke and held-out evaluation slices.",
  },
] as const;

const TRACKS = [
  { name: "Retrieval & RAG", meta: "Chunking · rerank · citations", pct: 72 },
  { name: "Guardrails", meta: "Injection · encoding · Wilson gates", pct: 58 },
  { name: "Evals & quality", meta: "Slices · regression · overlap", pct: 44 },
  { name: "Agents & tools", meta: "Budgets · ordering · control", pct: 36 },
  { name: "Security red team", meta: "Poisoning · tenant isolation", pct: 52 },
  { name: "Contests", meta: "Arena · live boards", pct: 65 },
] as const;

export function HowTeamsSection() {
  return (
    <section id="how" className="lp-how-band" aria-labelledby="how-title">
      <div className="lp-site-col">
        <div className="lp-inset lp-how-band__head">
          <ScrollReveal>
            <p className="lp-bracket">Our process</p>
            <div className="lp-how-band__intro">
              <h2 id="how-title" className="lp-how-band__title">
                How teams use AI Warss
              </h2>
              <p className="lp-how-band__lede">
                Briefs define class-A gates. Simulators capture behavior. Hidden eval decides
                ship/no-ship.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="lp-how-band__layout">
          <ScrollReveal delay={0.05}>
            <ol className="lp-how-timeline">
              {STEPS.map((step) => (
                <li key={step.n} className="lp-how-step">
                  <span className="lp-how-step__badge">{step.n}</span>
                  <div className="lp-how-step__copy">
                    <h3 className="lp-how-step__title">{step.title}</h3>
                    <p className="lp-how-step__body">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <aside className="lp-how-coverage">
              <div className="lp-how-coverage__halftone" aria-hidden />
              <div className="lp-how-coverage__inner">
                <p className="lp-how-coverage__eyebrow">Catalogue depth</p>
                <h3 className="lp-how-coverage__title">Coverage map</h3>
                <p className="lp-how-coverage__sub">
                  Representative problem families your team can drill before contest day.
                </p>
                <StaggerGrid className="lp-how-coverage__grid">
                  {TRACKS.map((track) => (
                    <StaggerItem key={track.name}>
                      <div
                        className="lp-how-track"
                        style={{ "--lp-how-track-pct": `${track.pct}%` } as CSSProperties}
                      >
                        <div className="lp-how-track__head">
                          <p className="lp-how-track__name">{track.name}</p>
                          <span className="lp-how-track__pct">{track.pct}%</span>
                        </div>
                        <p className="lp-how-track__meta">{track.meta}</p>
                        <div className="lp-how-track__bar">
                          <span className="lp-how-track__fill" />
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </div>
            </aside>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}