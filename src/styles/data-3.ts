import type { BuiltStyle } from "./types";

/** Built styles. Frames are at 30 fps, counted from the moment a word is spoken. */
export const STYLES_3: readonly BuiltStyle[] = [
  {
    id: "stretch-type",
    name: "Stretch Type",
    tagline: "Each word stretches like rubber and squashes the ones before it. Nothing else moves.",
    theme: "Objects & type",
    placement: "Behind you",
    bestFor: ["High energy", "Statements", "Sport", "Any topic"],
    fonts: ["Anton"],
    palette: ["#0a0a0b", "#f3efe6", "#ff1f2d"],
    grade: { exposure: 0.02, contrast: 1.28, saturation: 0.12, temperature: 0, tint: 0 },
    builds:
      "The wall behind the speaker is one black poster that the letters always fill completely. The first word stretches 845 px tall on its own, then each new line arrives below and squashes the ones above. On the main word the wall turns red in a single frame.",
    material:
      "A flat poster with no depth or texture: black #0a0a0b, off-white #f3efe6, red #ff1f2d. The speaker is almost black and white.",
    type: "Anton capitals. Every line is exactly 1012 px wide and its height stretches freely. 34 px margin, 13 px between lines.",
    light: "No light and no shadow.",
    camera:
      "The title is still. Only the speaker's picture zooms out 5% over the first 30 frames, a fast start and a long slowdown.",
    speaker: "Cut out in front of the poster wall.",
    motion: [
      "A new line grows in 9 frames, outExpo, starting 1.5 frames early.",
      "Meanwhile the previous line gives up 72% of its height and older ones another 30% each time (45% for the main word), so the lines always fill the band from 60 to 905 px exactly.",
      "Letters follow each other 0.42 frame apart, so the edge of the line ripples while it stretches.",
      "A line's second word appears 2 frames before it is spoken.",
      "On the main word the wall switches to red in one frame, the word turns black and the other lines stay off-white. The word peaks at about 513 px.",
    ],
    exit: "Every line flattens to its own middle in 5 frames, inCubic; the red wall stays until the cut.",
    titles:
      "The same wall in black from 126 to 880 px, lines alternating off-white and red, flattening at the end. The closing title turns the wall red again and leaves on the cut.",
    captions:
      "An 800×178 px bar the text fills completely in both directions. It alternates per group: red bar with black type, off-white with red. A new group pushes the old one out from below in 5 frames, outBack, up to 2 frames early. Anton, up to 2 words, 1 line.",
    ae: "Turn the lines into shapes (Create Shapes from Text) and key vertical Scale per letter, 0.42 frame apart, 9 frames, ease 0.16, 1, 0.3, 1. Link line heights to sliders with an expression so they always add up to 845 px. Roto Brush the speaker over the wall, motion blur 216°.",
    resolve:
      "In Fusion each line is a Text+ and a Transform with Use Size and Aspect off, so Y Size can be keyed alone. The wall is a Background whose colour switches to red in one frame. Put the Magic Mask cut-out on top of the Merge chain.",
    code: "SVG glyph outlines scaled on y per letter. One function returns every line's height for a frame so the sum is constant, sampled at frame − letterIndex × 0.42. Flat rectangles for the wall, the speaker matte on top, sub-frame blending for motion blur.",
  },
];
