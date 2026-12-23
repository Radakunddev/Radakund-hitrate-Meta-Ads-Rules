// How each concept type is made: the steps in order, with the model for each.
import adobe from "./logos/adobe.svg";
import alibaba from "./logos/alibaba.svg";
import bytedance from "./logos/bytedance.svg";
import claude from "./logos/claude.svg";
import code from "./logos/code.svg";
import davinci from "./logos/davinciresolve.svg";
import elevenlabs from "./logos/elevenlabs.svg";
import gemini from "./logos/gemini.svg";
import higgsfield from "./logos/higgsfield.png";
import kling from "./logos/kling.svg";
import nanobanana from "./logos/nanobanana.svg";
import openai from "./logos/openai.svg";

/** The logo for a model, found by its name in any text. */
const LOGOS: [name: string, logo: string][] = [
  ["Claude", claude], ["SOUL 2", higgsfield], ["GPT Image", openai], ["Nano Banana", nanobanana], ["Omni Flash", gemini],
  ["Happy Wan", alibaba], ["Seedance", bytedance], ["Kling", kling], ["ElevenLabs", elevenlabs], ["Resolve", davinci], ["After Effects", adobe], ["code", code],
];
export const logosIn = (text: string) => LOGOS.filter(([name]) => text.includes(name));

export type Making = "sheet" | "frame" | "clip" | "voice" | "edit";
/** Sheets and frames show the original picture: public/media/steps/<concept>-<kind>.webp. */
export type MakingStep = { kind: Making; name: string; model: string; note: string };
const step = (kind: Making, name: string, model: string, note: string): MakingStep => ({ kind, name, model, note });

/** The edit is tied to no program: the prompts work with any of these. */
const ANY_EDITOR = "Resolve, After Effects, Premiere Pro or code";
const sheet = step("sheet", "Character image", "SOUL 2", "One sheet per person: the same face and clothes from every side.");
const element = step("frame", "Element frame", "GPT Image 2", "The person from the sheet, in the real place.");
const place = step("frame", "Element frame: the place", "GPT Image 2", "The location with nobody in it, so it stays the same in every shot.");
const scene = step("clip", "Video", "Happy Wan", "The sheets go in as references, with no starting frame. The voices come with the clip.");
const fromFrame = step("clip", "Video", "Happy Wan", "The clip starts from the frame. The voices come with it.");
const still = step("clip", "Video", "Happy Wan", "Each clip starts from its frame. Nobody talks.");
const narrator = step("voice", "Narrator", "ElevenLabs v4", "Recorded first. The pictures are cut to its length.");
const edit = step("edit", "Edit", ANY_EDITOR, "Captions, phone screens, music and the end card.");
const textEdit = step("edit", "Edit", ANY_EDITOR, "Text, screens, logo and the end card.");
const start = step("frame", "Starting frame", "GPT Image 2", "The first moment of the shot, with calm space for the text.");
const cartoon = [
  step("sheet", "Element frame: the character", "GPT Image 2.6 Sunburst", "One sheet per character, drawn in the chosen look."),
  step("frame", "Starting frame", "GPT Image 2.6 Sunburst", "One per hook: the first moment of the action."),
  step("clip", "Video", "Happy Wan", "The body first, from the element frames. Then each hook from its starting frame."),
  edit,
];
const moving = [sheet, scene, edit];
const placed = [sheet, element, fromFrame, edit];
const located = [sheet, place, step("clip", "Video", "Happy Wan", "The sheets and the place go in as references. The voices come with the clip."), edit];
const behindText = [start, still, textEdit];

const RECIPES: [steps: MakingStep[], ids: string][] = [
  [moving, "microdrama the-best-person-quits day-in-my-life walk-around holiday wrong-and-right-talk"],
  [[sheet, scene, textEdit], "before-and-after"],
  [[step("clip", "Video", "Happy Wan", "One phone clip with movement in the top part. Made from the prompt alone, with no picture."), textEdit], "wrong-and-right"],
  [placed, "podcast ugc-skit broadcast-formats product-against-the-usual"],
  [located, "movie-trailer reality-show"],
  [
    [
      sheet,
      step("frame", "Starting frame", "GPT Image 2", "The person at their desk, as their propped phone sees them."),
      step("clip", "Video", "Gemini Omni Flash 1.2", "One line per clip of 5 to 6 seconds, for the best lip sync."),
      edit,
    ],
    "talking-head",
  ],
  [[sheet, narrator, step("frame", "Starting frame", "GPT Image 2", "One picture per shot, made with the sheet."), still, edit], "nature-documentary"],
  [cartoon, "retro-cartoon family-animation handmade-worlds game-look"],
  [[narrator, step("frame", "Starting frame", "GPT Image 2", "One picture per shot, all in the same miniature world."), still, edit], "narrated-3d-story"],
  [behindText, "word-wall big-number"],
];
const BY_ID = new Map(RECIPES.flatMap(([steps, ids]) => ids.split(" ").map((id) => [id, steps] as const)));
export const makingOf = (id: string): MakingStep[] => {
  const found = BY_ID.get(id);
  if (!found) throw new Error(`src/making.ts has no steps for the concept type "${id}"`);
  return found;
};

/** The sample the pictures belong to, when it is not the first one. */
const SAMPLE: Record<string, number> = { microdrama: 2, "nature-documentary": 3, "talking-head": 2 };
export const madeSample = (id: string) => `${id}-${SAMPLE[id] ?? 1}`;

/** Samples on the page that were made before we moved to Happy Wan. */
const EARLIER: Record<string, string> = {
  podcast: "Two of these samples were made with Seedance 2.5",
  "ugc-skit": "Two of these samples were made with Seedance 2.5",
  microdrama: "These samples were made with Seedance 2.5",
  "the-best-person-quits": "One of these samples was made with Seedance 2.5",
  "nature-documentary": "These samples were made mostly with Seedance 2.5",
  "handmade-worlds": "The puppet sample was made with Seedance 2.5 and the clay one with Kling 3.0",
  "retro-cartoon": "These samples were made with Seedance 2.5",
  holiday: "One of these samples was made with Seedance 2.5",
  "movie-trailer": "This sample was made with Seedance 2.5",
  "reality-show": "This sample was made with Seedance 2.5",
};
export const earlier = (id: string) => EARLIER[id];
