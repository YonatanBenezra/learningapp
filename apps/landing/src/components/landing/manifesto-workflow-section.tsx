import Image from "next/image";
import { ScrollReveal, StaggerGrid, StaggerItem } from "./motion-ui";

const PROCESS_STEPS = [
  { id: "brief", label: "Brief loaded", sub: "rag-042 · citation contract", done: true },
  { id: "sim", label: "Simulator run", sub: "trace + metrics captured", done: true },
  { id: "grade", label: "Hidden eval", sub: "class-A gates pending", done: false },
] as const;

const STACK_NODES = [
  { label: "RAG", x: "12%", y: "18%" },
  { label: "Eval", x: "78%", y: "14%" },
  { label: "Agents", x: "6%", y: "72%" },
  { label: "CTF", x: "82%", y: "68%" },
] as const;

const PRACTICE_CHECKS = [
  "Trace-backed grading",
  "Hidden eval sets",
  "Contest-ready boards",
] as const;

export function ManifestoWorkflowSection() {
  return (
    <section className="lp-manifesto-band" aria-labelledby="manifesto-title">
      <div className="lp-site-col">
        <div className="lp-inset lp-manifesto">
          <ScrollReveal>
            <p className="lp-bracket">Grading-first workflow</p>
            <h2 id="manifesto-title" className="lp-manifesto__title">
              <span className="lp-manifesto__lead">Grading isn’t an add-on for us.</span>{" "}
              <span className="lp-manifesto__emph">
                It’s built into how AI Warss engineers practice — from briefs and simulators to hidden
                eval and contest day scoreboards.
              </span>
            </h2>
          </ScrollReveal>

          <StaggerGrid className="lp-manifesto__cards">
            <StaggerItem>
              <article className="lp-manifesto-card lp-manifesto-card--dark">
                <div className="lp-manifesto-card__halftone" aria-hidden />
                <div className="lp-manifesto-card__body">
                  <div className="lp-manifesto-card__copy">
                    <h3 className="lp-manifesto-card__title">Grading inside our practice loop</h3>
                    <p className="lp-manifesto-card__desc">
                      AI isn’t a sidebar demo — simulators capture behavior, harnesses score pass or fail,
                      and traces stay attached for the same review loop your production team runs.
                    </p>
                  </div>
                  <div className="lp-manifesto-process" aria-hidden>
                    <div className="lp-manifesto-process__steps">
                      {PROCESS_STEPS.map((step) => (
                        <div key={step.id} className="lp-manifesto-step">
                          <span className="lp-manifesto-step__icon" data-done={step.done} />
                          <div>
                            <p className="lp-manifesto-step__label">{step.label}</p>
                            <p className="lp-manifesto-step__sub">{step.sub}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="lp-manifesto-process__stack">
                      <p className="lp-manifesto-process__stack-label">Practice technology stack</p>
                      <div className="lp-manifesto-stack">
                        <span className="lp-manifesto-stack__hub">Harness</span>
                        {STACK_NODES.map((node) => (
                          <span
                            key={node.label}
                            className="lp-manifesto-stack__node"
                            style={{ left: node.x, top: node.y }}
                          >
                            {node.label}
                          </span>
                        ))}
                        <svg className="lp-manifesto-stack__lines" viewBox="0 0 200 120" preserveAspectRatio="none">
                          <line x1="100" y1="60" x2="40" y2="28" />
                          <line x1="100" y1="60" x2="160" y2="24" />
                          <line x1="100" y1="60" x2="36" y2="92" />
                          <line x1="100" y1="60" x2="164" y2="88" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </StaggerItem>

            <StaggerItem>
              <article className="lp-manifesto-card lp-manifesto-card--photo">
                <Image
                  src="/showcase/manifesto-practice-ai.jpg"
                  alt=""
                  fill
                  className="lp-manifesto-card__img"
                  sizes="(min-width: 900px) 42vw, 100vw"
                  priority={false}
                />
                <div className="lp-manifesto-card__shade" aria-hidden />
                <div className="lp-manifesto-card__overlay">
                  <ul className="lp-manifesto-checks">
                    {PRACTICE_CHECKS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="lp-manifesto-stage">
                    <div className="lp-manifesto-stage__head">
                      <span>Practice stage</span>
                      <span className="lp-manifesto-stage__pct">68%</span>
                    </div>
                    <div className="lp-manifesto-stage__track">
                      <span className="lp-manifesto-stage__bar" />
                    </div>
                  </div>
                </div>
              </article>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}