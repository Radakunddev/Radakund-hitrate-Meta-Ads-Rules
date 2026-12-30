---
name: ai-video-production
description: "Use when an approved script is about to become AI pictures, clips and voices for a video ad: character sheets, element frames, choosing the video model for each shot, podcast, skit, walk-around and talking-head setups, voices, 2D cartoon ads, cost estimates and the checks every clip passes before the edit. Also when a clip opens on a white sheet, comes back landscape, has music in it, shows golden-hour light or sounds like a different person. Pair with ugc-prompt-engineering for the wording and video-edit-and-sound for the cut."
---

# AI video production

The production step between an approved script and the edit. It covers the pictures (character sheets, element frames), the clips (which model for which shot), the voices, the credits, and the checks a clip passes before anyone cuts it.

Companion pages:
- “Ad concepts and hooks”: the script and hooks this step starts from.
- “UGC prompts”: the exact prompt wording for sheets, frames and clips. This page says what to make and why; that one says how to word it.
- “Edit and sound”: the cut, captions, music, mastering and delivery checks.
- “Checks and feedback loops”: turning review notes into rules.
- “3D reels in Blender”: another format that reuses parts of this pipeline.

What matters is the model, not where it runs. Use any hub or API that has it. The keys in the tables are for Lumen Brain, for those who use it.

## Where this step sits

- **Concept phase:** the script, the concept doc, and only the pictures someone asks for (character sheets, a style frame, the hook starting frames of an animated concept). No clips, no music.
- **Production phase:** everything that spends credits in volume. If music or clips come up during concept work, write them into the production doc with the model and a ready prompt, and generate them later. Why: credits are planned in one production pass; starting music during concept work breaks that plan.
- **Order of work:** sheets → element frames (only where the shot needs one) → approve the pictures → one test clip → the rest of the clips → voices → checks → hand-over to the edit.
- **Ask before you spend:** give a credit estimate for every batch and wait for a yes.

## Rules for every generation

1. **Every image and clip is 9:16.** Character sheets are the only 16:9 pictures, and they are never on screen. Pass `aspect: "9:16"` on every video call (some hubs fall back to 16:9 when it is left out) and open the prompt with "Vertical 9:16 video". Why: a landscape clip is wasted credits and cannot be used in a 9:16 ad.
2. **ffprobe every clip** before it is used (720×1280 at 720p). Regenerate one that isn't vertical; never crop a landscape clip.
3. **Never generate landscape,** not even as raw material for a crop or a split screen. If a format seems to need another aspect, ask first and give the credit figure. A split screen is one vertical clip with both halves in the prompt ("a thin straight horizontal line exactly across the middle … TOP HALF … BOTTOM HALF"): the line held still, the halves never mixed, and the character stayed more consistent than in two separate clips. If two halves are joined in the edit instead, each is 9:16 and the drawn divider sits exactly on the seam.
4. **Sheets are references, never the first frame** (see Character sheets).
5. **No golden hour, no backlight** (see Light and camera).
6. **One take per still or clip** (`count: 1`). Look at it before you queue more.
7. **No generated text:** all text, UI and captions go on in the edit.
8. **Exactly N people:** name the count in every prompt. Models add extra people to backgrounds.
9. **Silent shots say so:** "her mouth stays closed". For an expressive shot (hands near the face, grimacing), say it three times in different words.
10. **Hands stay empty** unless the prompt names the one prop, plus "nothing else ever appears in her hands". Mimed objects get conjured mid-shot.
11. **Fix the cause, not just the video.** When a review note points at a production fault, write it into the skill or the brand notes, and check scripts and clips against them before generating and before delivery. Nothing from an earlier review should happen again.

## Character sheets

