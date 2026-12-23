"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

const SPOT_OFF = -9999;
const POS_LERP = 0.11;
const OPACITY_LERP = 0.14;
const OPACITY_HIDE = 0.012;

/** Halftone + orange dot spotlight under cursor (--lp-spot-* on `.lp-hero-stage`). */
export function HeroStageBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const ambient = rootRef.current;
    const stage = ambient?.closest<HTMLElement>(".lp-hero-stage");
    if (!stage) {
      return;
    }

    const setSpotVars = (x: number, y: number, opacity: number) => {
      stage.style.setProperty("--lp-spot-x", `${x}px`);
      stage.style.setProperty("--lp-spot-y", `${y}px`);
      stage.style.setProperty("--lp-spot-opacity", String(opacity));
    };

    if (reduce) {
      setSpotVars(SPOT_OFF, SPOT_OFF, 0);
      return;
    }

    const target = { x: SPOT_OFF, y: SPOT_OFF };
    const current = { x: SPOT_OFF, y: SPOT_OFF };
    let opacityTarget = 0;
    let opacityCurrent = 0;
    let rafId = 0;
    let active = false;

    const tick = () => {
      current.x += (target.x - current.x) * POS_LERP;
      current.y += (target.y - current.y) * POS_LERP;
      opacityCurrent += (opacityTarget - opacityCurrent) * OPACITY_LERP;

      if (!active && opacityTarget === 0 && opacityCurrent < OPACITY_HIDE) {
        opacityCurrent = 0;
        current.x = SPOT_OFF;
        current.y = SPOT_OFF;
      }

      setSpotVars(current.x, current.y, opacityCurrent);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      target.x = event.clientX - rect.left;
      target.y = event.clientY - rect.top;
      active = true;
      opacityTarget = 1;
    };

    const onEnter = (event: PointerEvent) => {
      onMove(event);
    };

    const onLeave = () => {
      active = false;
      opacityTarget = 0;
    };

    stage.addEventListener("pointerenter", onEnter, { passive: true });
    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      onLeave();
      setSpotVars(SPOT_OFF, SPOT_OFF, 0);
      stage.removeEventListener("pointerenter", onEnter);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce]);

  return (
    <div ref={rootRef} className="lp-hero-stage__ambient" aria-hidden>
      <div className="lp-hero-stage__halftone-spot" />
      <div className="lp-hero-stage__halftone">
        <div className="lp-hero-stage__halftone-frame">
          <div className="lp-hero-stage__halftone-dots lp-hero-stage__halftone-dots--core" />
          <div className="lp-hero-stage__halftone-dots lp-hero-stage__halftone-dots--soft" />
        </div>
      </div>
    </div>
  );
}