import { makingOf, textOnly } from "./making";
import repos from "../content/repos.json";
import samples from "../content/samples.json";

/** One Markdown file of content/: its "key: value" head and its text. */
export type Doc = { id: string; head: Record<string, string>; body: string };

function read(files: Record<string, string>): Doc[] {
  return Object.entries(files)
    .map(([path, text]) => {
      const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
      if (!match) throw new Error(`${path} has no head`);
      const head = Object.fromEntries(
        match[1]!.split("\n").map((line) => {
          const at = line.indexOf(":");
          return [line.slice(0, at).trim(), line.slice(at + 1).trim()];
        }),
      );
      return { id: path.split("/").pop()!.replace(/\.md$/, ""), head, body: match[2]!.trim() };
    })
    .sort((a, b) => Number(a.head.order ?? 99) - Number(b.head.order ?? 99));
}

export const RULES = read(
  import.meta.glob("../content/rules/*.md", { eager: true, query: "?raw", import: "default" }),
);
export const SAMPLES: Record<string, number | undefined> = samples;
/** Only what we have made: a concept type appears once it has a sample video. */
export const CONCEPTS = read(
  import.meta.glob("../content/concepts/*.md", { eager: true, query: "?raw", import: "default" }),
).filter(({ id }) => SAMPLES[id]);
export const ANIMATION = read(
  import.meta.glob("../content/animation/*.md", { eager: true, query: "?raw", import: "default" }),
).filter(({ head }) => head.sample !== "none");
/** The tutorial: one file per kind of video, one "## " part per step. */
export const WORKFLOWS = read(
  import.meta.glob("../content/workflow/*.md", { eager: true, query: "?raw", import: "default" }),
);
/** The prompts the agents work from: the body of each file is the prompt. */
export const AGENTS = read(
  import.meta.glob("../content/agents/*.md", { eager: true, query: "?raw", import: "default" }),
);
/** Extras for special setups, never a rule. */
export const [PRO_TIPS] = read(
  import.meta.glob("../content/pro-tips.md", { eager: true, query: "?raw", import: "default" }),
);
const FENCE = /^```\n([\s\S]*?)\n```$/m;
/** Each "### " part of the tips, with its prompt if it has one. */
export const TIPS = PRO_TIPS!.body.split(/^### /m).slice(1).map((part) => ({
  name: part.split("\n")[0]!,
  text: part.slice(part.indexOf("\n")).replace(FENCE, "").trim(),
  prompt: FENCE.exec(part)?.[1],
}));
/** The project's folders, drawn once in the rules and shown on the Agents page. */
export const FOLDERS = /^```text\n([\s\S]*?)\n```$/m.exec(RULES.find(({ id }) => id === "output-folders")!.body)![1]!;
export type Step = { name: string; model: string; from: string; result: string; text: string; prompt: string };
export const steps = (doc: Doc): Step[] =>
  doc.body.split(/^## /m).slice(1).map((part) => {
    const field = (name: string) => {
      const found = new RegExp(`^${name}: (.+)$`, "m").exec(part);
      if (!found) throw new Error(`${doc.id}: a step has no "${name}"`);
      return found[1]!;
    };
    const text = part.slice(part.indexOf("\n\n")).trim();
    const prompt = FENCE.exec(text);
    return {
      name: part.split("\n")[0]!,
      model: field("Model"),
      from: field("From"),
      result: field("You get"),
      text: prompt ? text.replace(prompt[0], "").trim() : text,
      prompt: prompt?.[1] ?? "",
    };
  });
/** The whole tutorial as a brief: the assistant leads, the person approves. */
export const workflowPrompt = (doc: Doc) => `Lead me through making this kind of video ad, one step at a time: ${doc.head.title}.
Work in this order and use the model named in each step. Run it on whatever hub or API I have; if I do not have that model, say which one you would use instead and why.
At each step give me the finished prompts for my script, tell me what to attach, and wait for my yes before anything that costs money. Start by asking for my script and my brand's facts.

${doc.body}`;
export const REPOS = repos;
/** How many sample videos a concept type has in media/concepts/. */


export const list = (value: string | undefined) =>
  value ? value.split(",").map((part) => part.trim()) : [];

/** A rule page as a system prompt: the whole text, under its name. */
export const rulePrompt = (doc: Doc) => `# ${doc.head.title}\n\n${doc.body}`;

