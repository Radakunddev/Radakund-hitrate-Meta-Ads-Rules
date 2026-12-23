# Hitrate workflow by Radakund

The Hitrate team's rules, concept types and video styles for Meta ads, with a website to read them, play them and copy the prompts.

| Folder | What is in it |
|---|---|
| `content/rules/` | The rules. `base-rules.md` is the start; the others go deeper, one step each. |
| `content/workflow/` | The tutorial: every step in order, with the model for each. One file for live action, one for animation. |
| `content/concepts/` | One file per concept type: structure, rules, what worked. |
| `content/animation/` | One system prompt per animation style. |
| `content/repos.json` | The open tools we use, with their licences. |
| `src/styles/` | The editing styles. `prompt.ts` turns each into a prompt for After Effects, DaVinci Resolve or Remotion. |
| `src/` | The website. |

## If you are an AI assistant

1. Read `content/rules/base-rules.md` now. It holds for every ad.
2. To make a video, follow `content/workflow/live-action.md` or `content/workflow/animation.md` step by step. The model is what counts; run it on any hub or API that has it.
3. For each task open only the page you need: the concept type from `content/concepts/`, the style from `content/animation/` or `src/styles/`, the rule page for the step you are on.
4. Ask for the brand's facts, offer and banned words. Never invent them. The brand's own brief wins over these rules.

## Add something

- **A rule:** find the page it belongs to and change the rule that is there, or add one bullet with its reason. Never leave two rules that disagree.
- **A concept type:** add `content/concepts/<id>.md` with the same head as the others. The site builds its prompt from the text. For sample videos, put `<id>-1.mp4`, `<id>-1.loop.mp4` and `<id>-1.webp` in `public/media/concepts/` and the count in `content/samples.json`. Give it its steps and models in `src/making.ts`, and put the original character sheet and starting frame in `public/media/steps/` as `<id>-sheet.webp` and `<id>-frame.webp` (or write `pictures: none` in the head if it was made from the prompt alone). All samples of one type are made the same way: a film with a narrator over silent clips and one where the people speak are two types. The website shows only concept types that have a sample video; the others wait here as ideas.
- **An animation style:** add `content/animation/<id>.md`, and `<id>.mp4`, `<id>.loop.mp4` and `<id>.webp` to `public/media/animation/`. With no video yet, write `sample: none` in the head, and it stays off the website.
- Add a line to `CHANGELOG.md`.

This repository is public. No client, product or person's name, no quote from them, no offer, price or result in the text. Client videos never go into the repository: they are shown on the website, only with a yes, and live in the media storage. Write the general lesson with an invented business.

## Check and run

`npm install`, then:

- `npm run check` looks for private names, emails, keys, local paths and missing videos. It needs `.private/names.txt`, a list that stays on your computer.
- `npm run dev` opens the site.
- `npm run build` writes it to `dist/`.

## Videos

Videos are too large to keep in the code history, so `public/media/` is not committed. They are in the release called `media`, and every push to `main` rebuilds the website with them on GitHub Pages. After adding or changing a video, run `npm run media`. To work on the site with its videos, run `gh release download media --pattern media.tar` and unpack it into `public/`. For another storage, set `VITE_MEDIA_BASE` to its address when you build.

`SITE_BASE` is the folder the site is served from, such as `/playbook/`.

## Credits

Music in some sample videos is by [Scott Buckley](https://www.scottbuckley.com.au), CC BY 4.0. The track is named beside each video.
