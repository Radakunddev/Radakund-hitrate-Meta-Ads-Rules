// How each concept type is made: the steps in order, with the model for each.
import models from "../content/models.json";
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
  ["Claude", claude], ["SOUL 2", higgsfield], ["GPT Image", openai], ["Nano Banana", nanobanana], ["Omni Flash", gemini], ["Veo", gemini],
  ["Happy Wan", alibaba], ["Seedance", bytedance], ["Kling", kling], ["ElevenLabs", elevenlabs], ["Resolve", davinci], ["After Effects", adobe], ["code", code],
];
export const logosIn = (text: string) => LOGOS.filter(([name]) => text.includes(name));

export type Making = "sheet" | "frame" | "clip" | "voice" | "screen" | "edit";
/** Sheets and frames show the original picture: public/media/steps/<concept>-<kind>.webp. */
export type MakingStep = { kind: Making; name: string; model: string; note: string };
const step = (kind: Making, name: string, model: string, note: string): MakingStep => ({ kind, name, model, note });

/** The edit is tied to no program: the prompts work with any of these. */
const ANY_EDITOR = "Resolve, After Effects, Premiere Pro or code";
const sheet = step("sheet", "Character image", "SOUL 2", "One sheet per person: the same face and clothes from every side.");
const element = step("frame", "Element frame", "GPT Image 2", "The person from the sheet, in the real place.");
const place = step("frame", "Element frame: the place", "GPT Image 2", "The location with nobody in it, so it stays the same in every shot.");
const scene = step("clip", "Video", models.video, "The sheets go in as references, with no starting frame. The voices come with the clip.");
const fromFrame = step("clip", "Video", models.video, "The clip starts from the frame. The voices come with it.");
const still = step("clip", "Video", models.video, "Each clip starts from its frame. Nobody talks.");
const narrator = step("voice", "Narrator", "ElevenLabs v4", "Recorded first. The pictures are cut to its length.");
const ownVoice = step("voice", "Narrator", "ElevenLabs v3", "The main character tells it. Recorded first, and the pictures are cut to its length.");
const silent = step("clip", "Video", models.video, "The sheets go in as references, with no starting frame. Nobody talks.");
const edit = step("edit", "Edit", ANY_EDITOR, "Captions, phone screens, music and the end card.");
const textEdit = step("edit", "Edit", ANY_EDITOR, "Text, screens, logo and the end card.");
const start = step("frame", "Starting frame", "GPT Image 2", "The first moment of the shot, with calm space for the text.");
const closeUp = step("clip", "Video", models.video, "The clip starts from the frame. One line per clip, in the same voice, looking into the lens.");
const cartoon = [
  step("sheet", "Element frame: the character", "GPT Image 2.6 Sunburst", "One sheet per character, drawn in the chosen look."),
  step("frame", "Starting frame", "GPT Image 2.6 Sunburst", "One per hook: the first moment of the action."),
  step("clip", "Video", models.video, "The body first, from the element frames. Then each hook from its starting frame."),
  edit,
];
const moving = [sheet, scene, edit];
const placed = [sheet, element, fromFrame, edit];
const located = [sheet, place, step("clip", "Video", models.video, "The sheets and the place go in as references. The voices come with the clip."), edit];
const behindText = [start, still, textEdit];

