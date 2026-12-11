import { AiWarssLogo } from "@/components/brand/ai-warss-logo";
import "./global-loader.css";

type GlobalLoaderProps = {
  label?: string;
  /** Fixed overlay over the whole viewport. Only for screens with no shell yet. */
  fullPage?: boolean;
  /** Fills the content area instead, so a persistent shell stays visible. */
  contained?: boolean;
  /** Dashboard / platform styling (theme tokens). Default on fullPage. */
  platform?: boolean;
};

function LoaderDocument({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 56"
      className={className}
      aria-hidden
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 4h22l10 10v40a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
        className="lp-loader-doc-sheet"
      />
      <path d="M30 4v10h10" className="lp-loader-doc-fold" />
      <rect x="12" y="22" width="20" height="2.5" rx="1.25" className="lp-loader-doc-line" />
      <rect x="12" y="29" width="16" height="2.5" rx="1.25" className="lp-loader-doc-line" />
      <rect x="12" y="36" width="22" height="2.5" rx="1.25" className="lp-loader-doc-line" />
      <rect x="12" y="43" width="14" height="2.5" rx="1.25" className="lp-loader-doc-line" />
    </svg>
  );
}

function LoaderMagnifier() {
  return (
    <svg
      viewBox="0 0 80 80"
      className="lp-loader-magnifier-svg"
      aria-hidden
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="34" cy="34" r="22" className="lp-loader-mag-ring" strokeWidth="5" />
      <path d="M50 50 L68 68" className="lp-loader-mag-handle" strokeWidth="6" strokeLinecap="round" />
      <circle cx="34" cy="34" r="14" className="lp-loader-mag-glass" />
    </svg>
  );
}

function LoaderOrbitRing() {
  return (
    <svg className="lp-loader-orbit" viewBox="0 0 200 200" aria-hidden>
      <circle className="lp-loader-orbit-track" cx="100" cy="100" r="88" />
      <circle className="lp-loader-orbit-arc" cx="100" cy="100" r="88" />
    </svg>
  );
}

function LoaderMotion({ usePlatform, docs }: { usePlatform: boolean; docs: number[] }) {
  return (
    <div className="lp-loader-hero">
      {usePlatform ? <LoaderOrbitRing /> : null}
      <div className="lp-loader-scan" aria-hidden>
        <div className="lp-loader-scan-vignette" />
        <div className="lp-loader-scan-track-wrap">
          <div className="lp-loader-scan-track">
            {docs.map((i) => (
              <LoaderDocument key={`a-${i}`} className="lp-loader-doc" />
            ))}
            {docs.map((i) => (
              <LoaderDocument key={`b-${i}`} className="lp-loader-doc" />
            ))}
          </div>
        </div>
        <div className="lp-loader-scan-lens">
          <LoaderMagnifier />
        </div>
      </div>
    </div>
  );
}

export function GlobalLoader({
  label = "Loading…",
  fullPage = false,
  contained = false,
  platform,
}: GlobalLoaderProps) {
  const usePlatform = platform ?? fullPage;
  const immersive = usePlatform;
  const docs = Array.from({ length: 8 }, (_, i) => i);

  return (
    <div
      className={`lp-loader${fullPage ? " lp-loader--page" : ""}${
        contained ? " lp-loader--content" : ""
      }${usePlatform ? " lp-loader--platform" : ""}${immersive ? " lp-loader--immersive" : ""}`}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      {immersive ? (
        <div className="lp-loader-stage" aria-hidden>
          <div className="lp-loader-orb lp-loader-orb--a" />
          <div className="lp-loader-orb lp-loader-orb--b" />
          <div className="lp-loader-grid" />
        </div>
      ) : null}

      {usePlatform ? (
        <div className="lp-loader-inner">
          <AiWarssLogo size="sm" showWordmark className="lp-loader-brand" />
          <LoaderMotion usePlatform docs={docs} />
          {label ? <p className="lp-loader-label">{label}</p> : null}
          <p className="lp-loader-hint">Warming up your workspace…</p>
          <div className="lp-loader-progress" aria-hidden>
            <span />
          </div>
        </div>
      ) : (
        <>
          <LoaderMotion usePlatform={false} docs={docs} />
          {label ? <p className="lp-loader-label">{label}</p> : null}
        </>
      )}
    </div>
  );
}