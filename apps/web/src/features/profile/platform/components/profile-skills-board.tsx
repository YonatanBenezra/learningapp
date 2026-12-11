"use client";

import { GhostAddButton } from "@/features/profile/platform/components/profile-header";

const SKILL_GROUPS: { title: string; keywords: string[] }[] = [
  {
    title: "Attack",
    keywords: ["prompt injection", "indirect injection", "tool abuse", "red teaming", "jailbreak"],
  },
  {
    title: "Defense",
    keywords: [
      "guardrail",
      "defensive prompting",
      "agent security",
      "sandbox",
      "refusal",
    ],
  },
  {
    title: "Retrieval",
    keywords: ["rag", "vector", "chunking", "retrieval", "rerank"],
  },
  {
    title: "Engineering",
    keywords: ["cost", "pipeline", "evaluation", "eval", "fp", "fn"],
  },
];

function matchGroup(skill: string, keywords: string[]) {
  const lower = skill.toLowerCase();
  return keywords.some((k) => lower.includes(k) || k.includes(lower));
}

type ProfileSkillsBoardProps = {
  skills: string[];
  interests: string[];
  languages: string[];
  tools: string[];
  onEdit: () => void;
};

export function ProfileSkillsBoard({
  skills,
  interests,
  languages,
  tools,
  onEdit,
}: ProfileSkillsBoardProps) {
  const pool = [...new Set([...skills, ...interests])];
  const used = new Set<string>();

  const grouped = SKILL_GROUPS.map((group) => {
    const items = pool.filter((s) => {
      if (used.has(s)) return false;
      if (matchGroup(s, group.keywords)) {
        used.add(s);
        return true;
      }
      return false;
    });
    return { title: group.title, items };
  });

  const other = pool.filter((s) => !used.has(s));

  return (
    <section className="lp-pf-surface">
      <div className="lp-pf-surface-head">
        <div>
          <h2>Skills</h2>
          <p>Grouped by how you practice on AI Warss.</p>
        </div>
        <button type="button" className="lp-pf-text-btn" onClick={onEdit}>
          Edit skills
        </button>
      </div>

      <div className="lp-pf-skill-groups">
        {grouped.map((group) => (
          <div key={group.title} className="lp-pf-skill-group">
            <h3>{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.length > 0 ? (
                group.items.map((item) => (
                  <span key={item} className="lp-pf-chip">
                    {item}
                  </span>
                ))
              ) : (
                <span className="lp-pf-skill-empty">—</span>
              )}
            </div>
          </div>
        ))}

        {other.length > 0 ? (
          <div className="lp-pf-skill-group">
            <h3>Other</h3>
            <div className="flex flex-wrap gap-2">
              {other.map((item) => (
                <span key={item} className="lp-pf-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <div className="lp-pf-skill-group">
          <h3>Languages</h3>
          <div className="flex flex-wrap gap-2">
            {languages.length > 0 ? (
              languages.map((item) => (
                <span key={item} className="lp-pf-chip">
                  {item}
                </span>
              ))
            ) : (
              <span className="lp-pf-skill-empty">Add languages</span>
            )}
          </div>
        </div>

        <div className="lp-pf-skill-group">
          <h3>Toolstack</h3>
          <div className="flex flex-wrap gap-2">
            {tools.length > 0 ? (
              tools.map((item) => (
                <span key={item} className="lp-pf-chip">
                  {item}
                </span>
              ))
            ) : (
              <span className="lp-pf-skill-empty">Add tools</span>
            )}
          </div>
        </div>
      </div>

      {skills.length === 0 && interests.length === 0 ? (
        <GhostAddButton label="Add skills" onClick={onEdit} />
      ) : null}
    </section>
  );
}