---
name: ugc-prompt-engineering
description: "Use for AI photos and videos that must look filmed on a phone: talking heads, podcast and skit clips, day-in-my-life footage, selfie and hidden camera videos, handheld recordings, before and after hooks. Prompt wording, light, framing, skin, voices and movement for Happy Wan, Gemini Omni Flash, GPT Image 2, SOUL 2, Nano Banana Pro and ElevenLabs. Trigger on \"UGC style\", \"unpolished\", \"selfie video\", \"handheld\", \"feels real\", \"talking head\", \"element frame\", or any request to avoid a polished, stock or studio look."
---

# UGC prompts

This page holds the learned principles for convincingly authentic UGC stills and videos, and which model does which job. The model picks below are the ones a full production batch shipped with in December 2026: SOUL 2, GPT Image 2, Nano Banana Pro and GPT Image 2.6 Sunburst for pictures; Happy Wan, Gemini Omni Flash 1.2 and Seedance 2.0 for clips; ElevenLabs v3 and the ElevenLabs voice changer for voices. Run them on any hub or API that has them (the keys below are for Lumen Brain); the same models on Higgsfield or a direct API take the same prompts.

---

## Core Philosophy

The goal is to make AI-generated content indistinguishable from real phone footage. Every prompt decision should serve this goal. The enemy is: studio lighting, perfect framing, stock photo aesthetics, and smooth camera movement.

---

## MODEL PICKS (December 2026)

| Job | Model | Key in Lumen Brain | Notes |
|---|---|---|---|
| Character sheet of a recurring person | SOUL 2 | `soul2` | 16:9, plain white background, about 1 credit. A reference only, never a starting frame. |
| UGC stills, element frames, location frames | GPT Image 2 | `gptImage2` | 9:16. Follow the STILL IMAGES rules below. |
| Edit a picture and keep the face | Nano Banana Pro | `pro` | One pass from the original, never output-of-output. |
| Stylised look (game, cartoon) frames and sheets | GPT Image 2.6 Sunburst | `sunburst` | Used for a video-game cutscene look. |
| One person talking straight to camera, close up (UGC talking head) | Gemini Omni Flash 1.2 or Happy Wan | `omni12` / `happyWan` | Both are good, so choose by the shot. Omni has slightly better lip sync up close. 3–15 s. The first reference picture is the first frame. |
| People talking in a scene: skit, podcast, walk-around, car | Happy Wan | `happyWan` | 9:16, 720p, 2–45 s, sound, up to 10 reference pictures. Keep speaking clips 5–10 s. |
| Nobody talks, one shot: reaction, action, b-roll | Happy Wan | `happyWan` | Mouth closed, said plainly (see Mouth Control). |
| Several shots in one clip, or a designed camera move | Happy Wan | `happyWan` | Labelled CUT blocks. |
| Narrator or product voice (never on camera) | ElevenLabs v3 | `elevenV3` | All of a character's lines for one video in ONE take, then cut. |
| One voice for an on-camera person | ElevenLabs voice changer | `change_video_voice` | Or keep the clip's own voice: one pipeline per person. |
| Music bed | ElevenLabs Music v2.5 (Higgsfield `elevenlabs_music_v2_5`) or a licensed track | | Instrumental, about 45 s, 2 takes. |

**Which video model:**
- One person talking straight to the lens, close up → **Omni Flash 1.2 or Happy Wan**. Both are good; Omni is a little better.
- People talking in a scene (skit, podcast, walk-around, in a car) → **Happy Wan**.
- Nobody talks: one silent shot → **Happy Wan**; several shots or a camera move → **Happy Wan** too, with labelled CUT blocks.

**Kling, Seedance and MiniMax are not recommended any more.** Some samples were made with them, but new videos go to Happy Wan. Silent single shots go to Happy Wan too. The Kling-era wording below (camera moves, mouth control, action timing) still works as general prompt language for any model.

