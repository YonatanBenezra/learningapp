import Link from "next/link";
import { routes } from "@/config/routes";
import "@/features/home/ai-warss-hero.css";

export function AiWarssHero() {
  return (
    <section
      className="ai-warss-hero relative w-full overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div className="ai-warss-hero-bg-wrap ai-warss-hero-media-layer pointer-events-none overflow-hidden" aria-hidden>
        <img
          src="/images/hero-bg.webp"
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="ai-warss-hero-bg-img h-full w-full object-cover"
        />
      </div>

      <div className="ai-warss-hero-overlay-scrim ai-warss-hero-media-layer pointer-events-none" aria-hidden />
      <div
        className="ai-warss-hero-media-layer pointer-events-none bg-gradient-to-r from-[rgba(20,29,43,0.85)] from-0% via-transparent via-55% to-transparent"
        aria-hidden
      />
      <div className="ai-warss-hero-blend-bottom pointer-events-none absolute inset-x-0 bottom-0" aria-hidden />

      <div className="ai-warss-hero-inner ai-warss-hero-inner--layout relative z-10 flex w-full flex-col justify-start">
        <div className="max-w-[800px]">
          <h1
            id="hero-title"
            className="ai-warss-hero-anim font-sans text-[34px] font-normal leading-[1.2] text-[#F4F4F4] md:text-[44px] lg:text-[60px] lg:leading-[75px]"
            style={{ fontFamily: '"Neue Haas Unica", "Inter", sans-serif' }}
          >
            Practice AI engineering
            <br />
            at production scale
          </h1>

          <p
            className="ai-warss-hero-anim ai-warss-hero-anim-delay-1 mt-10 max-w-[768px] font-sans text-base font-normal leading-[1.6] text-[#F4F4F4] md:text-lg lg:text-[20px] lg:leading-[32.5px]"
            style={{ fontFamily: '"Neue Haas Unica", "Inter", sans-serif' }}
          >
            Graded RAG, eval, and guardrails labs with hidden test sets and full
            traces—built for teams who ship real AI systems, not toy demos.
          </p>

          <div className="ai-warss-hero-anim ai-warss-hero-anim-delay-2 mt-14 flex flex-col gap-4 max-sm:w-full sm:flex-row sm:items-center">
            <Link
              href={routes.signUp}
              className="ai-warss-hero-btn-primary inline-flex h-12 w-full items-center justify-center rounded-[4px] bg-[#FF6B6B] px-6 py-3 text-base font-medium text-[#121C2B] transition-all duration-200 ease-in-out hover:bg-[#FF4D4D] hover:shadow-[0_0_16px_rgba(255, 77, 77,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D4D] sm:w-auto"
            >
              Get started
            </Link>
            <Link
              href={routes.signUp}
              className="ai-warss-hero-btn-secondary inline-flex h-12 w-full items-center justify-center rounded-[4px] bg-[#242F40] px-6 py-3 text-base font-medium text-[#F4F4F4] transition-all duration-200 ease-in-out hover:bg-[#2E3B50] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4D4D] sm:w-auto"
            >
              Browse problems
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
