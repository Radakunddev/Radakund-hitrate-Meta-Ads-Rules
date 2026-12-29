---
title: Tier list
order: 9.5
group: People on camera
summary: One person ranks the tools of a trade on a tier list, and the product lands on top at the end.
video: Gemini Omni Flash 1.2 or Happy Wan
fits: Software and services in a crowded market: AI tools, marketing, agencies, office software.
age: 20 to 45, people who know tier lists from YouTube and TikTok.
ai: real
skip: Markets where nobody knows the other options, and brands that may not compare.
when: The viewer already uses one of the ranked options and wants to see where it lands.
---

## Structure

First option, C tier, one reason → two more in B or A tier, each with one real strength and one limit → the product, S tier → what it does that the others don't → the close.

- Four options are enough. About 28 seconds.
- Rank honestly. A well-known tool that really is good goes high, with its true limit for this one job. The product is on top only for something the others really don't do. Viewers know these tools, and a false low rank costs their trust.
- Start with the first verdict: "[Option], C tier." No introduction.
- **Hooks:** four different lists, each for another task the audience has. The title of the board, the options and the reasons change with it.

## Layout (1080×1920)

- Top 42%: the person at a desk, close up, looking into the lens.
- Below, on black: the title, then the board, then the row of logos still waiting. The board fills the width.
- The title is the task and the word RANKED: "Product photo tools RANKED".
- The hook text is this title. No second box over the face.
- Captions sit at the bottom of the person's half, at about y 700, instead of the usual height. Never on the board.

## The board: let Claude build it

Claude builds the whole board in code and renders it as a video layer, or builds it in After Effects. Don't generate it with an image or video model, and don't record a tier list website by hand.

```
Build an animated tier list board, 1080×1110 px, black background, as a video layer for the lower part of a 9:16 ad.
Title: [task] RANKED, bold white sans, top left.
Five rows, each about 120 px high, on dark grey #1A1A17 with thin black lines between them. A coloured label cell on the left, about 155 px wide: S #FF7F7F, A #FFBF7F, B #FFDF7F, C #FFFF7F, D #BFFF7F, with the letter in small dark text.
Under the board, a row of square logo tiles, about 120 px: [logo files I attach], in mixed order.
The moves, timed to my voice file: [option → tier → the second its verdict is said].
For each move a mouse pointer comes in, picks up the tile, drags it in a curve and drops it in its row in about 0.6 to 0.9 seconds. It moves like a hand: it speeds up and slows down, overshoots a little and corrects, hesitates between two rows, and never sits perfectly still. The dragged tile lags slightly and tilts. A see-through copy stays in the old place until the drop. The tile lands on the word of the verdict, then the pointer wanders off to rest near what is being talked about. The tiles left below close the gap.
Tiles in one row stand side by side from the left. Each tile is only the logo, with no name label. Nothing else moves.
Use only the logo files I give you. Do not redraw a logo. Show me four stills before you render.
```

## Rules

- The tile lands when the tier is said, not before and not after.
- Every option gets something true and good first, then its limit for this one task. A list that hates everything reads as an ad.
- Nobody goes in D tier.
- The product comes last and has its reason: one thing it does that the others don't.
- Real companies' names and logos only when the brand says yes, and only with claims you can prove today. Otherwise rank ways of working: "By hand", "A freelancer", "A template".
- The person talks like someone who has used all four: "I've shipped ads from it, but..."

## Tips

- One person, one desk, one framing for the whole video. The clips are cut together without gaps.
- The voice comes first. The board is timed to it at the end, so a new hook only needs new clips and new times.
