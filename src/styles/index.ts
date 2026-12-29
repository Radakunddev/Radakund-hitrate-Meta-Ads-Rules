import { STYLES_1 } from "./data-1";
import { STYLES_2 } from "./data-2";
import { STYLES_3 } from "./data-3";
import { ANIMATED_STYLES } from "./data-animated";
import { BEAUTY_STYLES } from "./data-beauty";
import { CAPTION_STYLES } from "./data-captions";
import { MOTION_STYLES } from "./data-motion";
import { STYLES_NEW } from "./data-new";
import type { VideoStyle } from "./types";

export type { VideoStyle } from "./types";
export { stylePrompt } from "./prompt";

const ALL: readonly VideoStyle[] = [
  ...CAPTION_STYLES,
  ...MOTION_STYLES,
  ...STYLES_NEW,
  ...ANIMATED_STYLES,
  ...BEAUTY_STYLES,
  ...STYLES_1,
  ...STYLES_2,
  ...STYLES_3,
];

/** The first rows of the wall; the rest follow in the order of the files. */
const FIRST: readonly string[] = [
  "mockup-reel", "soft-focus", "studio-collage", "clean-launch", "silk-petals",
  "rotating-billboard", "bento-board", "rouge", "lime-punch", "curved-screens",
  "glow-diary", "museum-wall", "cutting-mat", "soft-glam", "red-documentary",
  "block-headline", "accent-stack", "love-letter", "three-steps", "floating-phone",
  "blush-rise", "side-notes", "clean-outline", "stretch-type", "gold-line",
  "torn-label", "plain-text",
];

export const STYLES: readonly VideoStyle[] = [
  ...FIRST.flatMap((id) => ALL.filter((style) => style.id === id)),
  ...ALL.filter((style) => !FIRST.includes(style.id)),
];

/** Tracks by Scott Buckley under CC BY 4.0: the licence asks for a credit. */
export const STYLE_MUSIC: Readonly<Record<string, string>> = {
  "front-page": "Meanwhile",
  "foggy-glass": "Cirrus",
  "evidence-board": "Katabasis I",
  "liquid-chrome": "Hyperion",
};