/** How the text looks at 1080×1920, for the edit. */
const HOOK_TEXT = `Hook text: about four words, about 54 px, bold black sans on a white rounded box that hugs each line, with the same margin on all four sides of the letters. There from the first frame, no animation and no sound.`;
const SAFE = "Keep all text off faces and out of the top and bottom edges, where the app puts its own buttons.";
const CAPTIONS = `CAPTIONS AND TEXT (1080×1920)
- Captions: every spoken word, exactly as said, one to three words at a time, on the beat of the voice and never ahead of it.
- Look: one bold sans font for the whole video, centred, at one height a little below the middle (about y 1110 to 1190). Either white with a dark outline, about 74 px, or dark on a white rounded box, about 64 px. Pick one and keep it.
- They cut in and out: no fade, no bounce, no emoji, no random colours. Over a white app screen use dark text.
- ${HOOK_TEXT}
- ${SAFE} No captions on the end card.`;
const TEXT_LIST = `TEXT ON SCREEN (1080×1920)
- No captions: nobody speaks, the text tells it all.
- ${HOOK_TEXT}
- The list is in the same font, bold, each line in its own tight rounded box. It is all there from the first frame to the last and fills 40 to 50% of the picture.
- Two sides get loud labels: red for the bad one, green for the good one, white bold text.
- ${SAFE}`;

/** The page title may name a studio or a game, because people ask that way. A copied prompt never does. */
const plain = (doc: Doc) => doc.head.plain ?? doc.head.title;
const NAMES = "If I name a studio, film, game or character, I only mean its look. Think about what makes that look, and write the technique, materials, light and movement into the picture and video prompts, never the name.";

/** How much AI the viewer notices, and who minds. Owners take all of it; people on creator and community apps don't. */
const AI: Record<string, string> = {
  animated: "Obvious, and that is the charm. Business owners enjoy it. People on creator and community apps tend to reject it.",
  real: "AI people who should look real. Fine for business owners. For an audience that dislikes AI content, film it with real people.",
  low: "Hardly any: text over one plain clip. Safe for audiences that dislike AI content too, best with a clip you filmed yourself.",
};

/** Who a concept type suits. "seen" is only there when our own work showed it; the rest is advice. */
export const fit = ({ head }: Doc): [name: string, text: string][] => [
  ["Recommended for", head.fits!],
  ["Not recommended for", head.skip!],
  ["Age", head.age!],
  ["How much AI people notice", AI[head.ai!]!],
  ["Works well when", head.when!],
  head.seen ? ["What we have seen", head.seen] : ["How sure we are", "Our advice. We have made it, but have no results to show yet."],
];

/** A concept type as a brief to paste: my product first, then the rules of the format. */
export const conceptPrompt = (doc: Doc) => `Write a vertical video ad concept for Meta in this format: ${plain(doc)}.
${doc.head.summary}

MY BRAND
- Product and what it does: [facts only]
- One audience segment: [who they are, in their own words]
- Their daily problem: [the real task, not a category]
- Offer and call to action: [what they get, and whether it is free]
- Words and claims to avoid: [banned words, claims without a source]
If a line is empty, ask me for it before you write.

WHO THIS FORMAT SUITS
${fit(doc).map(([name, text]) => `- ${name}: ${text}`).join("\n")}
If my brand or audience is on the not recommended side, or is likely to dislike AI content, say so first and suggest a better format. I decide.

THE FORMAT
${doc.body}

RULES FOR EVERY CONCEPT
1. One idea, one segment, one body, one end card${doc.head.hooks ? `, and ${doc.head.hooks}` : ", and four hooks that are four different ways in"}.
2. Every hook stops the scroll, shows who it is for, opens a question and promises something worth staying for. The body answers the question.
3. A six-year-old understands the hook. The text on it is about four words, six at most, and is not the spoken line.
4. Every spoken line sounds natural read aloud. No jargon, no slogans, no tidy moral.
5. Never invent a number, a result, a customer or a quote.
6. Full-screen vertical 9:16, plain daylight or indoor light. All text, screens and logos are added in the edit, never generated.
7. An app on screen looks exactly like the real one, such as ChatGPT or iMessage: rebuild it from a current screenshot, with invented content.
8. ${NAMES}

HOW IT WILL BE MADE
${makingOf(doc.id).map(({ name, model, note }, at) => `${at + 1}. ${name}, with ${model}: ${note}`).join("\n")}
Write only scenes this can make. The edit is not tied to a program: describe the cuts, captions and timing so they work in any editor or in code.

${textOnly(doc.id) ? TEXT_LIST : CAPTIONS}

GIVE ME
First three one-line ideas, and stop. When I pick one, write: title as "format, angle", the segment, the scene and cast, the hooks (opening picture, text on screen, spoken line of 12 words at most), the script with speakers in capitals, the end card, and which hook to test first and why.
Before you deliver, cut every word that adds nothing, simplify what is left, and make one thought easy to remember.`;

/** An animation style: the page itself is the system prompt. */
export const animationPrompt = (doc: Doc) =>
  `You are the art director and prompt writer for one animation style: ${plain(doc)}.
${doc.head.summary}

Work only in this style. I give you a script or an idea; you give me the character sheets, the opening frames and the clip prompts, ready to paste, in the order they are made. Ask for the script if I have not given one.
${NAMES}

MODELS TO USE NOW
- Pictures: ${doc.head.pictures}
- Video: ${doc.head.video}${doc.head.made ? `\nThe sample was made with ${doc.head.made}, an older choice. Keep its way of working and write the prompts for ${doc.head.video}. Make one short test clip first.` : ""}

${doc.body}`;
