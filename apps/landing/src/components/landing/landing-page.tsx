import { productAppUrl, site } from "@/config/site";
import { HeroStageBackground } from "./hero-stage-bg";
import { ManifestoWorkflowSection } from "./manifesto-workflow-section";
import { PlatformSection } from "./platform-section";
import { HowTeamsSection } from "./how-teams-section";
import { ProductShowcaseSection } from "./product-showcase-section";
import { WhyChooseSection } from "./why-choose-section";
import { RaysVideoSection } from "./rays-video-section";
import { LogoStrip } from "./logo-strip";
import { LandingNavbar } from "./landing-navbar";
import { HeroItem, HeroStagger, ScrollReveal, StaggerGrid, StaggerItem } from "./motion-ui";
import { FooterSection } from "./footer-section";
import { CountUp, LandingScrollRoot } from "./scroll-effects";

const loginUrl = productAppUrl("/login");
const signupUrl = productAppUrl("/login");
const practiceUrl = productAppUrl("/practice");
const contestsUrl = productAppUrl("/contests");
const rankingUrl = productAppUrl("/dashboard/ranking");

export function LandingPage() {
  return (
    <LandingScrollRoot>
      <LandingNavbar signupUrl={signupUrl} />

      <div className="lp-hero-stage">
        <HeroStageBackground />
        <div className="lp-site-col">
        <section className="lp-hero lp-inset" aria-labelledby="hero-title">
          <HeroStagger className="lp-hero__shell">
            <div className="lp-hero__top">
              <HeroItem>
                <p className="lp-bracket lp-bracket--on-dark">{site.tagline}</p>
              </HeroItem>
              <HeroItem>
                <h1 id="hero-title" className="lp-hero__title lp-hero__title--dm">
                  {site.heroHeadlineLines.map((line) => (
                    <span key={line} className="lp-hero__title-line">
                      {line}
                    </span>
                  ))}
                </h1>
              </HeroItem>
              <HeroItem>
                <div className="lp-hero__actions">
                  <a href={practiceUrl} className="lp-btn lp-btn--inverse lp-btn--hero">
                    Start practice
                  </a>
                </div>
              </HeroItem>
            </div>
            <HeroItem className="lp-hero__bottom">
              <div className="lp-hero__meta">
                <div className="lp-hero__meta-block">
                    <p className="lp-hero__for">We develop practice for</p>
                  <ul className="lp-pills">
                    {["Solo practice", "Engineering teams", "CTF crews"].map((label) => (
                      <li key={label}>
                        <span className="lp-pill">{label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="lp-hero__aside">{site.heroAside}</p>
              </div>
            </HeroItem>
          </HeroStagger>
        </section>
        <LogoStrip />
        </div>
      </div>

      <ManifestoWorkflowSection />

      <RaysVideoSection />

      <WhyChooseSection />

      <section className="lp-stats" aria-label="Platform highlights">
        <ScrollReveal className="lp-site-col">
          <div className="lp-inset">
          <StaggerGrid className="lp-stats__grid">
            {[
              { v: 49, suffix: "+", label: "Graded scenarios" },
              { v: 5, suffix: "", label: "Engineering tracks" },
              { v: 100, suffix: "%", label: "Harness-first scoring" },
              { v: 0, suffix: "", label: "Live events", text: "CTF-ready" },
            ].map((s) => (
              <StaggerItem key={s.label}>
                <article className="lp-stat-card">
                  {s.text ? (
                    <span className="lp-stat-card__value">{s.text}</span>
                  ) : (
                    <CountUp value={s.v} suffix={s.suffix} />
                  )}
                  <p className="lp-stat-card__label">{s.label}</p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
          </div>
        </ScrollReveal>
      </section>

      <PlatformSection />

      <HowTeamsSection />

      <ProductShowcaseSection />

      <section className="lp-cta-band" aria-labelledby="cta-band-title">
        <div className="lp-cta-band__halftone" aria-hidden />
        <div className="lp-site-col">
          <div className="lp-inset lp-cta-band__inner">
            <ScrollReveal>
              <p className="lp-bracket">Start practice</p>
              <h2 id="cta-band-title" className="lp-cta-band__title">
                It&apos;s time to train on graders your production team would trust
              </h2>
              <p className="lp-cta-band__sub">
                Open an account, run your first lab, with harness-first scoring and contest-ready
                workflows — no demo-chat reps.
              </p>
              <a href={signupUrl} className="lp-btn lp-btn--cta-band">
                Start practice
              </a>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <FooterSection />
    </LandingScrollRoot>
  );
}
