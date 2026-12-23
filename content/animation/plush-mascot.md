---
title: Plush mascot
order: 11
pictures: Blender
video: Blender, exported for the web too
best: Brand character, Loading and empty screens, Short reactions
summary: One soft velvet character that floats, looks around, blinks and spins.
---

## The look

- **One clear silhouette** that still reads as a small icon. A round body made of soft lobes, plus one accessory with character, such as oversized round glasses.
- **Material:** velvet plush in one saturated colour. Roughness 0.92, strong sheen (weight 1.0, roughness 0.25, warm cream tint), very fine fuzzy bump, a trace of subsurface.
- **Eyes:** large glossy black buttons in soft hollows, one white highlight each. The studio lamps don't touch them, so only the planned highlights show. Eyelids in the body colour do the blinking.
- **Light:** bright and even, with one very large soft lamp from the upper left. Warm white backdrop with no visible horizon. No rim light and no coloured light.
- **View transform:** PBR Neutral, so the colour stays pure.

## Movement

Everything is quick to turn and slow to rest. No squash and stretch, because it makes plush look like rubber.

- **Float:** 3 cm up and down on a slow sine, about 72 frames a cycle at 24 fps.
- **Look around:** 4° the other way first, then a 25 to 30° turn in about 7 frames, slightly too far, then settle and hold for 20 frames. Tilt the head about 5° into the turn. Blink on every turn.
- **Blink:** closed in 3 frames, held for 1, open in 5. A double blink now and then.
- **Spin:** 22° back over 7 frames, then a full turn in 18 with a small rise, 12° too far, then rest. The glasses bounce a few frames after the body.
- Alternate the directions unevenly, so a loop never looks like one.

## Rig

Root, move (float, turn, tilt, spin), top and bottom lobes that follow late, face, glasses, two eyelids. Each clip starts and ends in the same rest pose, so clips can be joined in any order.

## Deliver

- A square or vertical video on the plain backdrop.
- A still with a transparent background.
- For a website: a compressed GLB with each clip under its own name.

## Never

- Lettering or a logo on the character.
- A famous character's silhouette, colour and accessory together.
- A crop through the glasses or the eyes. If it peeks from behind an edge, the edge sits on its chin.
