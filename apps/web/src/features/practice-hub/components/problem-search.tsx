"use client";

import { Search, X } from "lucide-react";

type ProblemSearchProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function ProblemSearch({
  value,
  onChange,
  placeholder = "Search hands-on labs and challenges",
}: ProblemSearchProps) {
  return (
    <label className="lp-practice-hub-search-wrap relative block w-[min(100%,22rem)] shrink-0 sm:w-[26rem] lg:w-[28rem]">
      <Search
        className="lp-practice-hub-search-icon pointer-events-none absolute left-3.5 top-1/2 size-[1.05rem] -translate-y-1/2"
        strokeWidth={2.25}
        aria-hidden
      />
      <span className="sr-only">Search problems</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="lp-practice-hub-search h-11 w-full rounded-sm border pl-10 pr-10 text-sm font-medium tracking-[0.01em] outline-none transition-[border-color,box-shadow,background-color]"
      />
      {value ? (
        <button
          type="button"
          className="lp-practice-hub-search-clear absolute right-2.5 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-sm transition-colors"
          aria-label="Clear search"
          onClick={() => onChange("")}
        >
          <X className="size-3.5" strokeWidth={2.4} aria-hidden />
        </button>
      ) : null}
    </label>
  );
}
