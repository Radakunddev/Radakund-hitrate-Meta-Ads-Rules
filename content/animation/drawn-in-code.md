---
title: Cartoon drawn in code
order: 9
pictures: None, Python draws every frame
video: None, ffmpeg joins the frames
best: Tests with no credits, Fixed characters, Exact timing
summary: An inked cartoon that Claude draws as code, with no image or video model.
sample: none
---

## The look

- **Line:** warm sepia-black ink `#170b08`, 3 to 5 px at 1080 wide. Strokes swell and end in points. The finest ones turn dark red.
- **Colour:** flat fills, four or five locked colours with their hex values written down. One warm skin tone for the whole cast.
- **Shade:** two flat tones split by a hard diagonal edge.
- **Texture:** short ticks and dots, never long hatching.

## Build

1. Draw a design sheet first: each character with five heads (neutral, blink, anger, smug, shock), the hands and the palette.
2. Build each place in layers: front, middle, back, sky. Move them at different speeds.
3. Open mouths are fully drawn: lip, dark inside, tongue, both rows of teeth. The jaw drops with them.
4. Finish every frame the same way: soften the ink by 1 px, sharpen a little, shift the colour 2 px off the line, add fine grain and a light vignette.
5. Put the captions on after the finish, so they stay crisp.

## When to use it

When the exact timing or a completely fixed character matters more than rich movement. Hands are the weak point: keep them simple or out of frame. For an ad that has to look full, use the 1940s colour cartoon.

## How the sample was made

Python for every frame, ffmpeg for the video. It does not look good enough yet, so it is off the website.

## Never

- Thick, even, sticker-like outlines.
- Gradients on characters.
