"use client";

import { Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SettingsButtonVariant = "secondary" | "large" | "danger-ghost" | "danger-icon" | "ghost";

type SettingsButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: SettingsButtonVariant;
  loading?: boolean;
  children?: ReactNode;
};

const variantClass: Record<SettingsButtonVariant, string> = {
  secondary:
    "h-10 px-5 bg-platform-input text-sm font-medium text-platform-text hover:bg-platform-card-hover disabled:text-platform-muted",
  large: "h-11 px-6 text-base font-medium disabled:text-platform-muted",
  "danger-ghost":
    "h-10 px-3 bg-transparent text-sm font-medium text-platform-danger hover:bg-platform-danger/10 disabled:text-platform-muted",
  "danger-icon":
    "size-10 bg-platform-danger text-platform-accent-on hover:opacity-90 disabled:opacity-50",
  ghost:
    "h-10 px-3 bg-transparent text-sm font-medium text-platform-text hover:bg-platform-input disabled:text-platform-muted",
};

export function SettingsButton({
  variant = "secondary",
  loading,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: SettingsButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-lg transition-colors",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-platform-accent",
        "disabled:cursor-not-allowed",
        variantClass[variant],
        className,
      )}
      {...props}
    >
      {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : null}
      {children}
    </button>
  );
}