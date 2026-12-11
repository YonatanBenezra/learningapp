"use client";

import type { ProfileWorkspace } from "@/features/profile/platform/types";

type ProfileCompletionCardProps = {
  data: ProfileWorkspace;
  onAdd: (kind: "summary" | "socials" | "interests" | "skills") => void;
};

type CheckItem = {
  id: string;
  label: string;
  hint: string;
  done: boolean;
  action?: () => void;
};

export function ProfileCompletionCard({ data, onAdd }: ProfileCompletionCardProps) {
  const items: CheckItem[] = [
    {
      id: "summary",
      label: "Write a short summary",
      hint: "What you work on, in 2–3 lines",
      done: Boolean(data.summary?.trim()),
      action: () => onAdd("summary"),
    },
    {
      id: "socials",
      label: "Add social links",
      hint: "GitHub, LinkedIn or your site",
      done: data.socials.length > 0,
      action: () => onAdd("socials"),
    },
    {
      id: "interests",
      label: "Pick top interests",
      hint: "RAG, prompt injection, evals",
      done: data.interests.length > 0,
      action: () => onAdd("interests"),
    },
    {
      id: "country",
      label: "Add your country",
      hint: "Shown under your name",
      done: Boolean(data.country?.trim()),
    },
    {
      id: "skills",
      label: "Add skills",
      hint: "Attack, defense, retrieval, engineering",
      done: data.skills.length > 0,
      action: () => onAdd("skills"),
    },
    {
      id: "job",
      label: "Add job title",
      hint: "Role shown on your profile",
      done: Boolean(data.accountSettings?.jobTitle?.trim()),
    },
    {
      id: "avatar",
      label: "Upload an avatar",
      hint: "Helps others recognize you",
      done: Boolean(data.avatar),
    },
    {
      id: "public",
      label: "Publish your profile",
      hint: "Share your ranking and badges",
      done: data.published,
    },
  ];

  const doneCount = items.filter((i) => i.done).length;
  const pct = Math.round((doneCount / items.length) * 100);

  return (
    <section className="lp-pf-widget">
      <header className="lp-pf-widget-head">
        <h3>Finish your profile</h3>
        <span className="lp-pf-widget-meta">
          {doneCount} of {items.length} done
        </span>
      </header>
      <div
        className="lp-pf-completion-track"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span style={{ width: `${pct}%` }} />
      </div>
      <ul className="lp-pf-completion-list">
        {items.map((item) => (
          <li key={item.id} className={item.done ? "is-done" : undefined}>
            <span className="lp-pf-completion-check" aria-hidden>
              {item.done ? "✓" : ""}
            </span>
            <div className="min-w-0 flex-1">
              <p className="lp-pf-completion-label">{item.label}</p>
              <p className="lp-pf-completion-hint">{item.hint}</p>
            </div>
            {!item.done && item.action ? (
              <button type="button" className="lp-pf-completion-action" onClick={item.action}>
                Add
              </button>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}