import Lenis from "lenis";
import { ensureGsapScrollTrigger, gsap, ScrollTrigger } from "@/lib/gsap-client";

const NAV_OFFSET = 78;

export type ScrollHandler = (scrollY: number) => void;

export function initLandingSmoothScroll(
  root: HTMLElement,
  onScroll: ScrollHandler,
): () => void {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const bindWindowScroll = () => {
    const handler = () => onScroll(window.scrollY);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  };

  if (reduced) {
    return bindWindowScroll();
  }

  ensureGsapScrollTrigger();

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => 1 - (1 - t) ** 3,
    smoothWheel: true,
    wheelMultiplier: 0.92,
    touchMultiplier: 1.05,
    autoRaf: false,
  });

  const raf = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  lenis.on("scroll", ({ scroll }) => {
    onScroll(scroll);
    ScrollTrigger.update();
  });

  ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop(value) {
      if (typeof value === "number") {
        lenis.scrollTo(value, { immediate: true });
      }
      return lenis.scroll;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.documentElement.style.transform ? "transform" : "fixed",
  });

  const onRefresh = () => {
    lenis.resize();
  };
  ScrollTrigger.addEventListener("refresh", onRefresh);

  const onAnchorClick = (event: MouseEvent) => {
    const target = (event.target as Element | null)?.closest("a[href*='#']");
    if (!(target instanceof HTMLAnchorElement)) {
      return;
    }
    const href = target.getAttribute("href");
    if (!href || !href.includes("#")) {
      return;
    }
    const hash = href.slice(href.indexOf("#"));
    if (hash.length < 2) {
      return;
    }
    let sameDocument = false;
    try {
      const url = new URL(href, window.location.href);
      sameDocument =
        url.origin === window.location.origin &&
        url.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "");
    } catch {
      sameDocument = href.startsWith("#") || href.startsWith("/#");
    }
    if (!sameDocument) {
      return;
    }
    const el = document.querySelector(hash);
    if (!(el instanceof HTMLElement) || !root.contains(el)) {
      return;
    }
    event.preventDefault();
    lenis.scrollTo(el, { offset: -NAV_OFFSET, duration: 1.1 });
    if (window.history?.replaceState) {
      window.history.replaceState(null, "", hash);
    }
  };

  document.addEventListener("click", onAnchorClick);
  onScroll(lenis.scroll);
  ScrollTrigger.refresh();

  return () => {
    document.removeEventListener("click", onAnchorClick);
    ScrollTrigger.removeEventListener("refresh", onRefresh);
    gsap.ticker.remove(raf);
    ScrollTrigger.scrollerProxy(document.documentElement, {});
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    lenis.destroy();
  };
}