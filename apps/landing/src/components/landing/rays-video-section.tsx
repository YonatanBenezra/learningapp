"use client";

import { productAppUrl, site } from "@/config/site";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { ScrollReveal } from "./motion-ui";

const practiceUrl = productAppUrl("/practice");
const videoSrc = "/video/rays-orange.mp4";

export function RaysVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    const section = video?.closest(".lp-rays-band");
    if (!video || !(section instanceof HTMLElement)) {
      return;
    }

    if (reduce) {
      video.pause();
      return;
    }

    const tryPlay = () => {
      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        void video.play().catch(() => {});
      }
    };

    const onReady = () => tryPlay();
    video.addEventListener("loadeddata", onReady);
    video.addEventListener("canplay", onReady);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          tryPlay();
        } else {
          video.pause();
        }
      },
      { threshold: 0.15, rootMargin: "8% 0px" },
    );
    observer.observe(section);

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        tryPlay();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    tryPlay();

    return () => {
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("canplay", onReady);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce]);

  return (
    <section className="lp-rays-band" aria-labelledby="rays-band-title">
      <div className="lp-rays-band__media" aria-hidden>
        <video
          ref={videoRef}
          className="lp-rays-band__video"
          muted
          loop
          playsInline
          preload="auto"
          autoPlay={!reduce}
          disablePictureInPicture
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
        <div className="lp-rays-band__scrim" />
        <div className="lp-rays-band__grid" />
      </div>

      <div className="lp-site-col">
        <div className="lp-inset lp-rays-band__inner">
          <ScrollReveal>
            <div className="lp-rays-band__trust">
              <span className="lp-rays-band__badge">
                <span className="lp-rays-band__stars" aria-hidden>
                  ★★★★★
                </span>
                <span className="sr-only">Five out of five</span>
                100% harness-backed
              </span>
              <span className="lp-rays-band__caption">{site.raysEyebrow}</span>
            </div>
            <p className="lp-rays-band__kicker">{site.raysTrustLabel}</p>
            <h2 id="rays-band-title" className="lp-rays-band__title">
              {site.raysHeadlineLines.map((line) => (
                <span key={line} className="lp-rays-band__title-line">
                  {line}
                </span>
              ))}
            </h2>
            <div className="lp-rays-band__actions">
              <a href={practiceUrl} className="lp-btn lp-btn--rays">
                Start practice
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}