- One SOUL 2 sheet (`soul2`, 16:9) per recurring person, made before any clip. It holds the identity for every frame and clip after it.
- **In video it goes in as an element (reference) picture, never as the starting frame**. As a starting frame, or as the only attached picture, the clip opens on the white sheet for 0.2–1 s with a crossfade.
- Layout: photographic, plain white background, full-body views (front, side, back) and a large head-and-shoulders close-up. No text, labels, logos or props.
- Say "exactly the same complete outfit in every view, including the close-ups": SOUL 2 drifts on clothes between views. Ask for plain clothes with no printing where no logo is wanted.
- A sheet may be made as two takes to pick from. Everything after it is one take.
- **Cast for the role:** the age and clothes of the real job, a real face with slightly uneven teeth, never model-pretty. A host who looks too young for a veteran, or an owner who looks like an employee, gets sent back.
- **One name, one pronunciation:** pick a character name that can only be said one way, write it the same in every line, and check every take.
- **Paint text out on a copy.** Label text or a logo on a sheet is retouched out locally (not with an AI edit), and that copy goes into the video. Why: a video model redraws text on a reference as gibberish.
- Keep the written description (age, hair, face marks, the whole outfit) next to the sheet and repeat it in every prompt.
- **Never chain references.** Every new picture is one pass from the sheet or from an approved frame, never output of output. Each pass warps the face, hands and room a little more.
- To fix one feature, regenerate from scratch with a sharper prompt ("NO beard: bare chin with stubble dots only"). To change one thing and keep the face (remove a logo, swap a prop), do one Nano Banana Pro (`pro`) pass from the original.
- Wardrobe follows the sheet, not the prompt. To change an outfit, change the sheet.

## Element frames

An element frame is the one 9:16 picture of a fixed setup: a talking head at her desk, each podcast speaker at a mic, someone in a parked car.

- GPT Image 2 (`gptImage2`), 9:16, made in one pass with the sheet as reference.
- **Every UGC-look frame goes through “UGC prompts”.** Frames prompted as a plain "realistic phone still" came out clean and stock: even light, a tidy room, model-pretty faces, once even the phone on its tripod. Image models default to flattering light and framing unless every UGC tell is spelled out.
- Approve the frames before any video. Check realistic stills at a 100% crop first.
- A variant (the same desk at night) is one pass from the approved frame that describes only what changes.
- Omni Flash 1.2 uses its first reference picture as the first frame, so for a talking head the element frame is the clip's opening picture.
- Silent single shots (b-roll, reactions) may start from an approved frame too.
- **Fixed place → one element frame. Moving scene → none** (next section).

## Scenes without location frames

Walk-arounds, skits, day-in-the-life stories and dialogue scenes that move through places get no element frame and no starting frame. Only the character sheets go in, and the video model builds the place from the prompt. Why: a fixed location picture locks every clip into one composition; with only the sheets the model stages each moment freely.

