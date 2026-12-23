---
title: 3D reels in Blender
order: 14
summary: Characters, scenes, light, timing and rendering for short 3D films.
skill: Use when building, rendering or fixing a short vertical 3D film in Blender with a narrator: characters and rigs, scenes, screens as textures, camera and light, colour management, word timing that drives every shot, captions drawn in code, music and sound levels, render settings and times, encoding and checks. The technical setup only: the idea, the script and the look come from the brief.
---

A vertical film rendered in Blender: 1080 × 1920, 30 fps, about 20–30 s, with an English narration (ElevenLabs v4) under
the pictures instead of a presenter on camera. Code builds the scenes, the shots and the captions; Blender renders.
This page holds only the technical setup. The idea, the script and the look come from the brief.

Companions: “Edit and sound” (sound, loudness, export), “AI video production” (generated footage and credits),
“Checks and feedback loops” (checks before delivery).

## Ground rules

- **Every shot is a real Blender scene.** Image-model renders (GPT Image 2) are storyboard and style guide only and never
  appear in the film. No video generation in this format.
- **Never pass a generated image back in as a reference.** Repeated reference passes warp the character; reference the
  original turnaround only.
- 2D only for the captions, a CTA pill and screen content mapped onto 3D screens.

## Characters

### Build

- **Never metaballs.** Live metaballs re-mesh every frame and the render "warps"; blobs make lumps where parts meet.
- Build every form as a loft of superellipse rings under a subdivision surface, weighted ring by ring. Parts plug into
  each other like a vinyl figure's parts.
- **Bake each character to static meshes, in its own .blend file and collection.** A character module keeps the file
  and collection names in one place; one builder script per character.
- Proportions are set in heads (for example a small character about 3.5 heads tall, a big one about 5.3).

### Rig (the same bones on every character)

- Root, pelvis, spine, chest, neck, head; clavicle, upper arm, forearm, hand (with a prop socket); thigh, shin, foot.
  IK controls and poles on every limb, off by default. A hinge on a hem lets clothing lift when the character sits.
- Helper functions worth having:
  - `load(path, collection, tag, loc, yaw)` to bring a character into a scene;
  - `pose(armature, spec, frame)` with armature-space operations: `aim` a bone at a direction, `aimz` with its thumb
    side, `rot` about its head, `move` / `shift`; left-side operations mirror;
  - a pose library (stand, look up, phone, walk, sit, cheer, cross arms…);
  - `reach(armature, body_ops, side, target, pole)` puts a wrist on a point (two-bone solve, plain FK);
  - single-bone changes from a posed base, for example a head tilt or a nod (X+ nods down, Z+ turns to the character's
    left).

### Colour

- **Use the PBR Neutral view transform. AgX turned a saturated brand colour pastel.**
- A small branded element (a mascot, a logo object) can be excluded from the room's lights and lit with its own
  shadowless suns through light linking (key 2.4, fill 0.8, a front fill), so it keeps its colour in every shot.

## Scenes and staging

- **Scale the set to the character.** A short-legged character needs the floor raised (0.18 m in the room set) so the
  chair and desk fit and the feet stand on the floor. Typing is keyed on the wrists, head and spine of the rig.
- **Locations** are built in Blender after the storyboard's mood, for example:
  - a field: geometry-nodes instanced wheat, a storm-to-dawn sky world mixed by one keyed value, emissive lightning plus
    a flash sun, geometry-nodes rain. **Keep wind in the wheat slow and broad;** fast, small noise made the field warp;
  - a rainy platform: wet concrete, sodium lamps, neon area lights reflecting on the wet floor.
- **An abstract stage** (dark floor fading to black, graphite props, paper cards) works for showing results as objects.
- **Screens are textures.** The monitor shows a real UI kit with demo data only. A typed message is an image sequence.
  Phone close-ups are shot from the character's point of view, so the text reads.
- **Hide sets per shot** with keyed `hide_render` on each set's root and its children.

## Camera and light

- One move per beat, or a hard cut on adjacent frames. 30–45 mm for wide and medium shots, 60–70 mm close, f/2.8–5.6,
  motion-blur shutter 0.5. A 24 mm low angle and a short camera shake work for an entrance.
- **Room light:** a closed room, daylight only through one window: a low warm sun (azimuth 48°, elevation 14°), a cool
  sky fill with `visible_glossy` off, a warm lamp and a rim, light haze. The monitor casts no shadow.
- Sun lights inside a closed room need `use_shadow=False`, or the walls block them.
- No glow or grain layer over the finished reel.

## Narration

- ElevenLabs v4, one fixed stock voice, stability 0.5, similarity 0.8, audio tags allowed. One take per line.
- Prep script (a venv with faster-whisper, soundfile, numpy): pauses of 0.30 s or more cut to 0.20 s, sped up to 110 %
  with the pitch kept, levelled to −16 LUFS. It writes the processed WAV and a word-time JSON.
