import { publicMedia } from "../media";
import { SAMPLE_SOUNDS } from "./sounds";
import type { EditTool } from "./options";
import type { BuiltStyle, CaptionStyle, StyleImage, VideoStyle, VideoStyleGrade } from "./types";


/** Where the assistant can look at the style before it builds it: public, no sign-in. */
const referenceText = (style: VideoStyle) => `REFERENCE, LOOK AT IT FIRST
- Sample video in this style: ${publicMedia(`editing/${style.id}.mp4`)}
- Twelve frames of it on one picture: ${publicMedia(`editing/${style.id}.jpg`)}
Both are public. Download the video and step through its frames if you can, or open the picture. Match its look, layout and motion, but use ${style.kind !== "captions" && style.voiceOnly ? "my voice" : "my footage"} and my words: never copy its person, voice or text.`;

/** The pictures to generate, for a style made of them. */
const imagesText = (images: readonly StyleImage[]) => `

IMAGES TO GENERATE
Generate the pictures yourself, before you animate, with any image model you can use. If you have none, give me the finished image prompts and wait for the files. Do not use stock photos, and do not leave placeholders.
- Choose the subjects from my words: one clear picture for each thing I name. The list shows what the sample uses; keep the wording of the look and swap the subject for mine.
- Ask for cut-outs on a flat chroma green background with the whole subject in frame, then remove the background and clean the green off the edges.
- Same light, grain and contrast in every picture, at least 1500 px on the long side.
- No real or famous people, no logos, no brand names and no text in the pictures.
${images.map(({ name, prompt, cutout }) => `- ${name}${cutout ? " (cut-out)" : ""}: "${prompt}"`).join("\n")}`;

const SETUP: Record<EditTool, string> = {
  ae: "Build it natively in After Effects, in a 1080×1920, 30 fps composition. If you can control After Effects, make the layers and keyframes yourself; if not, write one ExtendScript (.jsx) file I can run from File > Scripts, then list what I still have to do by hand, such as Roto Brush. Keep text editable and name every layer.",
  resolve:
    "Build it natively in DaVinci Resolve, in a 1080×1920, 30 fps timeline, with the titles as Fusion compositions. If you can control Resolve, make the nodes and keyframes yourself; if not, write the Fusion composition as text I can paste into the Fusion page, then list what I still have to do by hand, such as Magic Mask (it needs Resolve Studio). Keep text editable and name every node.",
  code: "Build it as a Remotion project in React and TypeScript, 1080×1920 at 30 fps, with Three.js through @remotion/three where the style needs 3D. Every value must be a pure function of the frame, with seeded randomness, so any frame renders the same on its own. Keep my words and their timings in one data file.",
};

/** Said when everything is laid over the footage, so the person keeps their own background. */
const AS_FILMED =
  "\n\nMY FOOTAGE STAYS AS FILMED\n- Keep my own background: it is part of the video. Do not cut me out, rotoscope, key, track, blur or replace anything.\n- Pictures, graphics and captions are plain layers on top of the footage, in the free space around me. No layer goes behind me.\n- When the layout changes, only crop the whole shot into a rounded window. Everything has to work with nothing but position, scale, opacity and a rounded rectangle.";

/** Said only when the person is cut out of the footage. */
const CUT_OUT_IN_CODE =
  " For the cut-out of me, use a person-segmentation matte rendered from the same footage.";

const signed = (value: number) => `${value > 0 ? "+" : ""}${Number(value.toFixed(2))}`;

/**
 * The grade in numbers any tool takes: temperature and tint come out as red,
 * green and blue gains that leave the brightness where it was.
 */
export function gradeText(grade: VideoStyleGrade): string {
  const { exposure, contrast, saturation, temperature, tint, wash } = grade;
  const gains = [
    2 ** (0.3 * temperature + 0.15 * tint),
    2 ** (-0.3 * tint),
    2 ** (-0.3 * temperature + 0.15 * tint),
  ] as const;
  const luma = gains[0] * 0.2126 + gains[1] * 0.7152 + gains[2] * 0.0722;
  const [r, g, b] = gains.map((gain) => (gain / luma).toFixed(2));
  return [
    `exposure ${signed(exposure)} stops`,
    `contrast ×${contrast} around mid grey`,
    `saturation ×${saturation}`,
    `linear gain R ${r}, G ${g}, B ${b}`,
    ...(wash ? [wash.startsWith("#") ? `flat colour ${wash} on top` : wash] : []),
  ].join(", ");
}

