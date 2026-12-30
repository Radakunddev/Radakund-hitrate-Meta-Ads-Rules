---
name: video-edit-and-sound
description: "Use when building, re-cutting or finishing a short vertical video: the edit written as code, choosing DaVinci Resolve, After Effects or Python with ffmpeg to render it, tight cuts at word edges, captions, inserts, end cards, music, ducking, sound effects on the exact frame, loudness and export names. Also when a reviewer's note must become a one-line change and every version renders again. Use it even when nobody mentions sound."
---

# Edit and sound

This page is how Claude turns approved clips and voice files into finished 9:16 ads and reels. Code writes the edit. An editing app renders it. A note from a reviewer becomes a one-line change, and every version renders again.

Companion pages in this set:
- “Ad concepts and hooks”: the script, the hooks, what goes on screen.
- “AI video production”: the clips, the stills, the voices.
- “UGC prompts”: phone-footage looks for clips and frames.
- “Checks and feedback loops”: the after-render checks and the review and learning loops.
- “3D reels in Blender”: its own format; the sound and export rules here still apply.

## How the edit is built

- Claude writes the edit in code: the cut list, the captions, the inserts, the end card, the music bed and the mix.
- The edit is tied to no program. We render mostly in DaVinci Resolve or After Effects, driven by scripts, but the same cut list works in Premiere Pro or as plain code (ffmpeg, Remotion). Use the one you have.
- Plain Python + ffmpeg, with no editing app, is for quick builds and fast fixes.
- Why code: a timeline in a config can be re-cut in seconds, and every version of a concept stays in step.
- Don't describe the workflow as "mostly cut in ffmpeg". It is "code writes the edit, the editing program renders it, ffmpeg for quick builds and checks".

## Choosing the editing tool

| What the ad is | Tool | How Claude drives it |
|---|---|---|
| Live action: skits, podcasts, talking heads, walk-arounds | DaVinci Resolve | A Lua (or Python) script builds the timeline: cuts, captions, inserts, music. Run it from Resolve's Scripts menu, then render. |
| Motion graphics: animated product UI, kinetic type, a signature caption look | After Effects | `.jsx` scripts open the project, fill it and render it (`File > Scripts`, or `AfterFX -r run.jsx` from the shell). |
| A simple cut or a fast fix | Python + ffmpeg | Python and ffmpeg cut, caption, mix and master. Fastest to re-cut, but there is no project to open and adjust by hand. |

Our habit: live action → Resolve. Motion graphics → AE. Simple cut, fast fix → ffmpeg. With another program, keep the order of work and the checks, and change only the script.

## The edit config

One config file per concept holds the whole edit. Every version (hook) of the concept builds from it.

- `files`: a short key per source clip.
- `hooks`: one piece list per hook. Only the opening changes between versions.
- `body`: the shared piece list after the hook. The end card is its last piece.
- `body_v` / `body_lines_v`: per-version body pieces and lines, when one version's lines differ. The timeline flexes with them.
- A piece is `[clip key, start, end, label, flags]`, in **clip** frames or clip seconds, never in timeline time. The timeline is the sum of the pieces, so moving one piece moves everything after it.
- `hook_lines` / `body_lines`: the exact script text. Captions are taken from here, not from a transcript.
- A line flagged `nocap` gets no caption when its words are already on screen (on a lower third or the end card). The after-render check still compares it.

