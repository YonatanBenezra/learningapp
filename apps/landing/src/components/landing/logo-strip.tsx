"use client";

import { useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import {
  StripIconAgent,
  StripIconCtf,
  StripIconEval,
  StripIconGuardrails,
  StripIconHidden,
  StripIconRag,
  StripIconRedTeam,
  StripIconTrace,
} from "./logo-strip-icons";

const STRIP_ITEMS: { label: string; icon: ReactNode }[] = [
  { label: "RAG & retrieval", icon: <StripIconRag /> },
  { label: "Guardrails", icon: <StripIconGuardrails /> },
  { label: "Eval slices", icon: <StripIconEval /> },
  { label: "Agent control", icon: <StripIconAgent /> },
  { label: "Red team", icon: <StripIconRedTeam /> },
  { label: "CTF arena", icon: <StripIconCtf /> },
  { label: "Trace grading", icon: <StripIconTrace /> },
  { label: "Hidden eval", icon: <StripIconHidden /> },
];

export function LogoStrip() {
  const reduce = useReducedMotion();
  const loop = reduce ? STRIP_ITEMS : [...STRIP_ITEMS, ...STRIP_ITEMS];

  return (
    <div className="lp-logo-strip-wrap" aria-hidden>
      <div className="lp-logo-strip">
        <div className={reduce ? "lp-logo-strip__track lp-logo-strip__track--static" : "lp-logo-strip__track"}>
          {loop.map((item, i) => (
            <span key={`${item.label}-${i}`} className="lp-logo-strip__item">
              <span className="lp-logo-strip__icon">{item.icon}</span>
              <span className="lp-logo-strip__label">{item.label}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="lp-logo-strip__scrollbar">
        <span className="lp-logo-strip__scrollbar-thumb" />
      </div>
    </div>
  );
}