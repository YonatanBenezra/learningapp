"use client";

import type { InputHTMLAttributes, ReactNode } from "react";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type FilledFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  leftIcon?: ReactNode;
  error?: string;
};

export const FilledField = forwardRef<HTMLInputElement, FilledFieldProps>(function FilledField(
  { label, leftIcon, error, className, id, ...props },
  ref,
) {
  return (
    <div className={className}>
      {label ? (
        <label htmlFor={id} className="mb-2 block text-sm font-medium text-platform-text">
          {label}
        </label>
      ) : null}
      <div className="relative">
        {leftIcon ? (
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-platform-muted">
            {leftIcon}
          </span>
        ) : null}
        <input
          ref={ref}
          id={id}
          className={cn(
            "h-10 w-full rounded-lg border border-platform-border bg-platform-input text-sm text-platform-text outline-none transition-colors",
            "placeholder:text-platform-muted",
            leftIcon ? "pl-10 pr-4" : "px-4",
            "focus-visible:border-platform-accent focus-visible:ring-1 focus-visible:ring-platform-accent/25",
            error && "border-platform-danger ring-1 ring-platform-danger/30",
          )}
          {...props}
        />
      </div>
      {error ? <p className="mt-1.5 text-xs text-platform-danger">{error}</p> : null}
    </div>
  );
});