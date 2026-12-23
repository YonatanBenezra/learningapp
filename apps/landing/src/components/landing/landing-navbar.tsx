"use client";

import { motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { navLinks } from "@/config/site";
import { LandingLogo } from "./landing-logo";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DESKTOP_NAV_MQ = "(min-width: 1024px)";

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M5 5l10 10M15 5L5 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

type LandingNavbarProps = {
  signupUrl: string;
};

export function LandingNavbar({ signupUrl }: LandingNavbarProps) {
  const menuId = useId();
  const reduce = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [portalReady, setPortalReady] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };
    const mq = window.matchMedia(DESKTOP_NAV_MQ);
    const onMq = () => {
      if (mq.matches) {
        closeMenu();
      }
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [menuOpen, closeMenu]);

  const navClass = ["lp-nav", menuOpen ? "is-menu-open" : ""].filter(Boolean).join(" ");

  const bar = (
    <div className="lp-site-col lp-site-col--nav">
      <div className="lp-inset lp-nav__inner">
        <div className="lp-nav__start">
          <LandingLogo className="lp-nav__logo" />
          <nav className="lp-nav__links" aria-label="Primary">
            {navLinks.map((item) => (
              <a key={item.href} href={item.href} className="lp-nav__link">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="lp-nav__actions">
          <a
            href={signupUrl}
            className="lp-btn lp-btn--primary lp-btn--brace lp-nav__cta lp-nav__cta--desktop"
          >
            {"{ Start practice }"}
          </a>
          <button
            type="button"
            className="lp-nav__menu-toggle"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            {menuOpen ? (
              <CloseIcon />
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path
                  d="M3 6h14M3 10h14M3 14h14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  const mobileOverlay =
    portalReady &&
    createPortal(
      <>
        <button
          type="button"
          className={["lp-nav__backdrop", menuOpen ? "is-visible" : ""].filter(Boolean).join(" ")}
          aria-label="Close menu"
          tabIndex={menuOpen ? 0 : -1}
          aria-hidden={!menuOpen}
          onClick={closeMenu}
        />
        <div
          id={menuId}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
          className={["lp-nav__drawer", menuOpen ? "is-open" : ""].filter(Boolean).join(" ")}
          {...(!menuOpen ? { inert: true } : {})}
        >
          <div className="lp-nav__drawer-surface">
            <div className="lp-nav__drawer-head">
              <p className="lp-bracket lp-bracket--on-dark">Menu</p>
              <button
                type="button"
                className="lp-nav__drawer-close"
                aria-label="Close menu"
                onClick={closeMenu}
              >
                <CloseIcon />
              </button>
            </div>
            <nav className="lp-nav__drawer-nav" aria-label="Mobile primary">
              <ul className="lp-nav__drawer-list">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="lp-nav__drawer-link" onClick={closeMenu}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={signupUrl}
                className="lp-btn lp-btn--primary lp-btn--brace lp-nav__drawer-cta"
                onClick={closeMenu}
              >
                {"{ Start practice }"}
              </a>
            </nav>
          </div>
        </div>
      </>,
      document.body,
    );

  if (reduce) {
    return (
      <>
        <header className={navClass}>{bar}</header>
        {mobileOverlay}
      </>
    );
  }

  return (
    <>
      <motion.header
        className={navClass}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
      >
        {bar}
      </motion.header>
      {mobileOverlay}
    </>
  );
}