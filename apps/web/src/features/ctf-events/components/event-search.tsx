"use client";

import { Search, X } from "lucide-react";

type EventSearchProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function EventSearch({
  value,
  onChange,
  placeholder = "Search live capture the flag events",
}: EventSearchProps) {
  return (
    <label className="lp-ctf-search-wrap relative block w-[min(100%,22rem)] shrink-0 sm:w-[26rem] lg:w-[28rem]">
      <Search
        className="lp-ctf-search-icon pointer-events-none absolute left-3.5 top-1/2 size-[1.05rem] -translate-y-1/2"
        strokeWidth={2.25}
        aria-hidden
      />
      <span className="sr-only">Search events</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="lp-ctf-search h-11 w-full rounded-sm border pl-10 pr-10 text-sm font-medium tracking-[0.01em] outline-none transition-[border-color,box-shadow,background-color]"
      />
      {value ? (
        <button
          type="button"
          className="lp-ctf-search-clear absolute right-2.5 top-1/2 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-sm transition-colors"
          aria-label="Clear search"
          onClick={() => onChange("")}
        >
          <X className="size-3.5" strokeWidth={2.4} aria-hidden />
        </button>
      ) : null}
    </label>
  );
}
