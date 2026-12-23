"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PracticeHubSkeleton } from "@/features/practice-hub/components/practice-hub-skeleton";
import { useAuthSession } from "@/features/auth/use-auth-session";
import {
  filterPracticeProblems,
  practiceTabCounts,
} from "@/features/practice-hub/filter-problems";
import { CatalogLayoutToggle } from "@/components/layout/catalog-layout-toggle";
import { ProblemGrid } from "@/features/practice-hub/components/problem-grid";
import { ProblemSearch } from "@/features/practice-hub/components/problem-search";
import { ProblemTable } from "@/features/practice-hub/components/problem-table";
import { ProblemTabs } from "@/features/practice-hub/components/problem-tabs";
import { usePracticeProblems } from "@/features/practice-hub/use-practice-problems";
import type { PracticeLayoutView, PracticeTab } from "@/features/practice-hub/types";

const TAB_IDS: PracticeTab[] = ["all", "rag", "guardrails", "agent", "todo", "solved"];

function parseTab(raw: string | null): PracticeTab {
  if (raw && TAB_IDS.includes(raw as PracticeTab)) {
    return raw as PracticeTab;
  }
  return "all";
}

function parseLayout(raw: string | null): PracticeLayoutView {
  return raw === "table" ? "table" : "grid";
}

const SEARCH_PLACEHOLDER: Record<PracticeTab, string> = {
  all: "Search hands-on labs and challenges",
  rag: "Search RAG labs",
  guardrails: "Search guardrails labs",
  agent: "Search agent labs",
  todo: "Search labs you have not cleared",
  solved: "Search labs you solved",
};

export function PracticeHubView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab = parseTab(searchParams.get("tab"));
  const layout = parseLayout(searchParams.get("view"));
  const [query, setQuery] = useState(() => searchParams.get("q")?.trim() ?? "");
  const { user: sessionUser, resolved: sessionResolved } = useAuthSession();
  const { problems, error, loading } = usePracticeProblems();

  useEffect(() => {
    document.documentElement.dataset.workspace = "dashboard";
    return () => {
      delete document.documentElement.dataset.workspace;
    };
  }, []);

  const setTab = useCallback(
    (next: PracticeTab) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("tab", next);
      router.replace(`?${params.toString()}`, { scroll: false });
      setQuery("");
    },
    [router, searchParams],
  );

  const setLayout = useCallback(
    (next: PracticeLayoutView) => {
      const params = new URLSearchParams(searchParams.toString());
      if (next === "grid") {
        params.delete("view");
      } else {
        params.set("view", next);
      }
      router.replace(`?${params.toString()}`, { scroll: false });
    },
    [router, searchParams],
  );

  const tabCounts = useMemo(
    () => (problems ? practiceTabCounts(problems) : null),
    [problems],
  );

  const filtered = useMemo(() => {
    if (!problems) {
      return [];
    }
    return filterPracticeProblems(problems, tab, query);
  }, [problems, query, tab]);

  const bootstrapping = !sessionResolved || !sessionUser || loading;

  if (bootstrapping) {
    return <PracticeHubSkeleton />;
  }

  return (
    <main className="lp-dash-figma-main lp-practice-hub !gap-0 !pb-16 !pt-6">
      <div className="lp-practice-hub-toolbar flex flex-row items-center gap-3">
        <div className="min-w-0 shrink overflow-hidden">
          <ProblemTabs tab={tab} counts={tabCounts ?? undefined} onTab={setTab} />
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <ProblemSearch
            value={query}
            onChange={setQuery}
            placeholder={SEARCH_PLACEHOLDER[tab]}
          />
          <CatalogLayoutToggle
            view={layout}
            onChange={setLayout}
            label="Practice catalog layout"
          />
        </div>
      </div>
      {error ? (
        <p className="py-16 text-center text-sm text-platform-muted">
          Could not load problems. Check the API and refresh.
        </p>
      ) : layout === "table" ? (
        <ProblemTable problems={filtered} />
      ) : (
        <ProblemGrid problems={filtered} />
      )}
    </main>
  );
}
