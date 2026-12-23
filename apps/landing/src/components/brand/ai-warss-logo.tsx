import { site } from "@/config/site";

type AiWarssLogoProps = {
  size?: "sm" | "md" | "foot";
  className?: string;
  showWordmark?: boolean;
  withTagline?: boolean;
};

const sizes = {
  sm: "h-9 w-auto max-w-[min(100%,15rem)]",
  md: "h-10 w-auto max-w-[min(100%,17rem)]",
  foot: "h-7 w-auto max-w-[12rem]",
} as const;

const stackedSizes = {
  sm: "h-10 w-auto max-w-[min(100%,8.5rem)]",
  md: "h-11 w-auto max-w-[min(100%,9.5rem)]",
  foot: "h-9 w-auto max-w-[8rem]",
} as const;

/**
 * Same assets + theme swap as `apps/web` {@link AiWarssLogo}.
 */
export function AiWarssLogo({
  size = "md",
  className = "",
  withTagline = false,
}: AiWarssLogoProps) {
  const dim = withTagline ? stackedSizes[size] : sizes[size];

  const darkSrc = withTagline
    ? "/brand/ai-warss-stacked-white-on-dark.svg"
    : "/brand/ai-warss-horizontal-white-on-dark.svg";
  const lightSrc = withTagline
    ? "/brand/ai-warss-stacked-red-on-white.svg"
    : "/brand/ai-warss-horizontal-red-on-white.svg";
  const width = withTagline ? 400 : 870;
  const height = withTagline ? 400 : 220;

  return (
    <span
      className={`lp-brand-logo inline-flex items-center ${className}`.trim()}
      role="img"
      aria-label={site.name}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={darkSrc}
        alt=""
        width={width}
        height={height}
        className={`lp-brand-logo-dark shrink-0 object-contain object-left ${dim}`}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={lightSrc}
        alt=""
        width={width}
        height={height}
        className={`lp-brand-logo-light shrink-0 object-contain object-left ${dim}`}
      />
    </span>
  );
}