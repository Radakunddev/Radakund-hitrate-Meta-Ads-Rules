/** The themes the wall is filtered by. */
export type VideoStyleTheme =
  "Simple captions" | "Objects & type" | "Apps & screens" | "Paper & print" | "Space & light" | "Eras & worlds" | "Beauty & glam";

/** Where the text stands compared with the person on camera. */
export type VideoStylePlacement =
  "Under your chin" | "Behind you" | "In front of you" | "Around you" | "Full frame";

export type VideoStyleGrade = {
  /** In stops. */
  exposure: number;
  /** Around mid grey; 1 leaves it alone. */
  contrast: number;
  /** 1 leaves it alone, 0 is black and white. */
  saturation: number;
  /** Below 0 cools, above 0 warms. */
  temperature: number;
  /** Below 0 greens, above 0 magentas. */
  tint: number;
  /** A flat colour laid over the picture, or a note that replaces the grade. */
  wash?: string | undefined;
};

/** What the wall shows of a style, and what every prompt names. */
type StyleBase = {
  id: string;
  name: string;
  /** The one line on the card. */
  tagline: string;
  theme: VideoStyleTheme;
  placement: VideoStylePlacement;
  bestFor: readonly string[];
  fonts: readonly string[];
  palette: readonly string[];
  /** How to build it in After Effects, in DaVinci Resolve and in code. */
  ae: string;
  resolve: string;
  code: string;
};

/** A picture the assistant generates for the edit. */
export type StyleImage = {
  name: string;
  /** The words for the image model. */
  prompt: string;
  /** The subject is cut out of a flat green background. */
  cutout?: true;
};

/**
 * A simple style: a straight cut with captions laid over it, and nothing
 * built in the scene. Its prompt has a wording of its own (prompt.ts).
 */
export type CaptionStyle = StyleBase & {
  kind: "captions";
  type: string;
  /** What stands behind the letters: a box, an outline, a shadow. */
  background: string;
  /** How many words stand together, and on how many lines. */
  groups: string;
  /** How a key word is told apart. */
  key: string;
  motion: readonly string[];
  /** The text on screen in the first seconds, besides the captions. */
  hook: string;
  closing: string;
  cuts: string;
  sound: string;
};

/**
 * One editing style: a hook title that is an object or a world, built on the
 * spoken words, with the captions made of the same thing. Every field is part
 * of the prompt the page copies (see prompt.ts), so it is written for whoever
 * builds the title, not for the card.
 */
export type BuiltStyle = StyleBase & {
  kind?: never;
  /** The built words run from start to end and are the captions too. */
  continuous?: true;
  /** The pictures the style is made of, generated for the words of each video. */
  images?: readonly StyleImage[];
  /** Only the voice of the video is used: the person is never on screen. */
  voiceOnly?: true;
  /** The footage stays whole, with its own background: nothing is cut out, masked or tracked. */
  asFilmed?: true;
  /** Left out when the footage stays as filmed. */
  grade?: VideoStyleGrade;
  builds: string;
  material: string;
  type: string;
  light: string;
  camera: string;
  speaker: string;
  motion: readonly string[];
  exit: string;
  /** Titles after the hook. */
  titles: string;
  /** Captions between the titles. */
  captions: string;
};

export type VideoStyle = CaptionStyle | BuiltStyle;
