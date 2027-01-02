"use client";

import Image from "next/image";
import { Box } from "lucide-react";
import { cn } from "@/lib/utils";

type FlagProps = {
  country: string;
  size?: number;
  className?: string;
};

export function Flag({ country, size = 18, className }: FlagProps) {
  const code = country.toUpperCase();
  if (code === "WO" || code === "XX" || code.length !== 2) {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--ap-accent)_30%,transparent)] bg-[color-mix(in_srgb,var(--ap-accent)_10%,transparent)]",
          className,
        )}
        style={{ width: size, height: size }}
        title="Worldwide"
      >
        <Box className="size-[55%] text-[var(--ap-accent)]" strokeWidth={2.25} aria-hidden />
      </span>
    );
  }

  return (
    <Image
      src={`https://flagcdn.com/w40/${code.toLowerCase()}.png`}
      alt=""
      width={size}
      height={size}
      className={cn("shrink-0 rounded-full object-cover", className)}
      style={{ width: size, height: size }}
      unoptimized
    />
  );
}