Piece flags used in practice:
- `gain` (dB on the clip's own sound; `-80` mutes a track), `dip` (a gain dip on a stretch, with 10 ms ramps).
- `zoom`, `pan`, `tilt` (a punch-in, for example 1.12, gives a cut variety without a new clip).
- `video` (show another clip's picture for the same length, such as a reaction shot, while the sound stays).
- `vo` (voice files placed at a frame inside the piece), `sfx` (a sound file at a frame, with dB).
- `inserts` (an overlay sequence from a frame, for a length, with or without captions over it).
- `blur` (boxes blurred in the source, such as printed text on a prop), `blur_in` / `blur_out` (a quick blur into or out of a graphic).
- `xfade_s` and `tail_s` (how the clip sound crosses the cut), `music_lift` (dB), `endcard`.

A small example, with neutral names:

```json
{
  "files": {"h1": "hook_sign.mov", "h2": "hook_flour.mov", "b1": "oven.mov", "b2": "till.mov"},
  "hooks": {
    "1.1": [["h1", 3, 52, "she flips the sign to Open", {"gain": -3.0}]],
    "1.2": [["h2", 3, 60, "flour cloud on the counter", {"zoom": 1.12}]]
  },
  "body": [
    ["b1", 10, 58, "trays into the oven", {"gain": -80.0, "vo": [["n1", 4]]}],
    ["b2", 24, 71, "phone buzzing by the till", {"inserts": [[0, 48, "messages_card", {"captions": true}]]}],
    ["end", 0, 96, "end card", {"endcard": true}]
  ],
  "hook_lines": {"1.1": "Who opens a bakery at 4 am?", "1.2": "Flour everywhere. Again."},
  "body_lines": ["Every morning starts the same.", ["Order for twelve, by noon.", {"nocap": true}]],
  "hook_text": {"1.1": "Who opens at 4 am?"},
  "xfade_s": 0.1,
  "music": {"src": "bed.wav", "start": 2.25, "bed_lufs": -31.0, "lift": 2.0},
  "master": {"lufs": -17.8, "tp": -2.0}
}
```

Keep a `why` note in the config for every choice a reviewer asked for (a piece left out, a gain, a track). The next person sees why it is there.

## Notes become one-line changes

- A reviewer writes "The tray appears at 0:09". The piece's clip start 2.05 becomes 2.50. Every hook version renders again, gets checked, gets delivered.
- Change the config, never one rendered file by hand. A fix made in one export is lost at the next render.
- Save the config before a big change as a copy (`..._before_<change>.json`). Old builds stay reproducible.
- Adding sound effects or any change to a delivered video is a revision: a new project file copy and a new export version. Never overwrite the delivered one.

## Build order

The pipeline script runs in stages, so one stage can be redone without the others:

1. **preview**: each version's dialogue (pieces + voice files, no music) as a WAV, plus the cut list with times.
2. **words**: transcribe each preview with word times (faster-whisper; large-v3 hears names and jargon better than a medium model) and find the speech stretches with a voice detector.
3. **captions**: put the exact script text on the measured word times.
4. **inserts**: draw the UI cards, memes and lower thirds as PNG sequences.
5. **end card**: draw it, one per version if a line on it changes.
6. **overlay**: captions, hook text, inserts and end card as one transparent clip per version.
7. **music**: one prepared, ducked bed per version.
8. **assemble**: picture + overlay, and the mix (dialogue + voice files + sound effects + music).
9. **master**: loudness and true peak, AAC.
10. **verify**: see “Checks and feedback loops”.

In Resolve or AE the same order holds: the script fills the timeline or comps from the same data, and the app renders.

## Before the cut: the clip sound

- **Scale every source to the delivery size first** (1080×1920, 24 fps). Some video models return 720×1280; mixed sizes break the overlay chain.
- **Drop the first frames of a generated clip.** Some models show the reference sheet on frames 0 to 2. Start every piece at frame 3 or later.
- **Level the dialogue before editing.** Measure only the spoken parts of each clip (a voice detector finds them) and bring every clip's speech to the same loudness (the pipeline used -17.6 LUFS). Bake the gain into a copy of the clip; keep the sound as float with no peak cap, since the master limits.
- A clip with no speech takes the gain that puts its background noise level with the speech clips' noise, so the room doesn't jump at the cut.
- **Check generated clips for invented sound.** A video model can add music or voices to a track. earshot's AudioSet labels per window, or Demucs, tell you. Mute that track and use room tone instead.
- **Take out stray sounds**: message clicks, sighs, breaths, a gasp. Also under a narrator.
- **One continuous room tone** under the film where clips are silent or voice-only. Loop it with equal-power crossfades, fade it out over about 0.4 s where the end card starts. Take it from a quiet stretch with no taps or clicks; a low-pass keeps keyboard clicks off the voice's sibilants.
- Voices and camera sound otherwise stay as recorded: gain and limiter only.

## Cutting

- **Cut at word boundaries.** A cut never clips a word. Check every cut: measure the 80 ms just outside the kept range; if it is within 14 dB of the clip's speech level, a word was cut. Also flag two kept ranges of one shot less than 1.5 s apart in the source: that is a visible jump cut.
- **Tight dialogue cut** when the script wants pace: keep only the speech, cut pauses longer than 0.22 s, give each kept stretch a 0.06 s lead and a 0.12 s tail, drop stretches under 0.25 s (a rustle, a click). Mark pieces that must keep their silence (a reaction, an action the story needs) as `hold`.
- Find the speech for a tight cut from the clip's own loudness. Transcriber word times were off by up to 0.4 s, so they place captions, not cuts.
- **The clip sound across a cut**: an equal-power crossfade centred on the cut (about 0.1 s), shorter where a word starts right after it; otherwise 12 ms fades. A piece's own room sound can run past the cut and fade (`tail_s`) instead of stepping down.
- **Pace**: no fake laugh, no long pause that slows the cut. Hold a UI beat only as long as it takes to read. Dwell about half a second after a line that should land.
- **Cut faults reviewers catch**, so check every cut for them: someone looking into the lens, a head jump at a cut, the same action twice, a prop that changes between shots, a picture that flips, someone standing up for no reason, a smile where the line needs a reaction, AI physics (a body through a table, paper appearing from nowhere).
- Picture and words match: what a person does fits the line being said.
- **A line cut from a one-take voice file runs until the take is really silent** (three 20 ms windows in a row under about -66 dB). Transcriber word ends come 0.1 to 0.5 s early on soft endings, and a cut there turns "taxes" into "tax" and "paperwork" into "paper". Transcribe the finished export, not only the take: that is where a lost ending shows.
- **A word in the transcript can still be missing for the viewer.** A transcriber writes down words a person only mumbles with a closed mouth. Measure the level of short lines against their neighbours and look at the mouth; a mumbled line needs a new take.
- **In a video shot from one angle, the cuts alternate between close and wide,** as plain cuts with no animated zoom. Why: the change of framing holds attention where nothing else changes.
- **Find cut words from the letters, not from a transcript.** A transcriber guesses the word times and fills in what is missing, so a clipped "Ch" or a lost final "k" passes. Instead: (1) align the known script to every take letter by letter (a CTC speech model such as wav2vec2 with forced alignment); (2) from each word's first and last letter, follow its sound outward in three bands (below 1 kHz, 1 to 4 kHz, above 4 kHz) until all three are back at the room's level, so a soft s, f, t or k counts; (3) lay the edit over it, fades included, and report every word whose sound the cut removes, with the milliseconds and dB lost, and every scrap of an unused word that is still heard. Use the cut points the renderer really uses, after any automatic extension. Test it on cuts a reviewer has already flagged before trusting it.
- **List the script words that no kept piece covers** before rendering. A word that falls just behind a picture cut ("that part's free") drops out without any other check noticing.
- **Trim every picture piece to an exact frame count** after its frame-rate step, holding the last frame if it comes up short. One piece that is a frame long pushes the next full-screen card off its base and shows one black frame.
- A re-voiced line is a new take over the same picture, matched in loudness to the old one. A beat that needs a new clip is regenerated as one whole take, not patched with an insert.
- Draw all text and marks in post (time stamps, check marks, step arrows, cards). Never let the video model letter them.

## Captions

### Timing

- The caption text is the script, word for word. The transcript only gives the times.
- Match script words to heard words with a sequence matcher. Normalise both sides first: numbers to words, split compounds, strip punctuation. A word the transcriber missed takes the time between its neighbours.
- Chunk into cues of up to three words and about 18 characters. Break at punctuation and at line ends.
- A first word the transcriber stretched back over a silent shot starts with its phrase.
- A cue never crosses the hook/body boundary: body captions never show over the hook's picture, and the other way round.
- A cue that starts just before a cut but belongs to the clip after it waits for the cut (snap window about 0.3 s), unless its first word really is said before the cut.
- Each cue ends about 0.12 s after its last word, lasts at least 0.28 s, and ends before the next one starts. In fast speech no cue is shorter than 0.3 s; the next one starts a little late instead.
- Hide captions while a full-frame insert without captions, or the end card, fills the frame.
- When the transcriber misses a word entirely, set that cue's time by hand in the config.

### Default look

- **Base rule: every piece of text stays inside the safe zone,** y 270 to 1250 and x 65 to 1015 on 1080×1920: captions, hook text, lists and time labels. Let the edit script stop with an error when a box is outside. In a close-up where the face fills the zone, move the picture up so the text fits under the chin (cut the top, stretch the strip hidden by the app's buttons); if that isn't enough, the text goes on the hair, the hat or above the forehead, never down below the zone.
- A heavy sans in white with a dark stroke, centred, auto-shrunk to fit about 950 px.
- Body captions at one height (about y 1110 to 1190 on 1920). A hook can have its own height so it clears the faces.
- Over a screen or monitor in the shot, put the line just above the screen's top edge, not over its content.

### Gradient + shine (readable on changing backgrounds)

For word-per-layer captions over busy footage whose brightness keeps changing (handheld, light walls, dark machines), where coloured words get hard to read:
- Highlighted words get one gradient spread across the line's coloured words (for example blue `#6FB2FF` to violet `#A066FF`, left to right), so a phrase reads as one sweep. No dark drop shadow on them.
- A narrow soft shine band (CC Light Sweep) passes once, from fully outside left to fully outside right, across **every** coloured word, short ones too. Band width about 22 % of the word, clamped to 26–110 px.
- White words keep their own readability shadow.
- A soft glow behind the gradient words was tried and rejected. Don't offer it again unless asked.
- In AE, 3D caption layers read effect points in comp space: wrap ramp and sweep points in `toComp([x, y, 0])`, or short words come out flat and the shine misses them.
- Adding an effect in ExtendScript invalidates earlier effect references. Look effects up again by name before moving or removing one.
- Check by rendering one frame mid-shine (about 0.2–0.35 s after a coloured word appears) and one after it, on a short word too.

### One baseline per line

Every word of a line sits on one baseline. Words anchored on their own text-box centre slide up or down by their ascenders and descenders; move each word to the line's median baseline.

### Kinetic word-by-word subtitles

For music-driven or high-energy pieces:
- The current word sits in the centre, scaled to fit about 900 px.
- Older words shrink and stack above and below it, at most two per side; overflow words slide out sideways.
- Short words (three letters or fewer, not the last word) leave the frame instead of stacking, so nothing overlaps.
- Entrances come from below or from the right; from the right when something already sits below the centre.
- A wide, soft glow behind crisp letters keeps it readable. A tight, heavy glow was too much.
- Keyframes hold only target values; one ease-out expression moves between them. Layer motion blur on.

Another word-by-word variant: each word blurs in on its own time; a key word big and uppercase, the words before it small and italic above it.

### Native text boxes

The platform's own text look: each phrase in sentence case, dark text on a white rounded box that hugs every line, the boxes of one phrase joined. The phrase pops in whole on its first word. Use the closest installed match to the platform font.

## Hook text and on-screen text

- The hook text overlay is there from frame 1, static, with no animation and no sound.
- The hook text stays on into the first body shot, so check it over its whole window: several frames of the hook and several of that first shot. When a face is in the way, move the text sideways or to chest height for the whole window. It never jumps at the cut.
- Its box wraps the text tightly: one box per line, as wide as that line, lines touching (the native TikTok and Instagram text style). The box is yellow (about `#FFD60A`) with black letters. Why: a white box is easy to overlook on a bright picture.
- It stays 1 to 2 seconds into the body, over the first body shot, so it can be read to the end. If captions run at the same time, they go right under it. Keep it out of the top and bottom danger zones.
- **One visual element in the hook**: a meme or a text overlay, never both, never two of either. A meme in the hook is big. Inside one concept, keep one recurring meme rather than a new one per hook.
- No logo in the hook: it breaks the curiosity gap. The logo lives on the end card.
- Word wall format: the text fills 40–50 % of the picture, inside the text safe zone.
- Before/after labels are loud pills: red "Before", green "After", white bold text.
- In a two-person or split-screen story, the names stay on screen the whole time. Nobody's body sits in the bottom danger zone.
- Run the brand's banned-word list over every text layer before a render (captions, overlays, cards, word walls).

## Inserts and lower thirds

### Podcasts

- Memes and UI cards are **lower thirds over the podcast shot**, never full-screen cutaways. Why: a full-screen cut takes the viewer out of the podcast, and the hook only paid off after a cut.
- The hook's meme or card is on screen **from the first frame of the hook**, with no fade-in.
- Body cards fade and rise in over about 6 frames and fade out over 4–5. Never two cards at once.
- Layout on 1080×1920: card band about x 60–1020, top near y 1180, never below about y 1540 (the platform's bottom UI zone). Keep clear of the buttons on the right (x up to about 930). Captions sit above the card. Nothing covers a face.

### Memes

- A meme appears in its **original form**: the whole image unchanged (header, caption, photo, watermark), never re-typeset, never cropped or recoloured. Scale it as large as the space allows so its own caption stays readable. A thin edge, rounded corners and a soft shadow are all that is added.
- Centre the meme horizontally.
- The caption goes **above the meme, below it, or slightly over its top edge**, never in a column beside it. Why: a meme column plus a caption column splits the frame in two and reads as cluttered. Below the meme only if it stays clear of the bottom UI zone.

### UI cards and screens

- An app people know looks exactly like the real one (ChatGPT, iMessage), built from a current screenshot: “Base rules”.
- Plain, clean UI and modest motion. Overdone AI-style motion graphics read as fake.
- No "Example" label on any UI. The data stays illustrative: no real customer, no claimed result.
- Over live footage, UI is a clean lower third or a full-screen card, not tracked onto a moving screen in the shot, so it never drifts.
- A full-frame insert is opaque from its first frame: no black frame, no flash.
- Phone messages are a full-screen, real-looking iOS Messages thread, held long enough to read, never a small card that flashes past.
- Vlog-style time stamps: small, top left, white with a soft shadow.
- Small post-made marks (a day card, a check badge, step arrows) pop in with a short overshoot ease and hold.

## End card

- Drawn in code from the brand kit: background, logo as the brand's own site renders it (modest size), headline, one body line, a button.
- Its lines can appear one by one, each on the frame where the voiceover reaches it.
- One end card per version when a line on it changes per version.
- Anything the end card names (a trial, a discount) is introduced in the body first, or the card hangs without context.
- The cut into the end card is smooth, with no white flash.
- No end card where the format carries its own close (a before/after split, a word wall).

## Music

- **Choice**: a licensed track or a generated bed (Eleven Music). Own or licensed tracks only, never copyrighted music. Note the source and licence in the config; a "no copyright" upload does not confirm paid use, so flag it.
- **Fit**: the genre matches the tone. A comic saxophone under a serious beat read wrong, except where the sax was the joke.
- **Start**: the bed starts at the track's drop (set `start` in seconds), not at its intro.
- **The ffmpeg bed chain**: trim from `start`, high-pass at 120 Hz, sidechain-duck by the dialogue (threshold 0.06, ratio 2.5, attack 20 ms, release 300 ms), level so the ducked bed sits about -31 LUFS under dialogue near -18 LUFS, fade in 0.3 s, fade out over the last 1.5 s. The general rule is a bed about 20 dB under the voice.
- **Lifts**: +2 dB on the end card; small lifts on a piece (`music_lift`) with 0.3 s ramps.
- Check a bed or a clip for music with earshot before you rely on it (Claude can't hear).

## Sound effects

### Taste

- Sounds support the cut and never lead it. One sound per real event: the hook's first frame, a scene change, a card landing, a click the cursor really makes, typing where text really types, the result reveal, the call to action landing.
- Nothing on flicker, drift or a static frame.
- A wrong sound is worse than none. No fitting sound means a quiet moment.
- Don't double: skip the cue when the music already hits on the cut or the clip has its own sound there.
- No whoosh when a card flies in (UI cards, notes, phone cards, the end card). Small quiet pops may stay. The hook text has no sound.
- Whooshes on transitions are the cheapest trick: short and few. Prefer real-recording sounds that match what is on screen (paper, keys, a camera, foley).

### Where in the build

Run it when picture and voice are locked, before the final master, in the project's own work folder.

1. Render a review MP4 with voice and music as they will ship.
2. Write the event list from the build itself. The config knows every moment: the cut times, the frame a card pops in, a cursor click, a typed text run. Times in the render's seconds:
   `[{"t": 0.00, "type": "whoosh", "len": 0.5}, {"t": 1.20, "type": "pop"}, {"t": 2.10, "type": "key", "len": 1.4, "n": 17}]`
   With no build data (an outside edit), find candidate moments in the picture, then look at the frames around each one and write the list yourself. An automatic draft is a start, not an answer.
3. **Real SFX** turns the list into a cue sheet from the own library and places each sound on its exact frame. Choose all its flags before editing the sheet; a rerun wipes hand edits.
4. Cues the library can't fill go to **Openverse** (below). No pick means that moment stays quiet.
5. Mix with the SFX ducked under the voice when there is speech. Read the plan first, then mix.
6. Run its self-critique, fix only the three worst problems, mix again.
7. Real SFX's MP4 is only a preview. Its separate SFX WAV goes into your own project as its own audio layer (Resolve, AE) or as a stem into the ffmpeg master. In AE keep audio layers about 6 dB down so the render does not clip; the master sets the final loudness. Zero clipped samples on the render and on the master.
8. Tell the person in charge which moments to listen to.

### Placing and levelling

- Each role has a peak level (hit -4, whoosh -9, riser -12, click/UI/pop -14, ambience -24 dBFS). Within a role, sounds are brought to one perceived loudness: equal peak is not equal loudness.
- A sound that gets loud fast is placed by its arrival; a riser or swell by its peak. Placed by the peak, a noisy sound can land before the picture.
- Under a voice, duck the SFX by the voice. Too deep a duck makes quiet typing and ticks vanish; move them into pauses instead.
- A stereo sound with its channels in antiphase disappears in mono (a phone speaker, one earbud). Play it from its louder channel.
- Lowering one thin, bright sound that sets the film's peak is better than raising everything else.

### Sources and licences

| Source | Use |
|---|---|
| Own sound library (Real SFX) | Anywhere. First choice. |
| A CC0 UI sound pack | Anywhere, but it is synthesized; use it only for interface moments, or not at all when the brief says "real sounds only". |
| Openverse, CC0 or Public Domain Mark | Anywhere, including paid ads. |
| Openverse, CC BY | Organic posts only, with the credit line in the caption. An ad can't carry the credit. |
| NC, ND, SA licences | Never. A sound timed to picture makes the video an adaptation, so BY-SA would spread to the whole video. |

- Openverse does not promise a licence is right. For paid work, open each sound's source page before delivery.
- Openverse without a key: 20 searches a minute, 200 a day. Never loop searches.
- Never upload the person in charge's audio or video anywhere.

### Listening with earshot

Claude can't hear. No sound, track or ambience is picked because its file name looks right.
- Describe the sound, not its job: source + material + action + character ("a ceramic mug set down on a wooden counter", not "a sound for the logo"). Try two or three phrasings when a score is borderline.
- A pick needs a match score z of at least 2.5 (3 or more is strong) and a realness score p_real of at least 0.77 when real sound is wanted.
- Judge the exact trim you will use, not the whole multi-take file. A trim marked as starting or ending inside a sound is not used as is.
- To choose between two, A/B them against the same description.
- Report the numbers ("z +3.1, p_real 0.92"), say what was measured, and name the moments the person in charge should listen to. Taste is the person in charge's call.

## Assemble and master

- **Picture**: each piece trimmed in frames, scaled to fill the frame height, then zoom and pan; the overlay clip on top (converted with the BT.709 matrix).
- **Mix**: dialogue (levelled clips, crossfades, room tone) + voice files + sound effects + the music bed, kept as float until the master.
- **Loudness target: about -18 LUFS integrated, true peak under -1 dBTP.** The ffmpeg master aims at -17.8 LUFS with the limiter holding -2 dBTP, which keeps the AAC file safely under -1.
- **Method**: measure the mix, set the gain, run a 4× oversampled limiter (a true-peak stand-in), encode AAC, measure the encoded file again. Repeat up to four passes until it is within 0.15 LU of the target and under the peak ceiling. The codec can push a peak above its input, so always measure after encoding.
- In Resolve or AE, render with the audio below clipping and finish loudness the same way.

## Exports and naming

- Delivery file: 1080×1920, 24 fps, H.264 (CRF about 14, slow preset, max rate 20 Mbit/s), yuv420p, tagged BT.709, AAC 320 kbit/s at 48 kHz, `faststart` for web playback.
- A smaller preview (540×960) is fine for review, never for delivery.
- One name pattern for every file, version included, for example `<Batch> Concept<N>.<hook> <Brand>.mp4`. The same name in every folder.
- Folders per batch: one folder per concept with its sources and links to its newest exports; older versions in its `old/` folder. The whole layout: [output folders](https://github.com/Radakunddev/Radakund-hitrate-Meta-Ads-Rules/blob/main/content/rules/output-folders.md).
- **One combined latest-export folder per batch**, flat, holding the newest export of every video. Why: the person in charge looks for the finished videos in one place, not in concept folders and their old-version subfolders.
  - This is the only real copy. When a video is re-exported, replace it here; the concept folder only links to it.
  - Old versions never go in the combined folder.
  - Keep the backup drive in step and compare them by checksum (MD5).

## Checks and feedback

The after-render checklist (frame count against the plan, black and flash frames, loudness, transcript against script, one voice per person, matching copies) and the review and learning loops live in “Checks and feedback loops”. Run them on every version before delivery, and fix the cause in the config or the skill, not only in the video.

## Public tools used here

- FFmpeg (`github.com/FFmpeg/FFmpeg`): cutting, captions, mixing, loudness, file checks.
- faster-whisper (`github.com/SYSTRAN/faster-whisper`): word times for captions.
- earshot (`github.com/Leonxlnx/earshot`): listening for Claude: choosing sounds and music, loudness, sync.
- Real SFX (`github.com/Clipwing/skills`): real recorded sound effects from the own library on the exact frame.
- Openverse (`github.com/WordPress/openverse`): openly licensed sound effects when the own library has none.
- Demucs (`github.com/facebookresearch/demucs`): splits voice from background to check a take for music.
- Resemblyzer (`github.com/resemble-ai/Resemblyzer`): voice prints, to check one voice per person.
