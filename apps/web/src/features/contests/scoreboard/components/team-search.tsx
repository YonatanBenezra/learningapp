"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { ChevronDown, Download, Search } from "lucide-react";

type TeamSearchProps = {
  query: string;
  onQueryChange: (q: string) => void;
  countries: string[];
  country: string;
  onCountryChange: (c: string) => void;
  showMe: boolean;
  onShowMeChange: (v: boolean) => void;
  exportHref: string;
  showCountryFilter?: boolean;
};

export function TeamSearch({
  query,
  onQueryChange,
  countries,
  country,
  onCountryChange,
  showMe,
  onShowMeChange,
  exportHref,
  showCountryFilter = false,
}: TeamSearchProps) {
  const [draft, setDraft] = useState(query);
  const toggleId = useId();

  useEffect(() => {
    const t = window.setTimeout(() => onQueryChange(draft.trim()), 250);
    return () => window.clearTimeout(t);
  }, [draft, onQueryChange]);

  const countryOptions = useMemo(
    () => ["ALL", ...countries.filter((c) => c !== "ALL").sort()],
    [countries],
  );

  return (
    <section className="lp-sb-container lp-sb-toolbar" aria-label="Filter standings">
      <p className="lp-sb-section-label lp-sb-toolbar__label">Full standings</p>
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
      <div className="relative min-w-0 flex-1">
        <input
          type="search"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Search operators"
          className="lp-sb-input"
          aria-label="Search operators"
        />
        <Search
          className="pointer-events-none absolute right-3 top-1/2 size-[18px] -translate-y-1/2 text-[var(--ap-text-muted)]"
          aria-hidden
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 md:shrink-0">
        {showCountryFilter ? (
          <label className="flex items-center gap-2 text-[13px] text-[var(--ap-text-secondary)]">
            <span className="sr-only">Filter by country</span>
            <div className="relative">
              <select
                value={country}
                onChange={(e) => onCountryChange(e.target.value)}
                className="lp-sb-select"
              >
                {countryOptions.map((c) => (
                  <option key={c} value={c}>
                    {c === "ALL" ? "All countries" : c}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-[var(--ap-text-muted)]"
                aria-hidden
              />
            </div>
          </label>
        ) : null}

        <a href={exportHref} className="lp-sb-btn-ghost">
          <Download className="size-4" aria-hidden />
          Export CSV
        </a>

        <label htmlFor={toggleId} className="flex cursor-pointer items-center gap-2 text-[13px] text-[var(--ap-text-secondary)]">
          <span>Show me</span>
          <button
            id={toggleId}
            type="button"
            role="switch"
            aria-checked={showMe}
            onClick={() => onShowMeChange(!showMe)}
            className={`relative h-6 w-11 rounded-full border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ap-accent)] ${
              showMe
                ? "border-[color-mix(in_srgb,var(--ap-accent)_50%,transparent)] bg-[color-mix(in_srgb,var(--ap-accent)_18%,var(--ap-surface))]"
                : "border-[var(--ap-border-input)] bg-[var(--ap-surface-elevated)]"
            }`}
          >
            <span
              className={`absolute top-0.5 size-5 rounded-full shadow transition-[left] ${
                showMe
                  ? "left-[22px] bg-[var(--ap-accent)]"
                  : "left-0.5 bg-[var(--ap-text)]"
              }`}
            />
          </button>
        </label>
      </div>
      </div>
    </section>
  );
}