"use client";

import { CountrySelect } from "@/components/ui/country-select";
import { cn } from "@/lib/utils";

type OutlinedCountryFieldProps = {
  value: string;
  onChange: (countryName: string) => void;
  disabled?: boolean;
  error?: string;
  label?: string;
};

export function OutlinedCountryField({
  value,
  onChange,
  disabled,
  error,
  label = "Country",
}: OutlinedCountryFieldProps) {
  return (
    <div className="relative pt-1">
      <span
        className="pointer-events-none absolute left-3 top-0 z-[2] bg-platform-card px-1 text-xs leading-none text-platform-muted"
        aria-hidden
      >
        {label}
      </span>
      <CountrySelect
        value={value}
        onChange={onChange}
        disabled={disabled}
        placeholder="Select country"
        className={cn(
          "[&_.lp-country-select-btn]:h-12 [&_.lp-country-select-btn]:rounded-xl",
          "[&_.lp-country-select-btn]:border-platform-border [&_.lp-country-select-btn]:bg-platform-input",
          "[&_.lp-country-select-btn]:pt-4 [&_.lp-country-select-btn]:text-base [&_.lp-country-select-btn]:text-platform-text",
          "[&_.lp-country-select-btn]:hover:border-platform-muted [&_.lp-country-select-btn]:focus:border-platform-accent",
          error && "[&_.lp-country-select-btn]:border-platform-danger",
        )}
      />
      {error ? (
        <p className="mt-1.5 min-h-[18px] text-xs text-platform-danger">{error}</p>
      ) : (
        <span className="mt-1.5 block min-h-[18px]" aria-hidden />
      )}
    </div>
  );
}