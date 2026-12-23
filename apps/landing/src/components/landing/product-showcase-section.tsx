import Image from "next/image";
import { productAppUrl } from "@/config/site";
import { ScrollReveal, StaggerGrid, StaggerItem } from "./motion-ui";

const practiceUrl = productAppUrl("/practice");
const contestsUrl = productAppUrl("/contests");
const rankingUrl = productAppUrl("/dashboard/ranking");

const SURFACES = [
  {
    anchor: "practice",
    title: "Practice labs",
    category: "Practice",
    body: "Workspace chrome tuned for iterative RAG and safety tuning.",
    href: practiceUrl,
    src: "/showcase/ai-warss-labs-hero.png",
    tags: ["RAG workspaces", "Trace replay", "Smoke cases", "Guardrail levels"],
  },
  {
    anchor: "contests",
    title: "Contest hub",
    category: "Arena",
    body: "Operational view for tracks, timers, and arena entry.",
    href: contestsUrl,
    src: "/showcase/ai-warss-contests-hero.jpg",
    tags: ["Live boards", "Category tracks", "Event timers", "Operator stats"],
  },
  {
    anchor: "ranking",
    title: "Rankings",
    category: "Progress",
    body: "Leaderboards with clear progression signals.",
    href: rankingUrl,
    src: "/showcase/ai-warss-leaderboard-hero.jpg",
    tags: ["Global boards", "Skill tracks", "Harness proofs", "CTF-ready"],
  },
] as const;

export function ProductShowcaseSection() {
  return (
    <section
      id="product-surfaces"
      className="lp-product-band"
      aria-labelledby="product-surfaces-title"
    >
      <div className="lp-site-col">
        <div className="lp-inset lp-product-band__head">
          <ScrollReveal>
            <p className="lp-bracket">Product</p>
            <h2 id="product-surfaces-title" className="lp-product-band__title">
              Purpose-built surfaces for daily reps and contest day
            </h2>
          </ScrollReveal>
        </div>

        <StaggerGrid className="lp-product-band__grid">
          {SURFACES.map((item, index) => (
            <StaggerItem key={item.title}>
              <article id={item.anchor} className="lp-product-card">
                <a href={item.href} className="lp-product-card__preview" aria-label={item.title}>
                  <span className="lp-product-card__toolbar" aria-hidden>
                    <span className="lp-product-card__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                  </span>
                  <span className="lp-product-card__viewport">
                    <Image
                      src={item.src}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 100vw, 360px"
                      className="lp-product-card__shot"
                      priority={index === 0}
                    />
                  </span>
                </a>
                <div className="lp-product-card__body">
                  <p className="lp-product-card__category">{item.category}</p>
                  <h3 className="lp-product-card__title">{item.title}</h3>
                  <ul className="lp-product-card__tags">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <a href={item.href} className="lp-product-card__link">
                    Launch surface →
                  </a>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}