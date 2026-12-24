import { appPaths, landingAnchors, navLinks, productAppUrl, signUpAppUrl, site } from "@/config/site";
import { LandingLogo } from "./landing-logo";

const signUpUrl = signUpAppUrl();
const practiceUrl = productAppUrl(appPaths.practice);
const loginUrl = productAppUrl(appPaths.signIn);
const contestsUrl = productAppUrl(appPaths.contests);
const rankingUrl = productAppUrl(appPaths.ranking);

const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      ...navLinks.map((item) => ({ label: item.label, href: item.href })),
    ],
  },
  {
    title: "Application",
    links: [
      { label: "Create account", href: signUpUrl, external: true },
      { label: "Log in", href: loginUrl, external: true },
      { label: "Start practice", href: practiceUrl, external: true },
      { label: "Contests", href: contestsUrl, external: true },
      { label: "Rankings", href: rankingUrl, external: true },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Platform capabilities", href: landingAnchors.platform },
      { label: "How teams train", href: landingAnchors.how },
      { label: "Product surfaces", href: landingAnchors.productSurfaces },
      { label: "Why AI Warss", href: landingAnchors.why },
    ],
  },
] as const;

export function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="lp-footer">
      <div className="lp-footer__halftone" aria-hidden />
      <div className="lp-site-col lp-site-col--footer">
        <div className="lp-inset lp-footer__shell">
          <div className="lp-footer__main">
            <div className="lp-footer__brand">
              <LandingLogo className="lp-footer__logo" />
              <p className="lp-bracket lp-bracket--on-dark">{site.tagline}</p>
              <p className="lp-footer__blurb">{site.description}</p>
              <a href={signUpUrl} className="lp-btn lp-btn--brace lp-footer__cta">
                {"{ Start practice }"}
              </a>
            </div>

            <nav className="lp-footer__cols" aria-label="Footer">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title} className="lp-footer__col">
                  <p className="lp-footer__col-title">{col.title}</p>
                  <ul className="lp-footer__links">
                    {col.links.map((link) => {
                      const external = "external" in link && link.external;
                      return (
                        <li key={link.label}>
                          <a
                            href={link.href}
                            className="lp-footer__link"
                            {...(external
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                          >
                            {link.label}
                            {external ? (
                              <span className="lp-footer__link-ext" aria-hidden>
                                ↗
                              </span>
                            ) : null}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <div className="lp-footer__bar">
            <p className="lp-footer__legal">
              © {year} {site.name}.{" "}
              <a href={signUpUrl} className="lp-footer__link lp-footer__link--accent">
                Create account
              </a>
              {" · "}
              <a href={loginUrl} className="lp-footer__link">
                Log in
              </a>
              {" · "}
              <a href={practiceUrl} className="lp-footer__link">
                App
              </a>
            </p>
            <p className="lp-footer__meta">
              <span className="lp-footer__status" aria-hidden />
              Harness-first practice
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}