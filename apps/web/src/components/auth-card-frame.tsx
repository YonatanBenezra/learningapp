"use client";

import type { FormEventHandler, ReactNode } from "react";
import { useId } from "react";
import { cn } from "@/lib/utils";

const BRAND = "#ff4d4d";

export const authGridStyle = {
  backgroundColor: "#0b121f",
  backgroundImage: `
    repeating-linear-gradient(0deg, transparent 0, transparent 26px, rgb(255 255 255 / 5%) 26px, rgb(255 255 255 / 5%) 27px),
    repeating-linear-gradient(90deg, transparent 0, transparent 72px, rgb(255 77 77 / 6%) 72px, rgb(255 77 77 / 6%) 75px)
  `,
} as const;

export const authInputClass =
  "h-[56px] w-full rounded-xl border border-[#263243] bg-[#1e2939] px-5 text-[16px] text-[#f4f4f4] placeholder:text-[#6a7a94] outline-none transition-shadow focus:border-[#ff4d4d] focus:ring-2 focus:ring-[#ff4d4d]/30";

export function authSubmitClass(disabled: boolean) {
  return cn(
    "box-border inline-flex shrink-0 appearance-none items-center justify-center",
    "min-h-[48px] rounded-full border-0 px-10 py-3",
    "text-[14px] font-bold uppercase leading-none tracking-wide",
    "whitespace-nowrap shadow-[0_8px_26px_rgba(255,77,77,0.4)]",
    "transition-[background-color,opacity,box-shadow]",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4d4d]",
    disabled
      ? "cursor-not-allowed bg-[#ff4d4d]/45 text-[#0b0b0e]/70 shadow-none"
      : "cursor-pointer bg-[#ff4d4d] text-[#0b0b0e] hover:bg-[#ff6b6b] hover:shadow-[0_10px_28px_rgba(255,77,77,0.5)]",
  );
}

function LowPolyMesh({ gradientId }: { gradientId: string }) {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 860 520"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id={gradientId} x1="100%" y1="0%" x2="55%" y2="100%">
          <stop offset="0%" stopColor="#5c1a2e" />
          <stop offset="35%" stopColor="#8b2435" />
          <stop offset="62%" stopColor="#3d2a4a" />
          <stop offset="100%" stopColor="#1e2939" />
        </linearGradient>
      </defs>
      <rect width="860" height="520" fill={`url(#${gradientId})`} />
      <polygon points="280,0 860,0 860,140 520,0" fill={BRAND} fillOpacity="0.42" />
      <polygon points="520,0 860,140 860,280 380,40" fill="#c93a3a" fillOpacity="0.38" />
      <polygon points="380,40 860,280 860,400 300,120" fill="#5b3d6e" fillOpacity="0.45" />
      <polygon points="300,120 860,400 860,520 260,220" fill="#2a3448" fillOpacity="0.5" />
      <polygon points="260,220 860,520 320,520 240,360" fill="#242f40" fillOpacity="0.55" />
      <polygon points="320,520 860,520 780,420" fill={BRAND} fillOpacity="0.35" />
    </svg>
  );
}

type AuthCardFrameProps = {
  srTitle: string;
  heroTitle: ReactNode;
  heroBody: string;
  heroHeadingId: string;
  cardMinHeight?: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
  children: ReactNode;
};

export function AuthCardFrame({
  srTitle,
  heroTitle,
  heroBody,
  heroHeadingId,
  cardMinHeight = "md:min-h-[600px] md:h-[600px]",
  onSubmit,
  children,
}: AuthCardFrameProps) {
  const meshMainId = useId().replace(/:/g, "");
  const meshMobileId = useId().replace(/:/g, "");

  return (
    <div
      className="relative flex min-h-dvh items-center justify-center px-4 py-8"
      style={authGridStyle}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgb(255_77_77_/_12%),transparent_55%)]"
        aria-hidden
      />
      <h1 className="sr-only">{srTitle}</h1>

      <div className="relative z-10 w-full max-w-[960px] rounded-none shadow-2xl shadow-black/40 ring-1 ring-white/5">
        <div className="relative h-36 overflow-hidden md:hidden">
          <LowPolyMesh gradientId={meshMobileId} />
          <div className="absolute inset-0 bg-gradient-to-br from-[#ff4d4d]/25 to-transparent" aria-hidden />
          <div className="absolute right-6 top-1/2 -translate-y-1/2 text-right text-2xl font-bold leading-tight text-white">
            {heroTitle}
          </div>
        </div>

        <div className={cn("relative h-auto min-h-[480px] rounded-none bg-[#141d2b]", cardMinHeight)}>
          <div
            className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden md:block"
            style={{ clipPath: "polygon(38% 0, 100% 0, 100% 100%, 95% 100%)" }}
            aria-hidden
          >
            <LowPolyMesh gradientId={meshMainId} />
            <div className="absolute inset-0 bg-gradient-to-br from-[#ff4d4d]/20 via-transparent to-transparent" />
          </div>

          <aside
            className="pointer-events-none absolute right-8 top-[52px] z-10 hidden max-w-[260px] text-right text-white md:block"
            aria-labelledby={heroHeadingId}
          >
            <h2 id={heroHeadingId} className="text-[56px] font-bold leading-[1.05] tracking-tight">
              {heroTitle}
            </h2>
            <p className="mt-4 text-[12px] leading-relaxed text-white/90">{heroBody}</p>
          </aside>

          <form
            onSubmit={onSubmit}
            className="relative z-20 flex h-full flex-col py-10 pl-10 pr-10 md:py-12 md:pl-12"
            noValidate
          >
            {children}
          </form>
        </div>
      </div>
    </div>
  );
}