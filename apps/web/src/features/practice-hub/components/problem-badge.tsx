import { cn } from "@/lib/utils";

type ProblemBadgeProps = {
  children: string;
  tone?: "featured" | "mcp" | "solved" | "difficulty";
};

export function ProblemBadge({ children, tone = "mcp" }: ProblemBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-[22px] items-center rounded px-2 text-[11px] font-semibold uppercase tracking-[0.5px]",
        tone === "featured" && "bg-platform-badge-featured-bg text-platform-badge-featured-text",
        tone === "mcp" && "bg-platform-badge-mcp-bg text-platform-badge-mcp-text",
        tone === "solved" && "bg-[var(--platform-badge-featured-bg)] text-[var(--platform-badge-featured-text)]",
        tone === "difficulty" && "bg-[var(--platform-badge-mcp-bg)] text-[var(--platform-badge-mcp-text)]",
      )}
    >
      {children}
    </span>
  );
}
