import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function strokeIcon(props: IconProps) {
  return {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function StripIconRag(props: IconProps) {
  return (
    <svg {...strokeIcon(props)}>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
      <path d="M8 11h6M11 8v6" />
    </svg>
  );
}

export function StripIconGuardrails(props: IconProps) {
  return (
    <svg {...strokeIcon(props)}>
      <path d="M12 3l7 3v6c0 4.2-3 7.4-7 9-4-1.6-7-4.8-7-9V6l7-3z" />
      <path d="M9.5 12.2l1.8 1.8 3.5-3.6" />
    </svg>
  );
}

export function StripIconEval(props: IconProps) {
  return (
    <svg {...strokeIcon(props)}>
      <path d="M4 19h16" />
      <path d="M7 16V9M12 16V6M17 16v-4" />
    </svg>
  );
}

export function StripIconAgent(props: IconProps) {
  return (
    <svg {...strokeIcon(props)}>
      <rect x="5" y="8" width="14" height="10" rx="2" />
      <path d="M9 8V6a3 3 0 016 0v2" />
      <circle cx="10" cy="13" r="1" fill="currentColor" stroke="none" />
      <circle cx="14" cy="13" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function StripIconRedTeam(props: IconProps) {
  return (
    <svg {...strokeIcon(props)}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 4v2M12 18v2M4 12h2M18 12h2" />
    </svg>
  );
}

export function StripIconCtf(props: IconProps) {
  return (
    <svg {...strokeIcon(props)}>
      <path d="M6 4h9l3 3v13H6z" />
      <path d="M15 4v4h4" />
      <path d="M9 13h6M9 17h4" />
    </svg>
  );
}

export function StripIconTrace(props: IconProps) {
  return (
    <svg {...strokeIcon(props)}>
      <path d="M4 17l4-5 4 3 4-7 4 5" />
      <path d="M4 20h16" />
    </svg>
  );
}

export function StripIconHidden(props: IconProps) {
  return (
    <svg {...strokeIcon(props)}>
      <path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z" />
      <path d="M9.5 9.5l5 5M14.5 9.5l-5 5" />
    </svg>
  );
}