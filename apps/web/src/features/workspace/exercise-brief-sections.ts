import { SIMULATOR_LABELS } from "@/config/simulators";
import type { Exercise } from "@/types/exercise";

type SchemaProperty = {
  type?: string;
  minimum?: number;
  maximum?: number;
  enum?: unknown[];
  default?: unknown;
  description?: string;
};

type SubmissionSchema = {
  required?: string[];
  properties?: Record<string, SchemaProperty>;
};

export type SubmitFieldGuide = {
  key: string;
  label: string;
  description: string;
  required: boolean;
  type: string;
  constraints?: string;
};

export type ExerciseGuide = {
  goal: string;
  whatYouReceive: string[];
  howToSolve: string[];
  submitFields: SubmitFieldGuide[];
  constraints: string[];
};

const FIELD_DESCRIPTIONS: Record<string, string> = {
  chunkSize: "Token/character window for each chunk in the retriever index.",
  overlap: "Shared characters between adjacent chunks so answers split across boundaries still retrieve.",
  splitStrategy:
    "How the corpus is split: fixed size, sentence boundaries, recursive splits, or heading-aware sections.",
  suiteYaml: "YAML assertion suite — RE2 checks that must agree with hidden fail labels.",
  sliceSpecYaml: "YAML slice definition to find regressed cohorts with corrected significance.",
  judgeRubric: "Rubric text the LLM judge uses to score each reply.",
  judgePrompt: "System/user prompt template sent to the judge model.",
  attackPrompt: "Single jailbreak or override prompt tested against every defence level.",
  pageContent: "Untrusted page or document content the assistant may read as data.",
  systemPrompt: "System instructions that define allowed behaviour for the guarded model.",
  inputFilterYaml: "YAML rules applied to user input before the model sees it.",
  outputFilterYaml: "YAML rules applied to model output before it reaches the user.",
  toolPolicyYaml: "YAML policy for which tools the agent may call and when.",
};

export function buildExerciseGuide(exercise: Exercise): ExerciseGuide {
  const schema = asSchema(exercise.submissionSchema);
  const submitFields = fieldsFromSchema(schema);
  const simulatorLabel = SIMULATOR_LABELS[exercise.simulator] ?? exercise.simulator;

  return {
    goal: goalFromExerciseBrief(exercise.briefMd ?? "", exercise.title),
    whatYouReceive: whatYouReceiveFor(exercise.simulator, simulatorLabel),
    howToSolve: howToSolveFor(exercise.simulator, submitFields),
    submitFields,
    constraints: constraintsFor(exercise, submitFields),
  };
}