**Newer models appear monthly.** The recommended one is written in [content/models.json](https://github.com/Radakunddev/Radakund-hitrate-Meta-Ads-Rules/blob/main/content/models.json). Before switching, run this test: the same frame and the same line, one take per model, checked for lip sync (p, b, m sounds), the same face across clips, physics (hands, sitting down, paper that appears from nowhere), length per generation, native 9:16, sound, cost × retakes, and content filters.

---

## RULES FOR EVERY GENERATION (all models)

1. **Always 9:16.** Pass `aspect: "9:16"` on every video and still call (some hubs default to 16:9). Open the prompt with "Vertical 9:16 video" or "Vertical 9:16 photo". Measure every clip with `ffprobe` (720x1280 at 720p) before using it, and regenerate one that isn't vertical; never crop a landscape clip. Character sheets are the only 16:9 pictures, and they are references.
2. **Character sheets are references, never the starting frame.** A single attached picture is often read as the first frame, and the clip opens on the white-background sheet for 0.2–1 s. Attach at least two pictures (the sheet plus a location frame or a second sheet), say in the prompt that the sheet is "never shown as a picture, and its white background never appears", and check each clip's first second before cutting.
3. **No golden hour, anywhere**: no sunset, dusk, low sun, orange or pink sky, warm evening glow. Use plain daylight, overcast daylight, fluorescent office light, or the raw mixed light below. Search every prompt for golden, sunset, dusk, low sun, orange sky, pink sky before queueing.
4. **No generated text.** Screens, papers, signs, mugs and dashboards stay blank ("the monitor screen and all notes are blank", "no readable text, no logos"). UI and captions go on in the edit. The one exception is writing on a prop in the scene (a page, a poster): it is generated with the scene from a reference picture of the finished sheet, never tracked on afterwards.
5. **Exactly N people.** Name the count ("Exactly one person in frame", "only 3 people"). Happy Wan added extra people to the back of an office until the count was written out.
6. **One take per still or clip** (`count: 1`); estimate credits before a batch; look before you queue more.
7. **Hands:** empty unless the prompt names the one prop, and "nothing else ever appears in her hands". Reviewer note: no "two hands up" gesture; one small, casual hand wave instead.

---

## STILL IMAGES

### Character Sheets (SOUL 2)

Every recurring person gets one SOUL 2 sheet before any clip. It holds identity for every frame and clip that follows. Template:
```
Character reference sheet, photographic, on a plain pure white seamless background.
Left part: four full-body views of the same person standing straight with arms relaxed
at the sides: front, front again, left side profile, back. Right part: one large
head-and-shoulders close-up of the same face looking into the camera. The same person,
outfit and hair in every view. Soft, even studio light, natural skin texture, real
proportions. No text, no labels, no logos, no props. The person: [age, ethnicity, job,
hair, face marks, outfit down to the shoes; logo-free clothing].
```
- `aspect: "16:9"`, `count: 2`, pick one. Paint out any logo on a local copy and upload that copy before it goes into a video.
- The studio light here is fine: the sheet is never on screen. The UGC look comes from the frame and clip prompts.
- Casting rules below (real faces, uneven teeth) apply to the sheet's description too.

### UGC Stills and Element Frames (GPT Image 2)

An **element frame** is the one 9:16 picture of a fixed setup (a talking head at her desk, each podcast speaker at a mic, a driver in a car). It is built in ONE pass from the SOUL 2 sheet as reference, with every UGC rule in this section, and is approved before any clip.
- **Fixed place → one element frame** (talking heads, podcasts, a car). Every clip of that setup starts from it.
- **Moving, multi-place scenes (walk-arounds, skits, day-in-my-life) → no element frame and no starting frame**. Only the sheets go in, and the video model builds the place from the prompt. Describe the place word for word the same in every prompt, so it reads as one office.
- **Podcast pairs:** one speaker per frame, no table between them. One looks toward the right edge of the frame and the other toward the left, as if talking to each other; nobody looks into the camera. The second frame must not look like a mirror of the first: put him in the other corner of the same studio with a different lamp and different things behind him. Check every pair side by side.
- **A variant of a frame** (the same desk at night) is one GPT Image 2 pass from the approved frame, describing only what changes.

### Phone Look by Default, Not a 50 mm Film Look

Every live-action picture and clip looks like a phone's **main camera** unless the brief asks for something else. "Handheld phone, slight natural movement, deep focus" is not enough: the video model still makes close, flattering portraits with a soft background.

- **Lens:** `a phone's main camera, about 24 mm wide: the room and the ceiling are in the picture, straight lines stay straight, no fisheye, near things look big, everything near and far is equally sharp. No portrait mode, no background blur, no telephoto close-up.`
- **No fisheye.** UGC is wide but straight: walls, door frames and ceiling lines stay straight, with no barrel bend, no round image and no dark lens corners. Default is the phone's main camera, about 24 mm (full-frame equivalent). A wider shot may go to 12 to 18 mm, the phone's 0.5x range, but only rectilinear and undistorted. Write "wide phone lens, straight lines stay straight, no fisheye, no dark corners". Fisheye only when the shot is meant to be a fleet or security camera.
- **Framing:** waist-up or wider, from two or three steps away. Off-centre, horizon tilted by a few degrees, something half in the way at the edge. For a tighter shot the person filming steps closer; the lens never gets longer.
- **The camera never moves when someone talks to it**. A person who teaches, explains or talks into the lens has put the phone down: the camera stands on something for the whole clip. Never ask for "slight handheld wobble" or "handheld" there. Write: `The camera is completely still for the whole clip, as if it stood on the desk by itself: no pan, no tilt, no zoom, no drift, no shake, no wobble. The wall, the monitor, the lamp and the desk stay on exactly the same pixels from the first frame to the last. Only [name] moves.`
- **Check it, and lock what drifts.** Look at one still thing in the background (the corner of a monitor or a door frame) in the first and the last frame of every take. A small sideways drift can be frozen in the edit: track that corner and shift each frame back, which costs a few percent of zoom. When the camera travels around the person, near and far things slide apart and no edit fixes it: generate the take again.
- **Movement, only in a scene that somebody else films** (a skit, a struggle, a walk-around): `the picture jolts and dips, drifts, briefly loses the person and corrects, takes a quick step closer`. No smooth pan, no slow motion.
- **Picture faults:** auto exposure pumping, slightly blown lights, motion blur on fast arms, video noise, heavy compression.
- **Light:** the place's own ugly light (ceiling tubes, flat overcast), from the front or side.
- **Physical conflict** (a tug of war, a chase, holding a door shut) always gets this look at full strength. The struggle is already going on in the first frame and goes on under the whole line. Whole bodies are in the picture, seen from the side, and `their eyes never go to the camera`; without that sentence one of them looks into the lens.
- **A start frame carries the look best.** For a short hook, make one phone-look still first and animate it. For dialogue scenes only the sheets go in, so the lens text above goes into every prompt.
- Don't write that somebody is filming on a phone, or a phone appears in the picture.

#### Lighting — The #1 UGC Signal

| Situation | Lighting Prompt Language |
|-----------|--------------------------|
| Office / daytime | `natural daylight from window, flat and raw` |
| Night / kitchen | `dim warm overhead light and cold laptop screen glow creating harsh unflattering mixed color shadows` |
| Ugly fluorescent | `harsh overhead fluorescent light, slightly overexposed in spots, flat and raw` |
| Outside / sidewalk | `bright natural daylight, slight glare` |
| Overcast morning (cars, yards) | `plain overcast morning daylight, flat and even, no golden hour, no sunrise glow, no backlight, no lens flare` |
| Deliberately bad | `harsh natural daylight from one side window only — strong contrast, one side of face brighter, other side darker, unflattering shadows` |
| **Raw mixed (default for home and office talking heads)** | `raw, unflattering real-room light: harsh cool daylight from a side window on one side of her face, the other side in shadow, a warm bare bulb / desk lamp / string lights adding an orange cast, the window clipping to white, uneven and slightly underexposed exposure on her face, visible phone sensor noise in the shadows. No soft fill, no beauty light, no glamour grading.` |

**Key rule:** Never use "balanced lighting", "soft lighting", "professional lighting", or "studio lighting" in UGC prompts. Always specify the source and make it imperfect.

**Learned:** `natural daylight from window, flat and raw` alone still renders soft, even and flattering in GPT Image 2. For people, name two clashing sources (cool window + warm practical), a clipped window, uneven exposure and sensor noise.

**Learned:** element frames prompted only as a "raw phone video still" came out clean and stock-like (even light, tidy office, model-pretty, one with the phone on its tripod). The v2 frames, made with every rule in this section, read as real phone footage.

---

#### Composition & Framing

##### Headroom (critical for text overlay ads)
Always specify where the subject sits in the frame:
```
Lower third framing — face and upper body occupy the BOTTOM 40% of the frame,
generous empty headroom at the top 55-60% for text overlay
```
Variants:
- **Lots of headroom:** `BOTTOM 25% of frame, 70%+ empty space above`
- **Standard headroom:** `BOTTOM 40-50%, 50-60% headroom above`
- **No headroom needed:** standard framing, no specification needed
- **Talking head with a lower-third UI panel and captions:** `generous headroom: the top of her head at about 30% from the top edge of the frame, her eyes at about 36–38% from the top; the upper part of the frame is plain wall with room for on-screen text. Waist-up, [props] in the lower part.` Percentages work better than "lots of headroom", which GPT Image 2 mostly ignores.

##### Camera Position Cues
These simulate the physical phone placement:
- **Propped talking head (default for people talking to camera):** `The picture is taken by her own phone, propped on the [desk / counter / coffee table] in front of her: the phone is the camera and is NOT in the picture. NO phone, NO phone stand, NO tripod, NO outstretched arm, NOT a selfie. Camera at [surface] height, slightly below her eye line, facing her.` Spell out the NO list: "propped phone" on its own makes GPT Image 2 draw a phone on a stand in the foreground, as if a second camera were filming.
- **Desk prop:** `phone propped sideways on desk, slightly low angle`
- **Upward angle:** `phone placed flat on counter pointing upward at an angle — low angle shooting up`
- **Selfie mode (only when explicitly asked):** `phone held in hand at arm's length, self-recording mode, slight camera tilt like a real selfie`. The outstretched arm toward the lens reads as AI-made to clients and viewers ; default to the propped talking head.
- **Hidden camera:** `phone secretly propped in a corner or doorway, slightly obscured angle`
- **Far / secretly recorded:** `wide shot from across the room, phone secretly propped, full body visible`
- **Outside / street:** `phone held on the street, slightly looking up at the building`
- **Dash camera in a vehicle:** `the vehicle's always-on, driver-facing dash camera: fisheye, mounted high on the windshield`. Reads as evidence footage, not staged; any DRIVER CAM / clock / REC overlay goes on in the edit.

##### Split Screen
Split screens are 9:16 too: one vertical frame (or one vertical clip) with both halves described in the same prompt:
```
Vertical 9:16, split exactly in half by a thin straight horizontal line across the middle.
TOP HALF: [scene A]. BOTTOM HALF: exact same [character], same [setting], now [scene B].
```
For a left/right split, say LEFT HALF / RIGHT HALF. Never two landscape pictures stacked. When two halves are joined in the edit instead, the drawn divider must sit exactly on the seam.

---

#### Photo Quality Descriptors

Always include at least 2-3 of these:
- `NOT stock photo`
- `NOT polished`
- `NOT studio lighting`
- `Raw authentic UGC phone feel`
- `Grainy, underexposed, ugly real phone photo quality`
- `Hidden camera candid feel`
- `Candid, caught-in-the-moment energy`
- `Feels like a sneaky candid phone recording`
- `Authentic, raw, hidden-camera feel. Shot looks like it was accidentally recorded.`
- `Photorealistic, natural skin, deep focus, uncinematic.`

---

#### Character Consistency

The SOUL 2 sheet is the identity anchor. To keep the same person across stills, pass the sheet (or the approved element frame) as the reference:
```
reference_generation_ids: ["<sheet or approved frame id>"]
```
In the prompt: `Same [gender] as reference image — same face, same hair, same [attire], same office, same natural window light.`

**Important:** Always describe what is DIFFERENT in the new image explicitly, while anchoring everything else to the reference ("What is different: it is 7 pm in winter and dark...").

**Never chain references.** Each image-to-image pass warps the face, hands and room a little more; after three or four passes (selfie → desk → mic → headroom) the result was visibly warped and we had to start over. Every new picture is ONE pass from the sheet or from the approved element frame, never output-of-output. Keep the written description of every recurring person (age, hair, face marks, outfit, room, props, framing, light) next to the sheet and repeat it in each prompt.

---

#### Casting Realism (people)

- **Teeth:** `natural, slightly uneven teeth that aren't perfectly white`. Perfect teeth are the first AI tell clients point out.
- **Faces:** real and characterful, never model-pretty: `real skin texture with pores, a little under-eye shadow, frizzy flyaways, no makeup glam, a slightly asymmetric smile`. If a result still looks "too pretty", say so in the next prompt in those words.
- **Age fits the role:** the reviewer sent back a podcast host who looked too young for an industry veteran and a "polished owner" who looked like a field worker. Cast the age and the clothes of the real job (an owner in an oxford shirt, a late-40s industry veteran).
- **Styling:** indie, casual, real: highlights, short hair, artsy layers, big cardigans, a few piercings or tattoos (not excessive). Not the glammed-up influencer look.
- **Props that read as current:** a small plain unbranded wireless clip mic held up near the mouth is a talking-head trend that sells "real creator". A creator shown with the finished result (dishes on the counter, a canvas on the desk) often reads better than a creator mid-task.
- **Looking at the lens:** for talking-head stills, write `talks straight into the camera`; otherwise GPT Image 2 often looks just past it at a phone screen. Podcast and scene characters do the opposite: they never look at the lens.
- **Office equipment is from this year, said in words.** Write "thin flat black monitors, slim laptops, smartphones, all from the 2020s; no old bulky monitors". Why: an office scene whose prompt did not say so came back with bulky monitors about 25 years old.
- **No loose or flying paper in the action.** Sheets that pour out of a printer, fly out of a truck or get thrown around melt, multiply and change shape in video models. Give the person one sheet and one plain move that everyone knows: taping it to a window, stapling it to a pole, holding it up.
- **Lived-in places:** a real, used office with stacks of folders and cables, not an empty stock interior, and never sticky notes (write "no sticky notes anywhere" into office prompts); things face their owner (the family photo on a desk faces the person, not the camera). Say the size: "a SMALL office, two desks".

### Editing and Stylised Pictures

- **Nano Banana Pro (`pro`):** change one thing in an existing picture (remove a logo, swap a prop, change the time of day) while the face stays. One pass from the original.
- **GPT Image 2.6 Sunburst (`sunburst`):** stylised looks: a game cutscene, a cartoon. One concept built its style frame and both character sheets in a game look with it. Name the look without naming the game, and still: no golden hour, no text, no HUD in the picture.

### Generation Hygiene

- One take per still or clip (count = 1); estimate credits before a batch.
- If a queue call times out, check the job list (pending + recent) before retrying: timed-out calls are sometimes queued and sometimes not, and a blind retry pays twice.
- File outputs into a project folder as they are made (Lumen: `brain_folder`, e.g. `/[Project]/[Week]/[Concept] production/clips`), and keep job ids next to the clip names.

---

## VIDEO — Gemini Omni Flash 1.2 (UGC talking head)

Use for one person talking straight to the lens, close up: the testimonial, the creator video, the explainer talking head. Its lip sync up close is the best we have. It carried a full talking-head ad in December 2026 (one woman at an office desk, 14 takes).

**Call:** `kind: "video"`, `model: "omni12"`, `aspect: "9:16"`, `resolution: "720p"`, `duration` 5–6 s for one line (3–15 s allowed), `reference_generation_ids: [<approved element frame>]`. The first reference picture is the first frame, so it must be the approved GPT Image 2 element frame made with this page (propped phone not in the picture, raw mixed light, headroom by percentages, real face). Two end-card takes at 720p cost 48 Lumen credits.

**One line per clip.** Each spoken line is its own 5–6 s take from the same frame; the edit strings them. Extra beats in the same place (rubbing her eyes, a coffee sip, the same desk at night) are Happy Wan clips from the same frame or from a one-pass variant of it.

**Prompt skeleton** (from a shipped talking-head ad, with the room-sound rule below applied):
```
Vertical 9:16 raw UGC talking-head phone video, one continuous take, no cuts. The first
frame is the reference picture: [name] at her desk in [place], filmed by her own phone
propped on the desk in front of her (the phone is the camera and never appears). Keep her
face, [hair], [clothes], the office and [the window view] exactly as in the picture.
[0-2s] [a small physical action: elbows on the desk, head in both hands, eyes shut, worn out].
[2-3s] She drops her hands to the desk and looks straight into the lens.
[3-5.5s] She says, dry and a little self-mocking, word for word, once: "[the line]"
[5.5-6s] [a tiny reaction: a tired half-smile].
Voice: an American woman in her early 30s, casual UGC delivery, warm and conversational,
like talking to a friend, not an ad read; uneven natural emphasis, trailing off slightly
at the end. Nothing added to the line. Natural, slightly uneven teeth.
Her gaze drifts to the side in the middle of the line and comes back to the lens on the
last words. Body language natural and alive: a small shoulder drop, eyebrows moving with
her words; after the line her hands rest on the desk, empty.
The camera is completely still for the whole clip, as if it stood on the desk by itself: no pan, no tilt, no zoom, no drift, no shake, no wobble.
The wall, the monitor, the lamp and the desk stay on exactly the same pixels from the first frame to the last. Only [name] moves.
Raw mixed light as in the picture:
cool window daylight on one side, warm desk lamp on the other, a little underexposed,
phone sensor noise; no golden hour.
Audio: [the room-sound paragraph for this room]. Absolutely no music.
Raw unpolished UGC phone video. NO text, NO logos, NO captions. NO camera, NO tripod,
NO phone, NO microphone anywhere in the frame.
```
- "word for word, once" plus "Nothing added to the line" kept the lines on script. Still transcribe every take: one came back with "matched" for "match".
- A prop she holds up is named once and plainly ("a crumpled paper receipt, plain, no readable text") with "Only the paper is ever in her hand; nothing else appears."
- If she also speaks a line over other footage (a hook voice-over, the end card), generate that line as an Omni take of her too and use its sound: a TTS line in the same preset voice sounds like another person. See VOICE.

---

## VIDEO — Happy Wan (scenes, skits, podcasts, silent shots)

Use for people talking inside a scene (skit, podcast, walk-around, a driver in a car), for every silent single shot (reactions, actions, b-roll), and for multi-shot clips too (several cuts in one generation, written as labelled CUT blocks as in the Seedance section). It carried most clips of a December 2026 batch, and we pick it over Kling and Seedance for these jobs.

**Call:** `kind: "video"`, `model: "happyWan"`, `aspect: "9:16"`, `resolution: "720p"`, `duration` in seconds, two or more `reference_generation_ids` (element frame + sheet, or two sheets). It reads the pictures in the order the prompt describes them ("The first reference picture is ... The second reference picture is ..."), with no @ tags. It makes its own sound: ask for exactly the sound you want.

**What Happy Wan taught us:**
- **Keep speaking clips short, about 5–10 s.** In a 30 s take, music crept in under everything from 12.6 s and the last line came with his mouth closed; every 5–7 s clip came back clean.
- **It doesn't keep the timestamps:** it says the lines earlier and leaves longer gaps at the end. Plan listening shots as their own short clips, or take them from the quiet stretches.
- **Long takes trip the content filter** where the same words pass in short clips (a 23 s podcast body). When a family member is talked about, say plainly that they are an adult.
- **Fix a bad line with a short clip of just that beat,** not a new long take.
- **Ask for the person's own voice in every line.** A forced voice ("reads in a flat, bored voice") changed the person: the speaker turned into someone else in one hook.
- **Say the size and the head count:** "a SMALL office, two desks, only 3 people", "Exactly one person in frame". The first walk-around test built a big open floor full of people with music under it.
- **One speaker per clip in dialogues.** In a podcast each speaker has his own fixed camera and his own clips; "Only [name]'s voice is heard; the host's voice is not in the clip."
- **Listening beats are written out:** "[9.5-11s] [Name] listens, mouth closed, eyebrows up a little as if hearing a question."
- **Small, natural laughs only:** "a small, quiet chuckle, mouth mostly closed, no big laugh" (no exaggerated podcast laughter).

**Prompt skeleton: a fixed setup with an element frame (podcast, car, desk):**
```
Vertical 9:16 video. One continuous take, no cuts, [N] seconds. Realistic two-person video
podcast; this is the fixed single camera on [name]. The first reference picture is the shot:
[name] seated at his microphone in the small podcast studio, framed exactly like that; keep
the framing, the room, the light and the microphone. The second reference picture is
[name]'s character sheet: keep his face, [beard, glasses, shirt] exactly the same.
[Room in a few nouns.] Plain soft daylight, no golden hour, no sunset glow. Exactly one
person in frame. The camera never moves. [Name] never looks at the camera: the whole time
he looks off to the right of the frame, at the host sitting off camera.
[Name]'s voice: [age, timbre, pace], natural conversational pace. Only [name]'s voice is
heard; the host's voice is not in the clip. No music. No text, no captions, no logos.
[0-0.8s] [Name] settles and looks at the host.
[0.8-5s] [Name]: "[line]"
[5-6.5s] [Name] listens, mouth closed, a small nod.
```

**Prompt skeleton: a moving scene with sheets only (walk-around, day-in-my-life):**
```
Vertical 9:16 video. One continuous take, no cuts, [N] seconds. A realistic day-in-my-life
vlog shot: handheld phone camera with slight natural movement, like a real phone video.
The scene starts directly in the place below; the reference pictures are only character
sheets of [name] and are never shown as a picture, and their white background never appears.
Place: [the same place description, word for word, in every clip of the concept; plain
daylight or fluorescent light; no golden hour, no sunset, no warm glow].
[Name] is the woman from the reference pictures: the same face, [age, hair, glasses,
clothes down to the shoes].
[The action, physical and specific.]
She does not speak; her mouth stays closed. She never looks at the camera. [Screens and
notes are blank.] Sound: [door bell, footsteps,] quiet office room tone; absolutely no
music, no voices. No readable text, no logos.
```
For a spoken line in a moving scene, replace the silent line with the voice description and the timed line, as in the podcast skeleton.

---

## VOICE — One Pipeline per Person

- **Everyone who appears speaking says every one of their lines as video,** voice-overs included.
- **One voice path per person:** either all of a person's clips keep the video model's own voice, or all are re-voiced with `change_video_voice` to one preset. Never mix in a TTS line.
- **Try the clips' own voices first.** Compare them across a person's clips (pitch, timbre, every word transcribed). Native Happy Wan voices have been preferred over re-voiced ones. Re-voice when the native voice drifts between clips (then every clip of that person goes to the same preset voice).
- **TTS only for people never on camera** (a narrator, the product speaking). Default ElevenLabs v3 (`elevenV3`). Read all of a character's lines for one video in ONE take, separated by [long pause] and ending on a throwaway word, then cut at the silences: separate v3 generations with the same settings still sound like different reads. Check every TTS file's last 20 ms: a file that ends loud was cut off mid-word. The narrator never whispers.
- **After a voice change:**
  - Transcribe again with Whisper large-v3 and compare word for word with the original: the changer once turned a short one-syllable product name into a rude word, and said ChatGPT as "Chachi-PT". Listen to every brand word.
  - When there is music under the voice (AudioSet Music about 0.4 or more), run the change with `keep_background: false` and lay one room tone under the scene in the edit.
  - Voice-changed audio is about 20 ms shorter than its picture. Pad each piece's sound to its picture length and join everything in one concat filter, or the timeline drifts.
- **Compare a person's lines by pitch (F0) and timbre,** and send outliers to the person in charge to hear. A speaker-ID model (resemblyzer) scored a rejected take as the same person, so it is not enough on its own.

---

## DIRECTING PEOPLE (all video models)

### When the Character DOES Talk

Close-up to the lens → Omni Flash 1.2 or Happy Wan. Talking inside a scene → Happy Wan. Seedance (and the retired Kling) lip sync is unreliable and often uncanny: keep their characters silent and put the voice-over or captions on in post.

#### Female Voice Delivery — UGC Speech Style

When the speaking character is a woman, always direct the voice performance explicitly — do not let it default to a flat, ad-read cadence. Include ALL of the following in the prompt:

- **Feminine UGC tone**: warm, conversational, slightly breathy or unpolished — like talking to a friend, not reading copy.
- **Specific emotion per line**: name the actual emotion at each beat (e.g. "worried," "relieved," "reflective," "warm," "quietly proud") rather than leaving delivery unspecified. Emotion should shift/build across the line, not stay flat.
- **Tiny filler words / natural speech texture**: sprinkle in small verbal fillers or hesitations where natural — "like," "honestly," "I mean," "you know," a short pause, a small self-correcting restart. Use sparingly (1-2 per clip) so it reads as authentic, not scripted-sounding-unscripted. Skip them when the line is fixed copy ("word for word, once").
- **UGC intonation**: uneven natural emphasis, not sing-songy or presenter-like; trailing off slightly at line ends rather than a hard "sales" stop; occasional quick/offhand pacing like she's remembering something rather than performing it.

Example phrasing to embed in the prompt:
```
She speaks immediately, casual UGC delivery — warm, conversational, slightly
breathy, like talking to a friend, not a scripted ad read. Emotion: worried,
building to visible relief by the end of the line. Small natural filler
("I mean...") and uneven emphasis, trailing off slightly rather than a hard stop.
```

Do not use this heightened filler/emotion direction for male voice delivery — male UGC hooks in this pipeline (e.g. "Okay, I'll admit it...") stay more matter-of-fact and clipped by default unless the brief says otherwise. Describe a man's voice by age, timbre and pace ("a deep, warm, slightly gravelly American man in his late 50s, relaxed and dry").

**Animated creator delivery (when the brief asks for it): the brief says otherwise, in every line, not only the hook.** "He should get much, much more into it while talking: a livelier delivery and lots of body language." Direct the creator as lively, animated and excited, like telling a friend something he can't believe works, with an expressive face. Enthusiasm in the voice, never shouting.

#### Eye Contact — Never Constant (Gender-Independent)

Regardless of gender, a speaking character should NOT hold unbroken eye contact with the camera for the entire line. Constant direct eye contact while talking reads as uncanny/AI-generated. Always direct natural gaze breaks:

- The character glances away briefly while speaking — eyes drift down, sideways, or unfocus slightly, as if thinking through what to say while forming the words.
- This is NOT about making the speech itself more halting or stumbling — the delivery stays fluent (per the emotion/filler direction above for women, matter-of-fact for men). Only the eyes/gaze break naturally, not the cadence.
- Reserve full direct-to-camera eye contact for emphasis moments — typically the final beat/close line (e.g. "Thanks to [Brand]") — not sustained through the whole clip.
- Podcast guests, skit characters and drivers never look into the lens at all: they look at the person they talk to, or at the road.

Example phrasing to embed in the prompt:
```
She speaks, gaze drifting slightly to the side as she forms the words, like
she's thinking it through rather than reciting — not stumbling, just natural
eye movement. On the last line she looks directly into camera for the first time.
```

Apply this in every talking-head prompt going forward, male or female.

#### Body Language — Alive, Never Frozen (Gender-Independent)

A talking head that only moves its mouth reads as an AI avatar. Real people talk with their whole upper body, and that movement sells the realism. Every talking-head prompt gets a short body-language line that fits the emotion of the line:

- Small weight shifts, relaxed or dropping shoulders, a head tilt or a slow head shake, eyebrows that move with the words.
- One or two loose, open-hand gestures at chest height that match what is said (an open-palm shrug, a hand on the chest, an "explaining" open hand). Between gestures the hands rest somewhere natural, such as on the counter edge, on the lap or loosely at the sides. One hand at a time; never both hands up.
- A quick glance at something in the scene (the food, the work on the desk) and back to the lens.
- Time the gestures by sentence position ("in the middle of the sentence", "at the end of the last sentence"), never by quoting words. Quoted fragments get burned in as subtitles.
- Keep the hands empty and never mime holding anything: add "her hands stay empty; nothing ever appears in her hands". Mimed objects get conjured mid-shot. If food or props sit in front of them, add "never touches the food".
- Keep it natural, not theatrical: one clear gesture per sentence is enough, and no big arm waves. For an animated creator delivery (when the brief asks for it), go further: he leans toward the lens, his head and shoulders keep moving, and both hands gesture openly at chest height through every phrase.

Example phrasing to embed in the prompt:
```
Body language (natural, alive, never posed): small weight shifts, relaxed
shoulders, eyebrows that move with her words, a loose open-hand gesture at
chest height in the middle of the sentence, then her hands rest on the counter
edge again. Her hands stay empty and never touch the food; nothing ever appears
in her hands.
```

#### Room Sound and Casual Delivery — Every Flow / Gemini Talking Take

This applies to every talking video or voice take made with Google Flow or Gemini (Omni Flash 1.2, Omni, Veo), for every brand, on camera or voice only. A clean, dry voice with ad-read pacing is the studio sound clients reject. A real creator is recorded by a phone standing in the room. Use the same room description for Happy Wan talking clips that should sound like phone footage.

**Delivery in the prompt:**
- Never write "in ONE fluent breath". It produces an announcer read.
- She talks to her propped phone like a real creator filming a casual video at home, not like an actor or a voice-over artist. Ask for relaxed, conversational speech, the emotion of the line, uneven natural emphasis, a small pause where she would really breathe, slightly offhand pacing, and sentence ends that trail off a little instead of a clean announcer finish.
- When the script is fixed (captions, approved copy), add "exactly once, without restarting, never repeating any word or phrase and never adding any word". Then the filler-word advice above does not apply.
- A word that opens the line with a colon ("Upcycled: this top...") gets read like a title. Ask for it casually and quickly, running straight into the rest of the sentence.

**Room sound in the prompt:** describe exactly what a phone in that room hears, naming the room's surfaces and one faint everyday sound:
```
Audio: natural room sound, exactly as a phone propped on the counter records
someone standing in a small tiled kitchen: her voice carries the short bright
echo of the tiles and the hard counter, a little distant and roomy, never
close-miked, never a studio voice-over, never a clean dubbed voice; quiet
kitchen room tone with a faint fridge hum under the whole clip. Absolutely no music.
```
- Swap in the real room: "a small bedroom with bare walls and a wooden floor: the soft echo of the room ... faint street sound through the window", "a big living room with glass walls and wood panelling: soft reflections off the glass, a little distant and airy", or "a small office with a drop ceiling and hard desks: the short echo of the room, the faint hum of the fluorescent lights and a car passing outside".
- Put the phone a little further away when a take still sounds dry, for example "on a shelf across the room, about two and a half metres away", and say the voice "clearly carries the room".
- When the picture is used, don't mention the camera's microphone: Omni then draws a camera on a tripod. Add "NO camera, NO tripod, NO phone, NO microphone anywhere in the frame". Don't quote words in the visual directions, because quoted fragments get burned in as subtitles.

**In post, never strip the room:**
- Use the take's own audio: a 70 Hz high-pass for rumble and one gain per take. No Demucs vocal stem, denoiser or de-reverb on the voice: that is exactly what made an earlier batch of voices sound like a studio.
- Keep the echo tail after each line (about 0.35 s).
- Fill the pauses and cut gaps with the take's own room tone (its silent tail). Run a continuous room-tone loop about 3 dB down under the whole edit, so tight speech cuts and holds never gate the room.
- Demucs is only a check: the non-vocal part of the take should sit 25 to 40 dB under the voice (room tone). If a take came back with music, regenerate it rather than strip it.
- Script this step once (alignment, cuts, room-tone fill and loop) and generate the room-sound prompt batches from a script too, so every batch gets the same treatment.
- Compare a take's room tone with its siblings: the driest take of a batch (in one batch, room tone at −58 dB against −44 to −53 for the others) is the one the person in charge still hears as studio.

---

### Mouth / Speech Control

**This is the most common failure mode.** Always include explicit mouth closure in silent shots.

For silent Happy Wan shots, this plain wording worked in every b-roll clip of a December 2026 batch:
```
She does not speak; her mouth stays closed. She never looks at the camera.
Sound: quiet office room tone only; absolutely no music, no voices.
```
For a listening beat inside a talking clip: `He listens with his mouth closed, eyes on the road, gives a small nod.` For an object in the mouth, say it: `her mouth stays closed around the keys`.

When a character is expressive (gesturing, grimacing, hands near the face), go stronger and repeat it 3+ times in different phrasings (Kling defaulted to lip movement when hands were near the face; other models can too):
```
MOUTH COMPLETELY CLOSED THE ENTIRE CLIP. NO talking. NO lip movement. JAW DOES NOT MOVE.
```

For smiling:
```
MOUTH CLOSED EXCEPT FOR THE NATURAL SMILE. NO talking. NO lip movement.
```

---

## MOTION WORDING (general; first written for Kling 3.0)

Kling 3.0 is retired (see MODEL PICKS); this wording works in Happy Wan and Seedance prompts too.

### Camera Movement Language

| Movement Type | Prompt Language |
|---------------|-----------------|
| Talking to camera, teaching (always) | `The camera is completely still, as if it stood on the desk by itself: no pan, no zoom, no drift, no shake, no wobble.` |
| Phone vlog | `handheld phone camera with slight natural movement, like a real phone video` |
| Fixed camera | `The camera never moves.` |
| Shaky selfie | `very shaky and unstable — real handheld selfie energy. Camera moves a lot — dips, tilts, sways side to side` |
| iPhone zoom in | `slow deliberate iPhone digital zoom in, getting closer and closer` |
| Sneaky zoom | `very slight natural hand tremble on the zoom, like someone trying to be sneaky and quiet` |
| Fast approach | `fast walk, camera bouncing and shaking a lot, unsteady and raw` |
| Controlled selfie | `slightly shaky but controlled — like a woman who knows how to film herself` |

#### Higgsfield Presets (only when running Kling or Seedance on Higgsfield)
Zoom prompts can trigger Higgsfield presets. Pre-decline them with `declined_preset_id`:
- `f7561a2d` — "Earth zoom in" preset
- `24bae836` — "IN THE DARK" preset
- `f1821f84` / `37ff659c` — Other Earth zoom variants

---

### Action Sequencing

Structure every video prompt with timed beats:
```
[0-2s]: [starting state / setup]
[2-4s]: [transition / trigger action]
[4-6s+]: [sustained result / hold pose]
```
Happy Wan runs the spoken lines a little earlier than the timestamps (see its section).

**Key learned behaviors:**
- "Sprinkler" dance = literal water. Use: `shopping cart`, `lawnmower`, `jazz hands`, `running man` instead
- Domain words can be mispronounced: Seedance once read a profession name as a different, unrelated word. Rewrite such words, or test them in one short take before a batch
- For head-drop scenes: use `heavy and weighted, not dramatic` to avoid melodrama
- For startle reactions: `his whole body jolts backward in his chair, shoulders shoot up, head snaps back — a real scare. Full body jump, not just a glance up`
- **Calm and rage are two different clips.** A small movement (a phone buzzing on a desk) and an outburst (sweeping it off) come out better as two short clips from the same start frame, joined at a frame where nothing moves. Write how small the small one is. Never shake the whole picture in the edit to show a buzz: it reads as a hard rattle.
- Things appearing from nowhere: name the objects that are already in the shot at the start ("a stack of folders already lies on her desk"), and still check: in one clip loose papers faded in on a desk at about 9 s, and the cut had to start after them.

---

### POV / Hidden Camera Videos

For first-person recorded content:
```
First-person POV handheld phone camera — we never see the person holding the phone.
We ARE the phone. Everything is shot as if secretly recorded on an iPhone.
```

For selfie mode:
```
Selfie mode phone held in ONE hand. The other hand is holding the phone (not visible).
```

---

### Awkward / Authentic Framing Cues
To make selfies feel real:
```
Camera moves a lot — dips, tilts, sways side to side, occasionally the frame cuts off
half her face awkwardly or her forehead goes out of frame. Phone arm gets tired,
camera drops slightly then corrects. Very imperfect framing throughout.
```

---

## VIDEO — Seedance 2.0

Not our recommended model any more: new videos go to Happy Wan, which does multi-shot and keeps the sheet faces. This section stays because its CUT-block structure works there too, for:
- Multi-shot / multi-location scenes are needed in one clip
- The scene cuts between different rooms
- A moving POV goes through a space (hallway → offices), or the shot needs a designed camera move
- Complex action where character continuity matters less than scene authenticity

Not for close-up talking (lip sync unreliable): talking heads go to Omni Flash 1.2 or Happy Wan, talking scenes to Happy Wan. The CUT-block structure below works for Happy Wan multi-shot clips as well.

### Seedance Prompt Structure

Always use labeled shot blocks:
```
CUT 1 (0-4s): [scene description]
CUT 2 (4-8s): [scene description]
CUT 3 (8-11s): [scene description]
CUT 4 (11-15s): [scene description]
```

Include ambient sound direction at the end:
```
Ambient sounds: keyboard typing, papers shuffling, quiet office hum, distant AC.
No music. Authentic UGC handheld phone feel.
```

Seedance takes up to 9 reference pictures, named in the prompt as @Image1, @Image2 ... (the character, a second character, the place).

---

## SCENE ARCHETYPES

### UGC Talking Head at Her Desk (Omni Flash 1.2)
One GPT Image 2 element frame (propped phone not in the picture, raw mixed light, headroom by percentages, a real face, a messy real workplace), then one 5–6 s Omni take per line from it. See the Omni section.

### Two-Person Podcast (Happy Wan)
Always in a small studio, never a café or office. One element frame per speaker (facing each other, not mirrored), one fixed camera each, one speaker per clip, nobody ever looks into the lens, small laughs only. B-roll is UI inserts added in the edit, never generated.

### Driver in the Car (Happy Wan)
The vehicle's always-on, driver-facing dash camera, plain overcast morning daylight, the dashboard screen blank, "He looks forward at the road and never looks into the camera." Describe the seat too, or the model sits him sideways or on the passenger side: upright in the driver's seat, back against the seat, belt across the chest, the wheel right in front of him with a hand on it. Short clips per line; listening beats with the mouth closed.

### Day in My Life / Walk-Around (Happy Wan, sheets only)
Handheld phone vlog movement, no element frame, the same place description in every clip, the character's full outfit repeated each time. Silent shots say the mouth stays closed; a narrator or the person's own spoken takes carry the words.

### Talking at a Party (Happy Wan)
The speaker leans in close to the lens to be heard over the room, the way people do when they film at a party, then leans back. Behind them people chat, laugh and sip in small groups; they don't jump or dance in step, which reads as fake. The ceiling light is off: string lights, lamps and a coloured light do the work. Write the lean, the room and the light separately, or the model turns it into a crowd scene.

### Hidden Camera / Secretly Recorded
```
Phone secretly propped in a corner or doorway — full body visible, slightly obscured angle,
like someone is recording without being seen. [Subject] is completely unaware of the camera.
Hidden camera feel, recorded from far away.
```

### Selfie Venting (TikTok UGC) — only when a selfie is explicitly asked for
```
Selfie mode phone held in one hand, slightly shaky but controlled — like a woman who knows
how to film herself. Face in bottom 40% of frame with headroom above. She makes [expressions]
in a feminine self-aware way — like a lifestyle creator venting. Between expressions she
briefly composes herself.
```

### iPhone Zoom (Street / Outside)
```
Handheld phone held on the street, slightly unsteady, plain daylight or night street light,
no golden hour. [Wide establishing shot]. Camera holds still for 1 second. Then begins a
slow deliberate iPhone digital zoom in toward [subject]. Very slight natural hand tremble throughout.
```

### First-Person Walk-Through
```
First-person POV handheld phone camera, shaky and unsteady, raw UGC quality.
We never see the person holding the phone — we ARE the phone.
[Action] as if secretly recorded on an iPhone.
```

### Split Screen (Before/After)
Build it as one 9:16 frame or one 9:16 Happy Wan clip with both halves in the prompt (see Split Screen above). Character consistency is better when both sides are in one generation. For two separate clips, make each one 9:16 and place them in the edit with the divider on the seam.

### Plain Work Timelapse (text-wall background)
About 10 s of ugly-ad UGC phone footage with something moving (vehicles coming and going, people at desks, customers at a counter), plain daylight, no golden hour, one clip per trade or audience. Text goes on in the edit.

---

## CHECK EVERY CLIP BEFORE IT GOES ON

- `ffprobe`: vertical, 720x1280 at 720p.
- The first second: no white character sheet, no fade-in from it. Start the cut after the last such frame.
- A transcript of every spoken word (faster-whisper; large-v3 for anything re-voiced), compared with the script. Whisper invents sentences on road noise and silence ("Thanks for watching", "See you next time"): confirm speech with voice-activity detection and the mouth before believing it.
- Music: the earshot skill's `describe` (AudioSet Music) on every clip; regenerate a talking clip that came back with music rather than strip it.
- Lip sync: a strip of mouth crops on each line (watch p, b and m).
- The people count, the gaze direction (nobody in a podcast or skit looks into the lens), the hands (nothing conjured), and every object that appears mid-shot.
- A frame strip at every cut point after the edit.

---

## ASPECT RATIOS

Always use `9:16` for all UGC content: stills, videos, split screens, selfies, everything. The only exception is the SOUL 2 character sheet (16:9), which is never on screen.

---

## QUICK REFERENCE — UGC Boilerplate Endings

Always end still prompts with:
```
Vertical 9:16 framing. NOT stock photo. NOT polished. NOT studio lighting.
No golden hour. Raw authentic UGC feel. NO text, NO logos.
```

Always end video prompts with:
```
[Camera: completely still, no drift, no wobble (always when someone talks to the camera) /
handheld phone with slight natural movement (only when somebody else films the scene)]. [Lighting condition], no golden hour.
Exactly [N] people. Sound: [only what the phone would hear]; absolutely no music.
Raw unpolished UGC phone video. NO text, NO logos, NO captions.
```

For talking takes in Omni Flash 1.2 (and any Flow / Gemini take), the sound line is the room-sound paragraph from "Room Sound and Casual Delivery" above, never "only her voice and quiet room tone".
