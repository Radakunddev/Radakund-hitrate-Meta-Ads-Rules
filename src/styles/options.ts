import type { VideoStyleTheme } from "./types";

/**
 * What the rail and the page's URL need to know about the styles. Kept apart
 * from the styles themselves, whose prompts are long: only the page loads them.
 */
export const VIDEO_STYLE_THEMES: readonly VideoStyleTheme[] = [
  "Simple captions",
  "Objects & type",
  "Apps & screens",
  "Paper & print",
  "Space & light",
  "Eras & worlds",
  "Beauty & glam",
];

/** The three places a style can be built, each with a prompt of its own. */
export const EDIT_TOOLS = [
  { id: "ae", label: "After Effects" },
  { id: "resolve", label: "DaVinci Resolve" },
  { id: "code", label: "Code (Remotion)" },
] as const;

export type EditTool = (typeof EDIT_TOOLS)[number]["id"];

export const isEditTool = (value: unknown): value is EditTool =>
  EDIT_TOOLS.some((tool) => tool.id === value);