- Attach at least two pictures (the main character's sheet plus a second sheet). A single picture is often read as the first frame.
- Say the sheets are "never shown as a picture, and their white background never appears".
- Describe the place word for word the same in every prompt, so it reads as one place. Give its size and head count: "a SMALL dental office, two desks at the front, only 3 people". The first test without a size built a big open floor full of people.
- **Say who sits or stands where,** in a block of its own, left and right named, repeated word for word in every clip. Without it the model moved two people at a counter to its corner or its end in most shots, and seating flipped between takes. A flipped shot can be mirrored on a copy before the edit.
- An empty location picture (no people, made from scratch) is worth it only when several clips must show one particular, unusual place. For an ordinary room, write it out.
- **One single shot per speaker and angle** for a conversation; the edit cuts between them. A long take with many cuts back and forth invented its own shot and reverse shot, moved the window and added a sign. Single shots per speaker kept every word right.
- A crowded scene can still be one take: six people from seven reference pictures said every line in order in a 30 s take.

## Podcast frames

- One element frame per speaker: one person per image, no table between them.
- **They face each other:** one looks toward the right edge of the frame, the other toward the left. Nobody looks into the camera.
- **Not a mirror:** put the second speaker in another corner of the same studio, with a different lamp and different things behind him. Generate it with the first frame as a style reference and describe the new corner and lamp.
- Why: image models copy the first speaker's pose and direction into the second frame, and a horizontal flip fixes the direction but makes the room an obvious mirror.
- Check every pair side by side, for direction and mirroring, before any clip is queued.
- In the clips: one fixed camera per speaker, one speaker per clip ("only his voice is heard; the host's voice is not in the clip"), small quiet laughs only.
- The same holds for any reaction shot: people look at what they react to. Only a talking head speaks to the lens.

## Choosing the video model

| What's in the shot | Model | Key in Lumen Brain |
|---|---|---|
| One person talking straight to camera, close up | Gemini Omni Flash 1.2 or Happy Wan: both are good, Omni is a little better | `omni12` / `happyWan` |
| People talking in a scene: skit, podcast, walk-around, in a car | Happy Wan | `happyWan` |
| Nobody talks, one shot: reaction, action, b-roll | Happy Wan | `happyWan` |
| Several shots in one clip, or a designed camera move | Happy Wan | `happyWan` |
| 2D animated hooks and bodies | Happy Wan | `happyWan` |

| Stills and sound | Model | Key in Lumen Brain |
|---|---|---|
| Character sheets | SOUL 2 | `soul2` |
| Element frames, UGC stills, phone screens for inserts | GPT Image 2 | `gptImage2` |
| Edit a picture and keep the face | Nano Banana Pro | `pro` |
| Stylised look (game, cartoon) | GPT Image 2.6 Sunburst | `sunburst` |
| Narrator or product voice, never on camera | ElevenLabs v3 | `generate_speech` |
| One voice for an on-camera person | ElevenLabs voice changer | `change_video_voice` |
| Music bed | A licensed track or Eleven Music | |

Picks as of December 2026. The recommended video model is written in [content/models.json](https://github.com/Radakunddev/Radakund-hitrate-Meta-Ads-Rules/blob/main/content/models.json). Models change monthly: re-test the shortlist every few weeks, and change the recommendation when a new one is better, for everything or for one type of video.

### Happy Wan

- 2–45 s, 720p, up to 10 reference pictures, makes its own sound. Ask for exactly the sound you want.
- It reads the pictures in the order the prompt names them ("The first reference picture is … The second reference picture is …"), with no @ tags.
- **Keep speaking clips about 5–10 s.** In a 30 s take, music crept in under everything after about 12 s and the last line came with the mouth closed. Every 5–7 s clip came back clean.
- It does not keep timestamps: it says the lines early and leaves a longer gap at the end. Plan listening shots as clips of their own, or take them from the quiet stretches.
- Long takes trip the content filter where the same words pass in short clips. When a family member comes up, say plainly that they are an adult.
- Ask for the person's own voice in every line. A forced voice ("in a flat, bored voice") turned the person into someone else.
- Output is 720×1280. Scale it to 1080×1920 before it joins 1080p material in the edit.
- It replaced Kling and Seedance for scenes: in a side-by-side test it was sharper at 720p, with tighter delivery, than Seedance at 480p.

### Gemini Omni Flash 1.2

- The best lip sync up close. 3–15 s. The first reference picture is the first frame.
- One line per clip, about 5–6 s (the speech plus about 1.5 s), all from the same approved frame. The edit strings them.
- Extra beats in the same place (a sip of coffee, rubbing the eyes) are Happy Wan clips from the same frame.
- If the person also speaks over other footage (a hook voiceover, the end card), make that line an Omni take too and use its sound.
- Room sound, delivery and the "no camera in the picture" list: “UGC prompts”.

### Seedance 2.0

Not recommended for new videos any more: use Happy Wan. What we learned with it:

- Multi-shot clips, cuts between rooms, a POV through a space, cinematic camera moves. Write labelled CUT blocks with times. Up to 9 reference pictures, named @Image1, @Image2 ….
- Lip sync is unreliable: keep its characters silent or wide. Talking close-ups go to Omni, talking scenes to Happy Wan.
- In reference mode, put a wide sheet on a 9:16 background first: with a 16:9 sheet it can return a 16:9 clip even when 9:16 is asked.
- Happy Wan keeps the sheet faces better, and does multi-shot clips too.

### Kling

Kling 3.0 is no longer recommended. Happy Wan gives better clips at about the same price, so Kling has no job left; silent single shots go to Happy Wan too. Its motion and mouth-control wording still works as general prompt language for other models.

## Talking-head avatar pipeline

A pipeline for a recurring AI presenter: one fixed presenter with the same face and room in every reel, animated from one approved start frame. It was settled on Omni Flash 1.1 (10 s ceiling); 1.2 allows 3–15 s, so re-check the length and rate rules on it. Another AI presenter goes through “UGC prompts”; a real person filming is always welcome.

- **Call:** `generate_video`, the Omni model, 9:16, the start frame as the reference, `count: 1`: one take per line. Regenerate only a take that is actually broken: wrong words, a repeat, music, broken identity, bad lip sync.
- If parallel submissions time out, submit one at a time.
- **Resolution by how big the face is on screen** (a cost rule):
  - the hook: 720p, because the reel opens on the speaker big in frame;
  - body lines in a circular picture-in-picture over motion graphics: 720p keeps the circle sharp; voice-only lines may stay at 360p;
  - 1080p only for the shared CTA clip and any full-screen face beat the script really needs.
- **Length = speech + about 1.5 s:** up to 8 words 4 s, 9–12 words 5 s, longer lines 6–10 s. Two short voice-only lines can share one clip.
- **Prompt blocks** (wording in “UGC prompts”): NO TEXT first, marked critical; the clip continues exactly from the start frame (same person, room and framing); a DELIVERY block; the line, said exactly once; a TIMING line (he finishes by about one second before the end, then holds a relaxed expression); FRAMING marked critical (the same shot from first frame to last, no zoom, no reframing, one unbroken shot); a sound line with no music and no sound effects.
- **When the brief asks for a lively presenter, it holds for every line,** hook, body and CTA, not only the hook. Then a flat, sitting-still delivery is a broken take. He leans toward the lens, head and shoulders keep moving, both hands gesture openly at chest height, the hands stay empty, the gaze drifts off once mid-line and comes back. Enthusiasm in the voice and the movement, never shouting, directed by sentence position.
- **Writing the line:** spell out what must be heard ("example dot com slash M C P", "T T F, O T F, or W O F F", "nine AM"). No quoted single words inside the line (they stutter), and no action timed by quoting a word (quoted fragments get burned in as subtitles).
- **Heteronyms:** Omni read "live" in "my files live in this tool" as the adjective. Three takes with a hint and a respelling all failed; the line became "sit in this tool". Rewrite such words (read, lead, close, wind, use) instead of retrying. Whisper hears the word, not the vowel: check the vowel with a phoneme model (wav2vec2, `facebook/wav2vec2-lv-60-espeak-cv-ft`).
- **QC every clip before the edit:** faster-whisper against the script (repeats, missing or extra words); when Omni added music or a drone, Demucs (`htdemucs --two-stems=vocals`) and the vocals stem; a 90–110 Hz high-pass plus notches for mains hum in the silent tails; each clip levelled to −16 LUFS, the finished reel −14 LUFS; no pause after the hook. This clean-up suits a presenter at a desk. A UGC take that must sound like a phone in a room keeps its room: no vocal stem, denoiser or de-reverb, and a take that came back with music is regenerated.
- **Speed and pauses, every avatar clip:** 110% with the pitch kept, long pauses cut, never a cut inside a word.
  - Find the speech on the cleaned voice (10 ms RMS, threshold about 34 dB under the speech level).
  - Keep 0.06 s before the first sound and 0.14 s after the last, so the last word's decay stays.
  - Inside a line, cut only pauses of 0.30 s or more, keeping 0.09 s after the sound and 0.07 s before the next one. Shorter pauses are breathing, not dead air. A longer one that holds a reaction stays too ([reaction pauses](https://github.com/Radakunddev/Radakund-hitrate-Meta-Ads-Rules/blob/main/content/rules/edit-and-end-cards.md)).
  - Snap every segment edge to the source frame grid (24 fps), widening, so picture and sound segments stay the same length and never drift.
  - Concat, then picture `setpts=PTS/1.1` to 30 fps and sound `atempo=1.1` (pitch kept), with 8 ms fades at every join. Output ProRes 422 HQ plus a 48 kHz WAV per clip.
  - QC: the transcript of the faster clip matches the script and the raw clip; the level at every join sits at least 20 dB under the speech level (a join inside a word shows speech-level energy); caption word times come from the faster clip, not the raw one.
- **Shared CTA clip:** a line said the same way in every reel (for example the call to action) is generated once: full face, 1080p, 5 s, two takes with different gestures (a small nod with a hand toward the lens; leaning back with a half smile). Watch both at full speed for a hitch or a frozen frame: one take stuttered and was dropped. Alternate only between takes that both play clean. Make the CTA takes first in a new batch; they are the cheapest check of voice and gesture.

## Testing a new video model

Hubs list new models every month. None of them goes into production until it passes this test.

1. **Lip sync.** Watch p, b and m sounds. Close-ups show it first.
2. **Same face.** Does it take reference images? Does it keep the person across 20 clips?
3. **Physics.** Hands, sitting down, paper that appears from nowhere.
4. **Length.** Seconds per generation decide how you split the script.
5. **Native 9:16.** Cropping a wide clip costs resolution and framing.
6. **Sound.** Does it speak? Can you keep its voice, or replace it?
7. **Cost × retakes.** Price per second times the takes you'll need. Queue time sets your day.
8. **Filters.** Logos, real people, kids: some models refuse. Know before you write.

The test: same frame, same line, one take per model. Then decide. Resolution alone settles nothing: on one frame and prompt, Seedance 2.5 at 480p beat MAGI-2 at 1080p. A model that a hub lists may not run there, so test one clip first.

## Lumen Brain or direct APIs

| | Lumen Brain | Direct APIs |
|---|---|---|
| Setup | Claude → Lumen Brain → every model | Claude + Python → one key per provider (video, images, voice, storage) |
| Plus | One connection, one credit balance; Claude queues 10 clips, then waits for all of them; project folders and a voice changer built in | The newest models on day one; every parameter, every price, at cost |
| Minus | A layer between you and the model | You build the glue (keys, polling, uploads); one bill and one dashboard per provider |

Generation is one swappable step. Edit, checks and delivery stay the same either way.

If you work in Lumen Brain:
- Every generate call carries a project id; without one nothing renders and nothing is charged. File outputs into a project folder as they are made and keep each job id next to its clip name.
- The video `aspect` defaults to 16:9. Always pass 9:16.
- If a queue call times out, check the job list (pending and recent) before retrying. A blind retry pays twice.
- A queued render cannot be cancelled. Failed renders are refunded; resubmit those one at a time.
- Voice tools: `generate_speech` (ElevenLabs v3 or v4) and `change_video_voice` (with `keep_background`).

## Credits

- Before any batch, give an estimate and wait for a go-ahead.
- **Method:** per video, sum every clip (seconds × the rate for its resolution), add shared clips once (a closing line said the same way in every video), and add about 15% for retakes. Say the real cost may differ.
- **Rates change often.** Read the current ones in the tool before each estimate.
- Never top up a balance without asking. When music credits run out, reuse a bed you already own and say which one.
- **Spend by face size:** the highest resolution only where a face fills the screen. A small picture-in-picture or a voice-only line can go lower.
- **Test the wording on one clip first,** look at one full-size frame of every shot, then run the rest side by side. A whole round sent out with untested prompts is where a batch's credits go.
- Make shared lines once and first, as two takes with different gestures. They are the cheapest check of voice and gesture before the rest is queued.

## Voices

### People on camera

- **Everyone who appears speaking says every line as video,** voiceovers included. A TTS line in the same preset voice next to their video lines sounds like another take, or another person.
- **One voice pipeline per person.** Either all of a person's clips keep the video model's own voice, or all are re-voiced with `change_video_voice` to one voice. Never mix in TTS.
- **Try the clips' own voices first.** Compare them across clips (pitch, timbre, every word transcribed). Native voices have held up as consistent as re-voiced ones and were preferred. Re-voice only when the native voice drifts between clips.
- A native voice brings its louder background with it: a passing-car whoosh masked one word until it was dipped. Listen for that.
- Let the video model speak. Voices pre-made with TTS and fed into a video model came out too slow.
- Why: the voice changer keeps the video model's delivery, breath and room. A clean TTS read cannot match that.
- A voice that sounds obviously AI only works when viewers already know it as an AI voice. Otherwise it reads as cheap. Prefer the most natural takes.

### Narrators and TTS

- TTS only for people never seen speaking: a narrator, the product's own voice.
- ElevenLabs v3 by default.
- **One take per character.** Read all of a character's lines for one video in ONE take, separated by [long pause] and ending on a throwaway word, then cut at the silences. Separate generations with the same settings still sound like different reads.
- **Check the last 20 ms** of every TTS file. A file that ends loud was cut off mid-word: regenerate it.
- A narrator never whispers: warm, clear, normal volume, no whisper or hushed tags.
- Narrator-only pieces: check the narration word for word before any picture is made, generate the picture with nobody speaking, and cut it to the narration.

### The same voice across clips

- In dialogue scenes and animation, generate first the take in which every voice speaks. Cut a few seconds of clean speech per character from it and pass them as voice references to every later clip ("voice references only: match the timbre, never repeat the words"). The samples need a public URL. A starting frame and a voice reference work together.
- Cut samples only from clean lines: a mispronounced word in a sample came back in the next take.
- Two pieces at once: make each one's all-voices take first, then run the rest of both side by side.

### Measure the first clip's sound before the batch

- Some talking-head models return sound with almost nothing above 8 kHz, and viewers hear a dull, cheap recording. Measure the 8 to 16 kHz band and the noise floor on the first clip, not after the last one.
- A dull batch doesn't have to be remade: running all of that person's clips through the voice changer, with one voice for all, brings the top end back and lowers the noise. Check the shortest clip first, because the changer refuses clips under about 4.6 s. Make even a three-word take 5 s long.

### After a voice change

- Transcribe again (Whisper large-v3) and compare word for word. The changer once turned a name into another word and mangled a product name. Listen to every brand word.
- With music under the voice (AudioSet Music about 0.4 or more), run the change with `keep_background: false` and lay one room tone under the scene in the edit.
- Re-voiced audio comes back about 20 ms shorter than its picture. Pad each piece's sound to its picture length and join everything in one concat, or the timeline drifts.
- Compare a person's lines by pitch (F0) and timbre and send outliers to a person to hear. A speaker-ID score alone passed a take that was rejected by ear.

### Words the models get wrong

- **No pronunciation hints.** A phonetic respelling was read out letter by letter. Write the word as it is spelled, and write symbols as words ("dot com", "nine AM"). A compound name written as two words can come out cleaner.
- **Rewrite a misread heteronym** (live, read, lead, close) instead of retrying it.
- No quoted single words inside a line (they stutter). Time actions by sentence position, never by quoting a word: quoted fragments get burned in as subtitles.
- "Word for word, once" plus "nothing added to the line" keeps lines on script. Still transcribe every take.
- The one sentence that must be exact (an offer, a guarantee) goes through three transcription models. A past-tense ending dropped once, and all three heard it.

## Light and camera

### No golden hour, no backlight

- Never golden hour: no sunset, dusk, low sun, orange or pink sky, warm evening glow. No backlight, lens flare or bright window behind anyone.
- Light from the front or the side: ceiling light, a desk lamp, overcast daylight. The camera faces away from the windows.
- Why: golden light reads as polished stock, and backlit silhouettes read as AI.
- Search every prompt for golden, sunset, dusk, low sun, orange sky, pink sky and backlight before queueing. Reject clips that show it.
- No cinematic depth-of-field blur: deep focus, flat or soft light.

### Camera terms in prompts

Video models learned from footage described in camera terms, so the prompt names the camera settings.

- **Focal length:** 24–26 mm = a phone. 85 mm = interview, cinema. It sets the perspective and how much of the room you see.
- **Aperture:** f/1.8 against f/8. Phones keep everything sharp; creamy blur says cinema camera, or AI.
- **Shutter:** 1/50 s at 24 fps = natural motion blur. A fast shutter (1/1000 s) = crisp, jittery action.
- **Light:** name the sources (cool window, warm lamp), never "nice lighting". Mixed light reads real.
- Vague: "make it look real". Specific: "phone propped on the desk, 26 mm, deep focus, 1/50 s, cool window light from the left, warm desk lamp, slight sensor noise".
- **Real footage, real physics.** Extreme tool close-ups and slow-motion weather looked fake. Write such beats wide or medium-wide at normal speed, ask for "natural physics, nothing that looks computer-generated", and leave out effects that don't happen in life (a drill throws no sparks).
- **A scene filmed on a phone inside the story:** one character films and reacts behind the camera, people look at his phone; natural wobble, stepping closer or a slow pinch zoom. No whips, pans or sideways tracking moves, no snap zooms, no documentary glances.
- A short shouted line in close-up sounds AI and exposes the lip sync. Have it said quietly, with small natural lip movements and no theatrical emphasis.

## No generated text

- No captions, UI, signs, screen content, mug prints, title cards or logos inside any generation. Prompts ask for blank screens and surfaces; all text goes on in the edit. The one exception is writing on a prop in the scene, such as a page or a poster.
- A reference that carries text gets it redrawn as gibberish. Paint it out on a copy, or remake the picture without it when it cannot be painted out cleanly (name tags over faces).
- A phone screen insert is a still made for the edit.
- **Writing on a prop is in the base generation, never tracked or laid on afterwards.** Why: a tracked sheet slides, ignores the light and the fingers, and looks fake. Make the finished sheet as its own flat still first (few words, big letters) and add it to every clip as a reference picture next to the character sheets, or put it in the start frame. Say in the prompt what the picture is and where it hangs. Look at every cut: a sheet that comes back blank needs a new take, not a repair in the edit.
- A phone held up comes back with a made-up interface. Write "its screen never faces the camera".
- Props in the foreground grow letters. Write "nothing stands in the foreground"; a zoom in the edit can crop one out.
- Objects that appear from nowhere (loose papers fading in on a desk): name what is already in the shot at the start, and still check.

## Footage for text-only formats

For a word wall or one sentence over footage (music, no voice):
- About 10 s of plain, ugly-ad phone footage: the phone propped on a shelf or desk, ordinary light.
- **Something moves and catches the eye.** A still office with one person typing is too flat. Neutral examples: a plumber's van being loaded on a narrow street, a baker sliding trays into an oven, a yoga studio filling up before class.
- Set it where the target viewer recognises their own work at a glance. One clip per audience segment: a 10 s clip is cheap to regenerate.
- No cast sheet: each person appears in one short clip only. No cinematic moves, no golden hour, no staged story beats.

## 2D animated ads

### Stages and look

- **Concept stage:** the doc, one character sheet per lead, one starting frame per hook. No video.
- **Production:** body part 1 first (it fixes the voices), then the other body parts and the hooks with the voice samples, then checks and the edit.
- **Describe the technique** (dip-pen ink line that swells and tapers, flat cel colours, two tones split by a hard shadow edge). Never name a studio or an existing character, and check that a new character's silhouette doesn't read like a famous one.
- Looks that worked: a 1940s hand-inked colour cel; a 1930s black-and-white rubber-hose cartoon set in today's world, where the old look with modern props (phones, laptops) is part of the joke. Did not land: a painterly 3D series look, a 1950s flat cartoon.
- A cartoon drawn entirely in code is possible, but its hands came out too weak. The AI route is the default.

### Sheets and starting frames

- GPT Image 2.6 Sunburst (`sunburst`) at 1K. Never ask for "4K" (an upscale that warps). Nano Banana Pro gave a cleaner, modern-TV look and dropped a prop from the expression heads.
- Sheets are made from scratch with nothing attached. A frame gets at most one picture per character: that character's own sheet. Never an earlier output, never a chain.
- **Sheet layout:** a full-body turnaround (front, three-quarter, side, back); seven expression heads (neutral, blink, smug grin, joy, shock, angry, hurt); hand studies (open palm, fist, pointing finger, the props the character holds) with exactly four fingers and one thumb; "an original character design, not based on any existing character or real person".
- **No lettering on the sheet** (cap letters, shirt patches). The video model redraws it: a cap letter came out wrong in several takes. Paint it out on a copy.
- **Starting frames are side views:** the event on one side, the characters on the other, looking at it. Nobody faces the camera, except in a plain hook where the speaker talks to the viewer.
- **A starting frame is the first moment of the action, not its end** (the cake only just starting to tip), with empty room for what will move. The hook starts on the first spoken word, so an action that is over before the line leaves a dead background.
- Composition for a phone: faces in the upper middle, the top eighth plain sky or wall, the lower third calm, no text.

### Script length

- Ads in this style are dialogue only, with no narrator: every spoken line belongs to a character on screen. Open on a conflict or a quick joke, never a calm setup.
- **Count the words first.** A generation speaks about 2.5–3 words a second, about 80 words in 30 s. If the script is longer, split it at a scene change or ask whether to trim.

### Clips

- Happy Wan, 9:16, 720p. It replaced Seedance 2.5 at 480p for animation too.
- Hooks are short clips of their own (about 6 s), animated from their starting frames, with the speaker's voice sample from the body.
- **The body is generated apart from the hooks.** The recipe that worked: reference mode with no starting frame; one sheet per character plus one empty location picture made from scratch, all named in the prompt; labelled CUT blocks with the lines in quotes, one speaker at a time, word for word. A 30 s generation spoke its 80-odd words in order this way. It was proven on Seedance; on Happy Wan, name the pictures by order and test the length first, since long speaking takes drifted there in live action.
- **Keep the background moving under the line.** The model plays the action first, brings the line in about 2 s later whatever the prompt says about timing, and finishes the action in about 3 s. Ask for a camera that holds ("holds this wide side view for the whole clip and does not push in") and keep the action on its own side of the frame, so the edit can slide it under the line.
- One render at a time, one take per clip.

### Sound

- **No music in the base generations:** dialogue and the scene's own sounds only. Music goes on in the edit.
- In a cartoon style "No music" alone does not hold, and a "comic sting" is music. Write the sound as dry production sound ("like the raw effects and dialogue track of a cartoon before any music is added"), name the only sounds allowed, and say there is no score at any moment.
- Measure every take for music (earshot `describe`: the AudioSet Music value, and the spectrogram for held notes), then listen. The number alone doesn't settle it: spinning blades read about 0.4 with no music in the clip.

## Checking every clip

Before a clip goes to the edit:
- **Shape:** ffprobe says vertical, 720×1280 at 720p.
- **First second:** no white sheet and no crossfade from it. Generated clips often show the sheet on frames 0–2 even when it went in as a reference. Start every piece at frame 3 or later, after the last sheet frame and its crossfade, and run a flash check (white runs of 3 frames or fewer) on every export.
- **Words:** a transcript of every spoken word (faster-whisper; large-v3 for re-voiced audio) compared with the script. Whisper invents sentences over noise and silence ("Thanks for watching"): confirm speech with voice-activity detection and the mouth before believing it.
- **Music:** measured on every clip. Regenerate a talking clip that came back with music rather than strip it out.
- **Lip sync:** a strip of mouth crops on each line. Watch p, b and m.
- **People:** the head count; the gaze (nobody in a podcast or skit looks into the lens); the hands (nothing conjured); each character matches the sheet.
- **Physics and continuity:** sitting down through a table, a table leg that bends, a prop that changes between shots or comes back after it was handed over, a picture frame that flips, someone standing up for no reason, the same action twice, objects that fade in mid-shot.
- **Acting:** the action fits the line being said; no forced laugh, no gasp or breath noise, no smile where the line needs a reaction.
- **Light:** no golden hour, no backlight, no cinematic blur.
- Say plainly what could not be checked. Nothing can be judged by ear from a measurement: a person listens to the voices, the mix and the music.

## Fixing a clip

- **Regenerate the faulty scene as one short take:** not a patch inside it, and not the whole long take around it. Ask before any second full-length render.
- **Or swap in the same shot from another take** (same lines, same voice reference). A small zoom hides a stray detail at the edge.
- **Trim before you remake:** a stray plural s or an extra word at the end of a line is cut in the edit.
- A wrong word in a wide shot can be dubbed from another take of the same line in the same voice when the timing matches within a few frames. In a close-up, remake the shot.
- A wrong clause can play under a silent reaction shot of the listener, with the sound of an earlier take that got it right.
- A replacement shot that must cut straight into old footage is made with a frame of the original take as its reference (upload the frame to the hub first). A new setting first gets a GPT Image 2 frame from the sheet or the old frame.
- Swapping one shot in a finished video: make the new shot as a clip of about 4 s, cut it to the old cut's exact length, and keep the old sound where a narrator speaks over it. Everything else in the edit stays.
- When the setting changes after takes were seen, keep every shot that still fits and remake only the shots that show the problem.
- **Content filter refusal** (credits returned): soften the words, not the idea, and send it once more. A scene that read as a threat passed once its wording was made friendly. A refusal can also be random: when the text is plainly harmless, reuse the wording of a sibling clip that already passed.
- **On a budget:** when a reviewer asks for a different character, regenerate that character. Regenerate a whole piece only when its story fails.

## Handing over to the edit

- Clips start after any sheet frames and are scaled to 1080×1920 before they meet 1080p material.
- Takes differ in loudness by several dB, hooks against bodies too. Flag it, and level them before the cut (“Edit and sound”).
- Name files by piece and shot, keep the job ids next to them, and keep every usable take: an alternate take is the cheapest fix later.
- The cut itself (tight dialogue, the hook on the first spoken word, captions off faces, music bed, end card, delivery checks) lives in “Edit and sound”.

## Production rules learned

1. Every image and clip is 9:16.
2. Sheets are references, never the first frame.
3. No golden hour. Ordinary light reads real.
4. One take per clip. Look before you queue more.
5. Silent shot? "Mouth closed", three times.
6. One voice pipeline per person.
7. One TTS take per character, then cut.
8. Approve frames before any video.
9. Estimate credits before a batch; generate in the production phase.
10. Fix the cause in the skill, not just the video.