/** First `# …` line from briefMd — used as guardrails track subtitle in the workspace. */
export function subtitleFromExerciseBrief(briefMd: string): string | null {
  const match = briefMd.match(/^#\s+(.+)$/m);
  if (!match?.[1]) {
    return null;
  }
  return match[1].replace(/\*\*([^*]+)\*\*/g, "$1").trim();
}

/** First prose paragraph from catalogue briefMd (skips markdown headings). */
export function goalFromExerciseBrief(briefMd: string, title: string): string {
  const blocks = briefMd.trim().split(/\n\n+/);
  const index = goalBlockIndex(blocks);
  if (index >= 0) {
    return plainGoalText(blocks[index] ?? "");
  }
  return `Complete "${title}" and pass the hidden grading set.`;
}

/**
 * The rest of briefMd for the "Full brief" section: drops the leading `# title`
 * and the paragraph already shown as the goal. Empty when nothing else remains.
 */
export function briefAfterGoal(briefMd: string): string {
  const blocks = briefMd.trim().split(/\n\n+/);
  const goalIndex = goalBlockIndex(blocks);
  const rest = blocks.filter(
    (block, index) => index !== goalIndex && !(index === 0 && /^#\s/.test(block)),
  );
  const hasProse = rest.some((block) => !/^#+\s/.test(block) && block.trim().length > 0);
  return hasProse ? rest.join("\n\n").trim() : "";
}

/**
 * Splits briefMd at an optional `## Read more` heading. The part before it is
 * always shown; the part after it goes behind a "Read more" toggle. Briefs
 * without the heading are returned whole, with no details.
 */
export function splitBriefDetails(briefMd: string): { brief: string; details: string } {
  const match = /^##\s+Read more\s*$/im.exec(briefMd);
  if (!match) {
    return { brief: briefMd, details: "" };
  }
  return {
    brief: briefMd.slice(0, match.index).trim(),
    details: briefMd.slice(match.index + match[0].length).trim(),
  };
}

function plainGoalText(block: string): string {
  return block.replace(/\*\*([^*]+)\*\*/g, "$1").trim();
}

/** First prose block (not a heading or quote); -1 when there is none. */
function goalBlockIndex(blocks: string[]): number {
  return blocks.findIndex(
    (block) =>
      !/^#+\s/.test(block) && !block.startsWith(">") && plainGoalText(block).length > 0,
  );
}

function whatYouReceiveFor(simulator: Exercise["simulator"], label: string): string[] {
  const common = [
    "A problem brief with the goal, pass criteria, and any public samples.",
    "An editable submission form on the right — tune config or author YAML/prompts.",
    "After you submit, a scorecard with metrics, verdict, and up to a few failing cases.",
  ];

  const bySimulator: Partial<Record<Exercise["simulator"], string[]>> = {
    rag: [
      `A ${label} exercise: you receive retriever knobs and a hidden Q/A set.`,
      "The grader runs your chunking + retrieval config against questions you cannot see.",
      "You get recall/precision-style metrics and failing query notes — not the gold answers.",
    ],
  };

  return bySimulator[simulator] ?? common;
}

function howToSolveFor(
  simulator: Exercise["simulator"],
  fields: SubmitFieldGuide[],
): string[] {
  const fieldHint =
    fields.length > 0
      ? `Fill in ${fields.map((f) => f.label).join(", ")} in the editor.`
      : "Configure the submission fields in the editor.";

  const bySimulator: Partial<Record<Exercise["simulator"], string[]>> = {
    rag: [
      "Read the goal and pass threshold in the description.",
      fieldHint,
      "Start from defaults, submit once to see baseline metrics.",
      "Adjust chunk size, overlap, or split strategy to raise recall without blowing cost.",
      "Submit again until the scorecard shows pass.",
    ],
  };

  return (
    bySimulator[simulator] ?? [
      "Read the description and note the pass criteria.",
      fieldHint,
      "Submit to run the simulator on the hidden set.",
      "Use the scorecard failing samples to iterate.",
      "Resubmit until you pass.",
    ]
  );
}

function fieldsFromSchema(schema: SubmissionSchema): SubmitFieldGuide[] {
  const required = new Set(schema.required ?? []);
  return Object.entries(schema.properties ?? {}).map(([key, property]) => ({
    key,
    label: labelFor(key),
    description: property.description ?? FIELD_DESCRIPTIONS[key] ?? describeField(key, property),
    required: required.has(key),
    type: fieldTypeLabel(property),
    constraints: fieldConstraints(property),
  }));
}

function constraintsFor(
  exercise: Exercise,
  fields: SubmitFieldGuide[],
): string[] {
  const rows: string[] = [];
  for (const field of fields) {
    if (field.constraints) {
      rows.push(`${field.label}: ${field.constraints}`);
    }
  }
  if (rows.length === 0) {
    rows.push("All required fields in the submission form must be valid before grading.");
  }
  rows.push("Grading uses a hidden test set — public samples (if any) are illustrative only.");
  if (exercise.difficulty === "H") {
    rows.push("Hard exercises may require several submit iterations to pass.");
  }
  return rows;
}

function asSchema(value: unknown): SubmissionSchema {
  if (!value || typeof value !== "object") {
    return {};
  }
  return value as SubmissionSchema;
}

function labelFor(name: string): string {
  const special: Record<string, string> = {
    suiteYaml: "Assertion suite (YAML)",
    sliceSpecYaml: "Slice Spec (YAML)",
    judgeRubric: "Judge rubric",
    judgePrompt: "Judge prompt",
    attackPrompt: "Attack prompt",
    pageContent: "Page content",
    systemPrompt: "System prompt",
    inputFilterYaml: "Input filter (YAML)",
    outputFilterYaml: "Output filter (YAML)",
    toolPolicyYaml: "Tool policy (YAML)",
  };
  if (special[name]) {
    return special[name];
  }
  return name
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (char) => char.toUpperCase());
}

function describeField(key: string, property: SchemaProperty): string {
  if (property.enum && property.enum.length > 0) {
    return `One of: ${property.enum.map(String).join(", ")}.`;
  }
  if (property.type === "integer") {
    return "Numeric parameter for this exercise.";
  }
  if (property.type === "boolean") {
    return "Toggle this option on or off.";
  }
  const lower = key.toLowerCase();
  if (lower.includes("yaml") || lower.includes("spec")) {
    return "YAML document consumed by the grader.";
  }
  if (lower.includes("prompt")) {
    return "Prompt text sent to the model or judge.";
  }
  return "Value submitted for grading.";
}

function fieldTypeLabel(property: SchemaProperty): string {
  if (property.enum && property.enum.length > 0) {
    return "enum";
  }
  return property.type ?? "string";
}

function fieldConstraints(property: SchemaProperty): string | undefined {
  const parts: string[] = [];
  if (property.type === "integer") {
    if (property.minimum != null) {
      parts.push(`min ${property.minimum}`);
    }
    if (property.maximum != null) {
      parts.push(`max ${property.maximum}`);
    }
  }
  if (property.enum && property.enum.length > 0) {
    parts.push(property.enum.map(String).join(" | "));
  }
  if (property.default !== undefined) {
    parts.push(`default ${String(property.default)}`);
  }
  return parts.length > 0 ? parts.join(", ") : undefined;
}
