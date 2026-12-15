import { AiWarssLogo } from "@/components/brand/ai-warss-logo";
import { cn } from "@/lib/utils";
import "./global-loader.css";

export type GlobalLoaderVariant = "auth" | "platform" | "inline";

const TICK_COUNT = 36;
const BAR_SEGMENT_COUNT = 26;

type GlobalLoaderProps = {
  label?: string;
  /** Secondary line; omitted by default on auth. Platform defaults to a workspace hint when unset. */
  hint?: string | null;
  fullPage?: boolean;
  contained?: boolean;
  variant?: GlobalLoaderVariant;
  /** @deprecated Use `variant="platform"` */
  platform?: boolean;
};

function SegmentedTickRing({ compact }: { compact?: boolean }) {
  return (
    <div
      className={cn("lp-seg-ring", compact && "lp-seg-ring--compact")}
      aria-hidden
    >
      {Array.from({ length: TICK_COUNT }, (_, i) => (
        <span
          key={i}
          className="lp-seg-tick"
          style={{ ["--lp-tick-i" as string]: i }}
        />
      ))}
    </div>
  );
}

function SegmentedCapsuleBar() {
  return (
    <div className="lp-seg-bar" aria-hidden>
      {Array.from({ length: BAR_SEGMENT_COUNT }, (_, i) => (
        <span
          key={i}
          className="lp-seg-bar-pill"
          style={{ ["--lp-pill-i" as string]: i }}
        />
      ))}
    </div>
  );
}

function resolveVariant({
  variant,
  platform,
  fullPage,
  contained,
}: Pick<GlobalLoaderProps, "variant" | "platform" | "fullPage" | "contained">): GlobalLoaderVariant {
  if (variant) {
    return variant;
  }
  if (platform === false) {
    return "inline";
  }
  if (platform || fullPage || contained) {
    return "platform";
  }
  return "inline";
}

export function GlobalLoader({
  label = "Loading…",
  hint,
  fullPage = false,
  contained = false,
  variant: variantProp,
  platform,
}: GlobalLoaderProps) {
  const variant = resolveVariant({ variant: variantProp, platform, fullPage, contained });
  const isAuth = variant === "auth";
  const isPlatform = variant === "platform";
  const isInline = variant === "inline";

  const hintText =
    hint === null ? null : hint ?? (isPlatform ? "Warming up your workspace…" : null);

  const showBrand = !isInline && (isAuth || isPlatform);
  const showCapsuleBar = !isInline;

  return (
    <div
      className={cn(
        "lp-loader",
        fullPage && "lp-loader--page",
        contained && "lp-loader--content",
        isAuth && "lp-loader--auth",
        isPlatform && "lp-loader--platform",
        isInline && "lp-loader--inline",
      )}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      {!isInline ? (
        <div className="lp-loader-stage" aria-hidden>
          <div className="lp-loader-glow lp-loader-glow--ember" />
          {isPlatform ? <div className="lp-loader-glow lp-loader-glow--soft" /> : null}
        </div>
      ) : null}

      <div className={cn("lp-loader-inner", isInline && "lp-loader-inner--inline")}>
        <div className={cn("lp-loader-stack", isInline && "lp-loader-stack--inline")}>
          {showBrand ? (
            <AiWarssLogo size="sm" showWordmark className="lp-loader-brand" />
          ) : null}

          <SegmentedTickRing compact={isInline} />

          {showCapsuleBar ? <SegmentedCapsuleBar /> : null}

          {label ? (
            <p className="lp-loader-label">
              <span className="lp-loader-label-text">{label}</span>
              {!isInline ? (
                <span className="lp-loader-label-dots" aria-hidden>
                  <span>.</span>
                  <span>.</span>
                  <span>.</span>
                </span>
              ) : null}
            </p>
          ) : null}
          {hintText ? <p className="lp-loader-hint">{hintText}</p> : null}
        </div>
      </div>
    </div>
  );
}