- **Whisper's word times must match the script word for word,** or every cue lands wrong.

## Narration timing drives the shots

The narration is the clock. A shot table runs on the word times:
- frame = round(t × 30) + 1; each shot names its scene set (location, room, stage);
- a `CUE` table holds the word times for every animated beat (an object reacts on the word that names it);
- a `KEY` table holds the caption words that get the accent colour;
- `MUSIC`, `DROP` and `BODY_IN` set the music bed.

## Captions

Drawn with PIL in the assemble script, one word at a time.
- Helvetica Bold, 92 px in the hook and 104 px in the body; centred at y 1100 with 120 px side padding; single,
  width-based lines; no one-word orphan at a sentence end.
- Entrance: blur 14 → 0 over 0.28 s with a small settle.
- **Key words enter ivory and turn to the accent colour at +0.12 s, then one warm shine sweeps them.** The shine runs only
  over the accent words. Shadow on ivory words only.
- Safe zones: nothing important in the bottom 20 % (y > 1536) or the right 12 % (x > 950), where the platforms draw
  their buttons.

## Music and sound

- Music runs from the first frame. Leave a 0.3–0.4 s gap after the hook so the drop hits.
- Levels: narration −16 LUFS; the bed about −35 LUFS, 4 dB louder under the hook; final master −14 LUFS, −1 dBTP.
- Check a track's lyrics with Whisper before cutting it in, and never download music from video platforms: use files the
  owner supplies.
- Never judge sound by guessing. With earshot: `timeline --cues` gives sync per cue (offset in ms, against chance),
  `sheet` draws a PNG to open and read, `critique` scores the mix, `measure` gives exact LUFS and dBTP. `earshot kit`
  renders effects for a code-made film from its bank; effects ride 3–10 dB over the music, which dips 6–12 dB for
  0.3–0.5 s before a big hit. Details in “Edit and sound”.
- Whisper on a finished mix skips words under the music: check the export's words on a Demucs vocals stem.

## Rendering

- Blender 5.4 in the background. One script per scene set (room, stage, location), each taking resolution and samples;
  environment variables pick the reel, the screens, check-still frames and the output folder, and can save the .blend.
- **Check stills first,** then an **animatic** at 0.5 resolution and 16–24 samples. Keep finished comp frames between
  runs.
- **Final:** full resolution, the room at 64 samples, stage and locations at 48. Two reels took about 5 hours on an
  RTX 4060.
- **Long renders on a laptop:** hold `caffeinate -i -m -s` and run a battery guard that pauses Blender at 8 % battery and
  resumes it at 22 % (a 30 W charger loses about half a percent a minute under a full-quality render). A resume switch
  re-renders only the missing frames after a power loss.

## Pipeline

1. A spec file: the lines and the narration take per reel ID.
2. Narration prep → processed WAV + word timeline.
3. The shot table for that reel.
4. Blender scene sets, check stills first.
5. Assemble the animatic.
6. Final render, then assemble the master: −14 LUFS, two-pass x264 (preset slow, High profile, yuv420p, capped at
   20 Mbps) under 48 MB, AAC 256 kbps, plus a caption file. Platforms re-encode anyway, so this is plenty.

## Approval gates

Spoken text → storyboard plates (only if asked) → check stills → animatic → final. Never move past a gate without a yes.

## QA before delivery

- A QA script prints format, frame count, size and loudness and writes two contact sheets beside the master (both sides
  of every cut, three frames a shot). **Look at the sheets.**
- The narration's words match the script (on the vocals stem); cues land on their words; the drop lands where planned.
- No warping; brand colours hold; screens read and show demo data only.

## Costs and credits

- Only the narration and any storyboard plates cost credits. Blender renders cost time.
- Estimate before every batch and wait for a go-ahead. One take per line.

## Blender 5.4 gotchas

- Parenting with keep-transform needs `view_layer.update()` first, or props land at the origin.
- Actions have no `.fcurves`. Set `preferences.edit.keyframe_new_interpolation_type` (LINEAR for moves, CONSTANT for lens
  cuts) and key every animated property at each shot's start and end.
- A glow plane in front of a layer must be ring-only: an opaque black material stays black inside at strength 0.
- Sun lights inside a closed room need `use_shadow=False`.
- Background `print()` is buffered, so watch the "Saved:" lines. Pass absolute output paths.

## What was learned

- Live metaballs and fast, small wind noise both warped the render → lofted, baked meshes; slow, broad wind.
- AgX turned a brand colour pastel → PBR Neutral, plus shadowless, light-linked suns for the branded element.
- Generated images passed back in as references warped the character → reference the original turnaround only.
- Whisper on the mixed export skipped words under the music → check the words on a vocals stem.
- A 30 W charger falls behind a full-quality render on a laptop → caffeinate, the battery guard, resume.
