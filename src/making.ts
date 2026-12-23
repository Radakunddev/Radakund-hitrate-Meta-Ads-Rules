// How each concept type is made: the steps in order, with the model for each.
import adobe from "./logos/adobe.svg";
import alibaba from "./logos/alibaba.svg";
import bytedance from "./logos/bytedance.svg";
import claude from "./logos/claude.svg";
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
  ["Happy Wan", alibaba], ["Seedance", bytedance], ["Kling", kling], ["ElevenLabs", elevenlabs], ["Resolve", davinci], ["After Effects", adobe],
];
export const logosIn = (text: string) => LOGOS.filter(([name]) => text.includes(name));

export type Making = "script" | "sheet" | "frame" | "clip" | "voice" | "music" | "screen" | "edit";
export type MakingStep = { kind: Making; name: string; model: string; note: string };
const step = (kind: Making, name: string, model: string, note: string): MakingStep => ({ kind, name, model, note });

const sheet = step("sheet", "Character image", "SOUL 2", "One sheet per person: the same face and clothes from every side.");
const element = step("frame", "Element frame", "GPT Image 2", "The person from the sheet, sitting in the real place.");
const scene = step("clip", "Video", "Happy Wan", "The sheets go in as references, with no starting frame. The voices come with the clip.");
const still = step("clip", "Video", "Happy Wan", "Each clip starts from its frame. No talking, mouths closed.");
const narrator = step("voice", "Narrator", "ElevenLabs v4", "Recorded first. The pictures are cut to its length.");
const resolve = step("edit", "Edit", "DaVinci Resolve", "Captions, phone screens, music and the end card.");
const effects = step("edit", "Edit", "After Effects", "Text, screens, logo and the end card.");
const words = step("script", "Words", "Claude", "The lines come first, because here they are the ad.");
const cartoon = [
  step("sheet", "Element frames", "GPT Image 2.6 Sunburst", "One sheet per character and one empty picture per place, in the chosen look."),
  step("frame", "Starting frames", "GPT Image 2.6 Sunburst", "One per hook: the first moment of the action."),
  step("clip", "Video", "Happy Wan", "The body first, from the element frames. Then each hook from its starting frame."),
  resolve,
];
const moving = [sheet, scene, resolve];
const narrated = [sheet, narrator, step("frame", "Starting frames", "GPT Image 2", "One picture per shot, made with the sheet."), still, resolve];
const product = [
  step("frame", "Starting frames", "Nano Banana Pro", "Made from a real photo of the product, so its shape and label stay right."),
  step("clip", "Video", "Happy Wan or Seedance 2.0", "Seedance when the camera moves or one clip holds several shots."),
  effects,
];
const screen = [
  step("screen", "Real screen", "Your own product", "Record the real request and the real result."),
  step("voice", "Voice", "ElevenLabs v3", "All the lines in one take."),
  effects,
];
const presenter = [
  sheet,
  step("frame", "Starting frame", "GPT Image 2", "The person at their desk, as their propped phone sees them."),
  step("clip", "Video", "Gemini Omni Flash 1.2", "One line per clip of 5 to 6 seconds, for the best lip sync."),
  resolve,
];
const quiet = [
  words,
  step("frame", "Starting frame", "GPT Image 2", "An ordinary, calm picture with room for the words."),
  still,
  effects,
];
const picture = [words, step("frame", "Picture", "GPT Image 2", "The scene with no writing in it."), step("edit", "Layout", "Claude", "Sets the real text, price and logo on top.")];

const RECIPES: [steps: MakingStep[], ids: string][] = [
  [moving, "ugc-skit microdrama the-best-person-quits walk-around day-in-my-life the-letter-arrives the-long-wait office-mockumentary community-story product-against-the-usual recurring-characters holiday street-interview movie-trailer reality-show broadcast-formats maker-at-work one-body-many-trades"],
  [[sheet, element, step("clip", "Video", "Happy Wan", "Each speaker's clips start from their own frame. Nobody looks at the camera."), resolve], "podcast"],
  [presenter, "talking-head big-number whispered-secret educational customer-words reading-reactions product-review talking-hack the-maths choice-helper retargeting how-to challenge three-tricks"],
  [narrated, "nature-documentary everyday-voiceover nostalgia-montage before-and-after process-series"],
  [cartoon, "retro-cartoon family-animation handmade-worlds game-look"],
  [[narrator, step("frame", "Starting frames", "GPT Image 2", "One picture per shot, all in the same miniature world."), still, resolve], "narrated-3d-story"],
  [[step("music", "Song", "ElevenLabs Music v2.5", "The song is the script, so it is made first."), ...cartoon], "song"],
  [quiet, "word-wall word-stack quiet-object myth-and-answer meme"],
  [[words, effects], "wrong-and-right"],
  [screen, "screen-recording chat-to-result checked-before-it-leaves whats-new"],
  [[presenter[0]!, presenter[1]!, presenter[2]!, step("screen", "Real screen", "Your own product", "Recorded, never generated."), effects], "split-demo"],
  [product, "brand-spot kinetic-product-film sound-close-up unboxing try-on impossible-picture"],
  [picture, "static-ad carousel variant-cascade comparison offer-series"],
];
const BY_ID = new Map(RECIPES.flatMap(([steps, ids]) => ids.split(" ").map((id) => [id, steps] as const)));
export const makingOf = (id: string): MakingStep[] => {
  const found = BY_ID.get(id);
  if (!found) throw new Error(`src/making.ts has no steps for the concept type "${id}"`);
  return found;
};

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