const CAPTION_SETUP: Record<EditTool, string> = {
  ae: "Build it natively in After Effects, in a 1080×1920, 30 fps composition. If you can control After Effects, make the layers and keyframes yourself; if not, write one ExtendScript (.jsx) file I can run from File > Scripts. Keep the text editable and name every layer.",
  resolve:
    "Build it natively in DaVinci Resolve, in a 1080×1920, 30 fps timeline, with the captions as Text+ clips. If you can control Resolve, place and style the clips yourself; if not, write a Python script I can run from Workspace > Scripts, or the Fusion composition as text I can paste into the Fusion page. Keep the text editable.",
  code: "Build it as a Remotion project in React and TypeScript, 1080×1920 at 30 fps. Every value must be a pure function of the frame, with seeded randomness, so any frame renders the same on its own. Keep my words and their timings in one data file.",
};

const CAPTION_RULES: readonly string[] = [
  "The captions are exactly what I say, word for word, from the first frame to the last.",
  "Text never covers my face. Captions sit just under my chin, centred around y 1360, at the same height in every shot. If my chin is lower in a shot, move the captions down for the whole video.",
  "A group appears 1 frame before its first word and stays until the next group starts, with no gap. It never runs over a cut.",
  "Keep all text inside x 120–960 and y 420–1500, so a square crop keeps it too.",
  "Do not add emojis, stickers, extra colours or a dark band behind the text. Do not change my face, body, voice or the colours of the footage.",
];

/** The brief for a simple caption style. */
function captionPrompt(style: CaptionStyle, tool: EditTool): string {
  return `Edit my vertical talking-head video with "${style.name}" captions.
${style.tagline}

${referenceText(style)}

MY VIDEO
- Footage: [your file]
- Words with timings: [paste a transcript with word timings; if I leave this empty, transcribe the footage word by word first]
- Key words: [the words that matter most; if I leave this empty, pick them yourself and list them]

TOOL
${CAPTION_SETUP[tool]}

HOW TO BUILD THIS STYLE
${style[tool]}

CAPTIONS (sizes for a 1080×1920 frame)
- Type: ${style.type}
- Behind the text: ${style.background}
- Groups: ${style.groups}
- Key words: ${style.key}
- Colours: ${style.palette.join(", ")}
- Font, free on Google Fonts: ${style.fonts.join(", ")}

MOTION (30 fps frames)
${style.motion.map((line) => `- ${line}`).join("\n")}

OPENING AND END
- Opening: ${style.hook}
- End: ${style.closing}

CUT AND SOUND
- Cuts: ${style.cuts}
- Zooms move only the footage, never the captions.
- Cut the silences, so the pauses between words last 40–100 ms.
- Sound: ${style.sound} Use real recorded sounds. Master to −14 LUFS.${soundText(style)}

RULES
${CAPTION_RULES.map((rule, index) => `${index + 1}. ${rule}`).join("\n")}

Before you finish, check a still frame in the middle of every group and on every cut, and fix whatever breaks a rule.`;
}

/**
 * The free tools for the sound, and what the sample plays. An assistant that
 * can run commands installs them; one that cannot lists the sounds to add.
 */
