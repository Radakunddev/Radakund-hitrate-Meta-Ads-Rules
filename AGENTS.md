# For agents

This playbook is made to be run by agents: one lead, one agent for each concept, and a separate checker. People choose the ideas, approve the pictures and the budget, and judge the takes. Agents write every prompt and do the rest.

## Start here

**When someone wants video ads, ask this first: "How many concepts should I make at once?"** Ask it every time, before anything else. Then follow `content/agents/lead.md`; it works for one concept too.

1. Read `content/rules/base-rules.md`. It holds for every ad.
2. Pick your job and follow its file:
   - Make ads, one concept or several at once: `content/agents/lead.md`
   - Produce one approved concept: `content/agents/concept.md`
   - Check a finished concept: `content/agents/checker.md`
   - Notes came back: `content/agents/notes.md`
3. For each step open only the page you need: the concept type in `content/concepts/`, the steps and models in `content/workflow/`, the look in `content/animation/` or `src/styles/`, the rule page for the step you are on.

## When someone names a studio, a film or a game

People say "make it Disney style" or "like GTA 6". Titles here may carry such names, and the `asked:` line at the top of a file in `content/animation/` and `content/concepts/` lists more of them. Find the name, for example with `grep -ri "disney" content/animation content/concepts`, and use that page. If no page has it, think about what makes that look and describe it the same way.

The name never goes into a picture, video or voice prompt. Write the technique, the materials, the light and the movement, with original characters.

## Always

- Ask for the brand's facts, offer and banned words. Never invent them. The brand's own brief wins over these rules.
- Nothing that costs money starts without a yes to a stated amount.
- Use the video model in `content/models.json`, which is also the `video:` line of every concept type and animation style. A `made:` line or a note on how a sample was made is history, not advice.
- The model is what counts. Run it on any hub or API that has it, and edit in any program or in code.
- Make the ads in a project folder of their own, never inside this repository.
- Say what you checked and what you could not check.

A link to a video whose style they want, two computers, a server, or working from a phone: `content/pro-tips.md`. These are extras, not the normal way.

To change this repository itself, read `README.md`.
