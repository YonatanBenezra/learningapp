"use client";

import { LayoutGrid, Table2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type CatalogLayoutView = "grid" | "table";

export function CatalogLayoutToggle({
  view,
  onChange,
  label = "Catalog layout",
}: {
  view: CatalogLayoutView;
  onChange: (view: CatalogLayoutView) => void;
  label?: string;
}) {
  return (
    <div className="lp-catalog-layout-toggle" role="group" aria-label={label}>
      <button
        type="button"
        aria-pressed={view === "grid"}
        aria-label="Grid view"
        title="Grid view"
        className={cn(view === "grid" && "is-active")}
        onClick={() => onChange("grid")}
      >
        <LayoutGrid className="size-4" strokeWidth={2} aria-hidden />
      </button>
      <button
        type="button"
        aria-pressed={view === "table"}
        aria-label="Table view"
        title="Table view"
        className={cn(view === "table" && "is-active")}
        onClick={() => onChange("table")}
      >
        <Table2 className="size-4" strokeWidth={2} aria-hidden />
      </button>
    </div>
  );
}