function soundText({ id, kind }: VideoStyle): string {
  const cues = SAMPLE_SOUNDS[id] ?? [];
  if (kind === "captions" && !cues.length) return "";
  return `

SOUND EFFECTS
Use real sounds, placed with these free tools. If you can run commands, install them before you edit; ask me first if something needs my permission.
- Real SFX, places recorded sounds on the exact frame: https://github.com/Clipwing/skills (the skills/real-sfx folder; its README has the steps)
- earshot, listens to a sound and tells whether it fits: https://github.com/Leonxlnx/earshot
- uisfx, clicks, pops and other small interface sounds, all CC0: https://github.com/romainsimon/uisfx
- Whooshes, hits, paper and other recorded sounds: my own sound folder if I have one, else free recordings from https://freesound.org or https://openverse.org. Take only CC0 ones, and list each with its link when you finish.
If you cannot install anything, give me the list of sounds with their times, and I will add the files.
${
  cues.length
    ? `What the sample plays, with the word it falls on:
${cues.map((cue) => `- ${cue}`).join("\n")}
Put the same kinds of sounds on the same kinds of moments in my video. The times are the sample's; use mine.`
    : "The sample has no sound effects: keep it to my voice, unless something moves on screen."
}`;
}

/** The whole brief for one style in one tool, ready to paste to an assistant. */
export const stylePrompt = (style: VideoStyle, tool: EditTool): string =>
  style.kind === "captions" ? captionPrompt(style, tool) : builtPrompt(style, tool);

/** The brief for a style whose titles are built in the scene. */
function builtPrompt(style: BuiltStyle, tool: EditTool): string {
  const fonts = style.fonts.filter((font) => !/^(custom|hand-drawn)/i.test(font));
  const { voiceOnly, asFilmed } = style;
  const setup = asFilmed
    ? SETUP[tool].replace(/, such as (Roto Brush|Magic Mask \([^)]*\))/, "")
    : SETUP[tool];
  return `${
    voiceOnly
      ? `Turn my talking-head video into a fully animated vertical video in the "${style.name}" style. Only my voice is used: I am never on screen.`
      : `Edit my vertical talking-head video in the "${style.name}" style.`
  }
${style.tagline}

${referenceText(style)}

MY VIDEO
- Footage: [your file]${voiceOnly ? " (only its sound is used; an audio file is enough)" : ""}
- Words with timings: [paste a transcript with word timings; if I leave this empty, transcribe the footage word by word first]
- Hook, the first 3 seconds: [the words of the hook, and which one is the main word]

TOOL
${setup}${tool === "code" && !voiceOnly && !asFilmed ? CUT_OUT_IN_CODE : ""}${asFilmed ? AS_FILMED : ""}

HOW TO BUILD THIS STYLE
${style[tool]}${style.images ? imagesText(style.images) : ""}

WHAT BUILDS UP
${style.builds}

LOOK
- Material: ${style.material}
- Type: ${style.type}
- Light: ${style.light}
- Camera: ${style.camera}
- ${voiceOnly ? "Instead of me" : "Me on camera"}: ${style.speaker}
- Colours: ${style.palette.join(", ")}${
    voiceOnly
      ? ""
      : `\n- Grade on the footage: ${style.grade ? gradeText(style.grade) : "none, leave my footage as filmed"}`
  }${fonts.length ? `\n- Fonts, all free on Google Fonts: ${fonts.join(", ")}` : ""}

MOTION (30 fps frames; "early" means before the word is spoken)
${style.motion.map((line) => `- ${line}`).join("\n")}
- Exit: ${style.exit}

${
  style.continuous
    ? `TEXT, FROM START TO END
${style.titles}
${style.captions}`
    : `LATER TITLES
${style.titles}
Use two to four of them in 20 seconds, where I list, name or turn to something new.

CAPTIONS BETWEEN THE TITLES
${style.captions}`
}${soundText(style)}

RULES
1. ${
    asFilmed
      ? "Captions, cards and drawings share one set of colours, corners and shadows, so they read as one design."
      : "The text is an object in the scene, with material, weight and light. It is never a caption laid on top."
  }
2. One word is one event, on the moment it is spoken. The first word is readable on frame 0, the main word is the largest, and every word stays clear for at least 8 frames.
3. ${
    voiceOnly
      ? "Never show me, my footage or a picture that looks like me, and never change my voice. Something new is on screen for every phrase, so there is no empty shot."
      : "Never cover my face, and never change my face, body or voice."
  }
4. ${
    style.continuous
      ? "There are no other captions: a word is never on screen twice, apart from the labels."
      : "Titles leave with their own motion, exactly on the cut. Captions never repeat the words of a title that is on screen."
  }
5. ${
    style.continuous
      ? "Keep the words inside x 100–980 and y 200–1635."
      : "Keep captions and small text inside x 100–980 and y 285–1635."
  } No letter may leave the frame.
6. Cut pauses in speech to 40–100 ms. Zoom only on two to four stressed words, at least 3.5 seconds apart.
7. Use real recorded sound effects, only for things that move on screen, 8–23 dB under my voice. Master to −14 LUFS.

If my words differ in number or length from what is described here, keep the materials, timings and order of events and refit the sizes. Before you finish, check still frames at the start of each word and on every cut, and fix whatever breaks a rule.`;
}