const RECIPES: [steps: MakingStep[], ids: string][] = [
  [moving, "ugc-skit microdrama the-best-person-quits walk-around holiday wrong-and-right-talk"],
  [[sheet, ownVoice, silent, edit], "day-in-my-life holiday-narrated"],
  [[sheet, narrator, silent, edit], "before-and-after-narrated"],
  [[sheet, step("frame", "Starting frames", "GPT Image 2", "One picture for each side, made with the same sheet."), still, textEdit], "before-and-after"],
  [[step("clip", "Video", models.video, "One phone clip with movement in the top part. Made from the prompt alone, with no picture."), textEdit], "wrong-and-right"],
  [placed, "podcast ugc-skit-frames broadcast-formats product-against-the-usual"],
  [located, "movie-trailer reality-show"],
  [
    [
      sheet,
      step("frame", "Starting frame", "GPT Image 2", "The person at their desk, as their propped phone sees them."),
      step("clip", "Video", models.video, "Both are good, so pick for the shot. Omni is a little better up close to the lens. One line per clip of 5 to 6 seconds."),
      edit,
    ],
    "talking-head",
  ],
  [
    [
      step("frame", "Starting frame", "GPT Image 2", "The person at their desk, close up. Every clip starts from this picture."),
      closeUp,
      step("screen", "The board", "Claude, in code or After Effects", "Claude builds the tier list and times every logo to the voice. Never generated."),
      edit,
    ],
    "tier-list",
  ],
  [
    [
      step("frame", "Starting frame", "GPT Image 2", "A selfie with empty wall above the head, where the tiles go."),
      closeUp,
      step("screen", "Tiles and screen", "Claude, in code or After Effects", "Claude builds the three tiles and the product demo, timed to the voice. Never generated."),
      edit,
    ],
    "bad-okay-great",
  ],
  [[sheet, narrator, step("frame", "Starting frame", "GPT Image 2", "One picture per shot, made with the sheet."), still, edit], "nature-documentary"],
  [
    [
      step("sheet", "Element frame: the character", "GPT Image 2.6 Sunburst", "One sheet per character, all in the same wool."),
      step("frame", "Element frame: the place", "GPT Image 2.6 Sunburst", "The street with nobody in it. Each hook gets its own starting frame too."),
      narrator,
      step("clip", "Video", models.video, "The sheets and the street go in as references. Nobody talks."),
      edit,
    ],
    "nature-documentary-animated",
  ],
  [[narrator, step("frame", "Starting frame", "GPT Image 2.6 Sunburst", "One picture per shot, all in the same clay and card."), still, edit], "handmade-worlds-narrated"],
  [cartoon, "retro-cartoon black-and-white-cartoon family-animation handmade-worlds game-look"],
  [[narrator, step("frame", "Starting frame", "GPT Image 2", "One picture per shot, all in the same miniature world."), still, edit], "narrated-3d-story"],
  [behindText, "word-wall big-number"],
];
const BY_ID = new Map(RECIPES.flatMap(([steps, ids]) => ids.split(" ").map((id) => [id, steps] as const)));
export const makingOf = (id: string): MakingStep[] => {
  const found = BY_ID.get(id);
  if (!found) throw new Error(`src/making.ts has no steps for the concept type "${id}"`);
  const own = (models.types as Record<string, string>)[id];
  return own ? found.map((item) => (item.kind === "clip" ? { ...item, model: own } : item)) : found;
};

/** Text lists have music and no voice, so they need no captions. */
export const textOnly = (id: string) => makingOf(id).includes(textEdit);

/** The sample the pictures belong to, when it is not the first one. */
const SAMPLE: Record<string, number> = { "nature-documentary": 2, "talking-head": 2 };
export const madeSample = (id: string) => `${id}-${SAMPLE[id] ?? 1}`;

/** Samples made with an older video model than the one content/models.json recommends now. */
const EARLIER: Record<string, string> = {
  podcast: "Two of these samples were made with Seedance 2.5",
  "ugc-skit": "One of these samples was made with Seedance 2.5",
  "ugc-skit-frames": "This sample was made with Seedance 2.5",
  microdrama: "This sample was made with Seedance 2.5",
  "the-best-person-quits": "One of these samples was made with Seedance 2.5",
  "nature-documentary": "These samples were made mostly with Seedance 2.5",
  "nature-documentary-animated": "Part of this sample was made with Seedance 2.5",
  "handmade-worlds": "This sample was made with Seedance 2.5",
  "handmade-worlds-narrated": "This sample was made with Kling 3.0",
  "before-and-after-narrated": "One of these samples was made with Seedance 2.5",
  "retro-cartoon": "These samples were made with Seedance 2.5",
  "black-and-white-cartoon": "These samples were made with Seedance 2.5",
  "bad-okay-great": "These samples were made with Gemini Omni Flash 1.1",
  holiday: "This sample was made with Seedance 2.5",
  "movie-trailer": "This sample was made with Seedance 2.5",
  "reality-show": "This sample was made with Seedance 2.5",
};
export const earlier = (id: string) => EARLIER[id];
