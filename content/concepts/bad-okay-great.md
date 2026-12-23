---
title: Bad, okay, great
order: 9.7
group: People on camera
summary: One person judges three options in three words. Their logos fill three tiles above the head.
video: Gemini Omni Flash 1.2 or Happy Wan
fits: Software and services in a crowded market: AI tools, marketing, agencies, office software.
age: 20 to 45.
ai: real
skip: New categories with nothing to compare to, and brands that may not compare.
when: The viewer knows the first two options, and the third solves what bothers them in both.
---

## Structure

"[Option], bad." and why → "[Option], okay." with a real strength and a limit → "[Product], great." → the product at work → the close.

- About 20 seconds. The verdict is the first thing said.
- **Hooks:** four different first options or first reasons. From "okay" on, the body is the same in all four.

## Layout (1080×1920)

- A selfie close-up with empty wall above the head: that is where the tiles go. Plan this space in the starting frame.
- Three dark rounded tiles side by side, about 220 px each, at about y 240 to 460, with BAD, OKAY and GREAT in bold white under them. All three are there from the start, empty.
- Captions sit under the tiles and above the head, at about y 660, instead of the usual height. A soft dark band behind them if the wall is bright. The verdict word is in the brand's colour.
- The tiles take the place of the hook text. No extra box.
- While the product is shown, the tiles leave, the person moves up, and the product's screen fills the lower part. Captions go between the two, at about y 1030.
- For the close, the person is full screen again and the tiles are back, all three filled.

## The tiles and the screen: let Claude build them

```
Build three tiles for the top of a 1080×1920 ad, on a transparent background, as a video layer.
Tiles: 220 px squares, 40 px corners, #0E0E0E at 90%, a 2 px white border at 14%, a soft shadow. Centred as a row at y 240 to 460. Under them BAD, OKAY, GREAT, bold white sans, 46 px.
They pop in one after the other in the first half second, empty.
Each logo appears in its tile when its name is said: [name → second], from a slight blur, with a small overshoot, in about 0.3 seconds.
GREAT is special: a light sweep over the tile, a glowing border and its label in [brand colour].
Use only the logo files I attach. Do not redraw a logo.
Then build the product demo for the lower part from my real screens: one action for each sentence, on the word that names it.
```

## Rules

- One gesture for each verdict: thumb down, a so-so hand, thumb up. Ask for it in the clip prompt.
- One reason for each option, in one sentence.
- The "bad" one is bad for this task, not bad in general. Say which task.
- "Okay" gets a real compliment first: that makes "great" believable.
- Real companies' names and logos only when the brand says yes, and only with claims you can prove today. Otherwise judge ways of working: "By hand", "A template", "An agency".
- Quick talk, like a creator with no time. Cut every pause to about a quarter of a second.

## How we made it

- One picture of the person, and every clip starts from it: one clip for each hook, two for the body, one for the close. Two or three takes of each.
- Listen to how the product's name is said in every take. Throw out takes where the video model wrote words into the picture.
- No music, only light sounds on the tiles.
