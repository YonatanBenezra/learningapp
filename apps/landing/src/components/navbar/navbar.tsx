"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useState } from "react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Technology", href: "#technology" },
  { label: "Blog", href: "#blog" },
  { label: "Team", href: "#team" },
  { label: "Open Source", href: "#open-source" },
] as const;

const SCROLL_THRESHOLD_PX = 20;

export function Navbar() {
  const menuId = useId();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD_PX);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 h-[var(--eg-nav-h)] px-10 py-4 transition-[background-color,border-color,backdrop-filter] duration-150",
        scrolled
          ? "border-b border-eg-line bg-eg-bg/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto flex h-full max-w-[var(--eg-container)] items-center justify-between">
        <div className="flex min-w-0 items-center gap-20">
          <Link
            href="/"
            className="shrink-0 font-eg-display text-[1.625rem] font-medium uppercase leading-none tracking-tight text-eg-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-eg-accent"
            aria-label="yourbrand home"
          >
            <span className="inline-block h-[26px] w-[150px] truncate">yourbrand</span>
          </Link>

          <nav className="hidden min-w-0 lg:block" aria-label="Primary">
            <ul className="flex items-center gap-6">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-eg-body text-sm font-normal uppercase tracking-wide text-eg-muted transition-colors duration-150 hover:text-eg-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-eg-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#book"
            className="hidden h-[46px] items-center justify-center rounded-[var(--eg-radius-btn)] bg-eg-accent px-5 font-eg-display text-sm font-medium uppercase tracking-wide text-eg-text transition-colors duration-150 hover:bg-eg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-eg-text sm:inline-flex"
          >
            {"{ BOOK A CALL }"}
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--eg-radius-btn)] border border-eg-line text-eg-text lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-eg-accent"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">{menuOpen ? "Close" : "Menu"}</span>
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
                <path
                  d="M5 5l10 10M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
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
    </header>

    <div
      id={menuId}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      aria-hidden={!menuOpen}
      inert={menuOpen ? undefined : true}
      className={[
        "fixed inset-0 z-[45] flex flex-col bg-eg-bg pt-[var(--eg-nav-h)] transition-transform duration-300 ease-out lg:hidden",
        menuOpen ? "translate-x-0" : "pointer-events-none translate-x-full",
      ].join(" ")}
    >
      <nav className="flex flex-1 flex-col px-10 py-8" aria-label="Mobile primary">
        <ul className="flex flex-col gap-6">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-eg-body text-lg uppercase tracking-wide text-eg-muted transition-colors duration-150 hover:text-eg-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-eg-accent"
                onClick={closeMenu}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#book"
          className="mt-10 inline-flex h-[46px] w-full max-w-sm items-center justify-center rounded-[var(--eg-radius-btn)] bg-eg-accent px-5 font-eg-display text-sm font-medium uppercase tracking-wide text-eg-text transition-colors duration-150 hover:bg-eg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-eg-text"
          onClick={closeMenu}
        >
          {"{ BOOK A CALL }"}
        </a>
      </nav>
    </div>

      {menuOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          aria-label="Close menu backdrop"
          onClick={closeMenu}
        />
      ) : null}
    </>
  );
}