---
name: agent-feedback-loops
description: "Use when an agent checks its own video work or learns from feedback: opening every still and clip before placing it, frame sheets at the cuts, listening tools before saying anything about sound, transcripts against the script, same-voice checks, checks of the finished render, testing a new video model, and turning a reviewer's notes into fixes and lasting rules. Use it before handing over any clip, edit or export, after every note, and before every new batch."
---

# Checks and feedback loops

The agent cannot watch or hear a video the way a viewer does. It can open pictures, read measurements and read
transcripts. This page lists every loop in which the agent checks its own work, and the loop that turns a note
into a rule. Each loop says five things: when it runs, what the agent does, the tool or measurement, the pass / fail
rule, and what happens on a fail.

Three rules sit under all of them:
- **No claim without a check.** Never say a frame looks right without opening it. Never say how audio sounds
  without a measurement behind it, and quote the number when you report ("strong match, z +3.9; −14.2 LUFS").
- **Machine checks plus human eyes.** The checks catch what can be measured. One person with a camera eye still
  judges every take, and taste stays the human's call: give them the evidence and the shortlist.
- **Fix the cause, not only the video.** A fail that could happen again becomes a rule in the skill that caused it.

## Loops at a glance

| Loop | When | Tool | Pass |
|---|---|---|---|
| Look | every still, clip and changed cut | image reader, frame sheet | every must-have there, no must-not-show |
| Listen | every sound choice, voice file, bed and mix | earshot, FFmpeg meters | measured, number quoted |
| Read | every clip with speech, every export | faster-whisper large-v3 | transcript = script |
| Word cuts | every edit with speech | cut-edge level check | no flags |
| Same voice | everyone who speaks in more than one clip | Resemblyzer, pitch and timbre, Demucs | one voice, only room tone behind it |
| Render verification | every clip and every export | ffprobe, blackdetect, ebur128, Whisper, MD5 | every row passes |
| Model test | a new model, or every few weeks | same frame, same line | scored on 8 criteria |
| Generation hygiene | every generation call | credit estimate, job list | one take, nothing paid twice |
| Delivery and learning | after delivery and after every note | notes, line-by-line diff, the skill | fix shipped, rule written |

## 1. Look

### Every still and clip before it is placed
- **When:** each new still or clip, before it becomes a first frame, goes into a video call or lands in the edit.
  Also before queueing more takes of the same shot: look before you queue more.
- **Do:** write the brief's must-haves and must-not-shows as a short list first. Then open the picture with the
  image reader, or a clip as a strip of frames (first second, middle, last frame, and every moment where something
  should happen). Tick the list.
- **Pass:** every must-have is visible and no must-not-show is.
- **Fail:** regenerate that one shot as one take, naming the fault in the prompt. If only the start or the end is
  bad, trim past the bad frames instead.

Must-not-shows that came back again and again:
- **The character sheet as a picture.** A single reference is often read as the first frame, and the clip opens on
  the white sheet for 0.2–1 s. Check each clip's first second and start the cut after the last such frame.
- **More people than the brief names.** Write the count in the prompt and count them in the frame.
- **Text and logos the model drew** on screens, papers, signs or clothes. All text goes on in the edit.
- **The recording gear.** A "phone propped up" shot that shows the phone, a tripod, a stand or a microphone.
- **The wrong gaze.** Someone in a scene looking into the lens, or a talking head looking just past it.
- **Conjured objects.** Something in a hand that nobody asked for, paper or props that appear mid-shot.
- **A talking mouth in a silent shot.** Silent shots need "mouth closed" said several ways in the prompt.
- **Banned light or a stock look.** Light the house style bans (golden hour, for one), or even light, a tidy
  empty room and model-pretty faces when the brief wants phone footage.
- **Lip sync off.** Pull a strip of mouth crops on each spoken line and watch the p, b and m sounds.

When a whole set of frames looks wrong, check the prompt rules before re-rolling: frames prompted without the
“UGC prompts” rules came out stock-looking, and the same shots made with them looked like phone footage.

### Frame sheets at every changed cut
- **When:** after every edit render, at every cut that changed since the last render, and after every fix.
- **Do:** pull the frames on both sides of each changed cut (the last frames out, the first frames in) and the
  frames where the fix should show. Tile them into one labelled sheet and open it.
- **Tool:** a small frame-sheet script. It takes (file, frame number, label) triples, grabs each frame with FFmpeg,
  stamps the label and frame number on it and tiles six frames per row into one image. Read the image with the
  image reader.
- **Pass:** the fix shows from its first frame (an object that must be there when a shot starts is in that shot's
  first frame), and no cut carries a flash frame, a sheet frame, black or an unplanned jump.
- **Fail:** change the number in the cut list, re-render, pull a new sheet.

Because the edit is code, a note turns into a one-line change. "The object pops in at 0:09" becomes 2.05 → 2.50 in
clip seconds; every version that shares the shot re-renders; the frame sheet confirms it before delivery.

### Human gates
- Approve the stills that become first frames before any video is generated from them.
- A human with a camera eye looks at every take before it is cut in. The agent's checks come first, not instead.

## 2. Listen

The agent cannot hear. Every statement about sound rests on a measurement or an earshot reading.

### earshot (github.com/Leonxlnx/earshot)
earshot runs on the local CPU. Each CLI call loads its models first (about 20–60 s), so for more than a handful of
calls use its MCP server or one Python script that loads the models once.

| Loop | Do | Pass | On a fail |
|---|---|---|---|
| 1. Choose and trim | `rank` a folder against a description, `find` the best trims, `describe` the trim, `realness` on the trim, `ab` between the last two | match z ≥ 3 (2.5–3 plausible, under 2 no match); head and tail −30 dB or lower against the trim's peak; no "head cut" or "tail cut"; no outright wrong class (Speech, Music, Engine, Vehicle) | next candidate; then the own library (Real SFX), then Openverse with a licence check |
| 2. Review a mix or film | `timeline` (events, sections, loudness curve, cuts, sync per cue), `sheet` PNG (open it), `critique` scorecard | cue markers green (within a frame) or amber (within 100 ms), none red (no sound); sync better than the "chance" figure | fix the critical rows first, re-run on the new render |
| 3. A/B a change | `ab before after` (pass trims for multi-take files), then `timeline` again | B closer to the target, in measured words | keep A; change one thing at a time |
| 4. Make a sound in code (forge) | render, score, change the recipe's structure, repeat; log every round | measured tonal balance, tail and length inside the real references' spread | change the structure, not only the ranges |
| 5. Film sound kit | `kit render`, then `kit check`, then Loop 2 over the finished film | no refusals; no warned take kept; each cue landed | swap the sound or the knob, never keep a warned take |

Reading the numbers:
- LUFS, dBTP, ms and Hz are measurements: exact. Use them for levels.
- z verdicts: ≥ 3 strong, 2.5–3 plausible, 2–2.5 weak, under 2 no match. Borderline? Try two or three phrasings and
  trust a reading that holds under all of them. Describe the sound (source, material, action), not its job.
- p_real (realness) is strong evidence, not proof. Its thresholds differ by length: up to 6 s lo 0.17 / hi 0.77,
  longer files lo 0.40 / hi 0.77. Compare verdicts, not raw p_real, across lengths.
- Typicality z against a reference set: ≥ −1 fits the set, under −2 is an outlier.
- Cosine similarity is never a confidence. AudioSet labels are weak on one-shots under about 0.5 s.
- In forge, the model checks saturate: a sound made in code can out-score real recordings and still be wrong.
  Judge it by measured closeness to the references and ask for a human blind test before calling it as good as real.

earshot's limits, said plainly when they matter: it does not recognise words (Whisper does that), its tagger hears
only up to 8 kHz, and it does not measure taste.

### Music check
- **When:** every generated clip with speech, and every music bed before it goes under a voice.
- **Do:** earshot `describe` over the whole file or per window; read the Music, Musical instrument, Singing and
  Speech labels.
- **Pass:** a talking clip carries no music (AudioSet Music about 0.4 or more under a voice means music is there).
  A bed under a voice carries no singing.
- **Fail:** regenerate a talking clip that came back with music rather than strip it. If a clip with music under
  it must be voice-changed, change it with the background off and lay one room tone under the scene in the edit.
  A bed with vocals: pick another bed, or a stretch of it without them.

### Voice files: the last 20 ms
- **When:** every text-to-speech file, and every line cut out of a longer take.
- **Do:** measure the last 20 ms of the file against its speech.
- **Pass:** it ends in silence or room tone.
- **Fail:** a file that ends loud was cut off mid-word by the generator. Regenerate it.
- **Prevent:** read all of one character's lines for one video in one take, separated by long pauses and ending on
  a throwaway word, then cut at the silences. Separate takes with the same settings sounded like different reads.

### Source levels and room tone
- Before the edit, measure the spoken parts of every clip (voice-activity detection plus a BS.1770 meter) and bake
  one gain per clip, so every speaker sits at the same loudness. A clip with no speech takes the gain that puts its
  background noise level with the levelled speech clips'.
- After writing each levelled copy, its frame count must equal the source's. Stop on a mismatch.
- A loud sound in a clip's own background can mask a word laid over it (a passing-car whoosh did). Find it on the
  earshot timeline and dip it.
- Compare a take's room tone with its siblings'. The driest take of one batch (room tone at −58 dB against −44 to
  −53 for the others) was the one still heard as studio. Never strip the room with a vocal stem or a denoiser for
  delivery: that is what made voices sound like a studio.

## 3. Read

### Transcript against the script
- **When:** every clip with speech before it is placed, every voice-changed clip, every export.
- **Tool:** faster-whisper (github.com/SYSTRAN/faster-whisper), model large-v3: a smaller English model misheard a
  domain word.
- **Do:** transcribe with word times. Normalise both sides (case, punctuation, digits and number words, "wanna" and
  "want to", product names split into words). Diff word by word and read every diff line.
- **Pass:** no word missing, added or changed. A number written as a digit ("seven" → "7") is spelling, not a fail.
- **Fail:** regenerate the line as a short clip of just that beat, not a new long take. After a voice change,
  listen to every name and product word: the changer has turned a short name into a different word and mangled a
  product name.

Watch-outs:
- Whisper invents sentences on noise and silence ("Thanks for watching"). Confirm speech with voice-activity
  detection and the mouth on screen before believing a line.
- Word alignment can fail on a file. Retry with `condition_on_previous_text` off, then with beam size 1, then fall
  back to segment times.
- Check every spoken line, including lines that carry no caption. Compare the words heard after the end card starts
  with the end-card line.

### Word-boundary cut QC
- **When:** every edit with speech, after every re-cut.
- **Do:** at every cut, measure the sound just outside the kept range: the 80 ms thrown away next to the cut, its
  loudest 20 ms window, against the clip's speech level (the 95th percentile of its 20 ms windows).
- **Fail rule:** within 14 dB of the speech level means a word was clipped. Two kept ranges of the same shot less
  than 1.5 s apart in the source mean a visible jump cut inside one shot.
- **On a fail:** move the cut into the silence or take the line from another take, and look at a flagged jump on a
  frame sheet. Where a word starts right after a cut, shorten the crossfade at that cut.

### Grade-column QC
- **When:** every card, screen or end card with two or more grades or scores under each other, before the videos render.
- **Do:** enlarge a still of each card and draw one vertical line at the left edge of the first letter.
- **Fail rule:** a letter that starts more than 2 px off the line at 1080 px width.
- **On a fail:** fix the shared drawing code and redraw every card made with it, in every video. A fix in one video lets
  the fault come back in the next batch.

### Reaction-pause QC
- **When:** every edit with people on screen, after the word-boundary check.
- **Do:** list every stretch without words longer than 0.35 s that the edit threw away, with the line before it. Flag
  it when that line is a question, a shout or four words or fewer, and the picture shows movement beyond the camera's own or
  cuts to a silent shot of at least half a second. Look at a strip of eight frames of each flagged one.
- **Fail rule:** a beat marked in the script is missing, or a flagged strip shows a face that changes in answer to the line.
- **On a fail:** put back the part in which the expression lands, 0.5 to 1 second, and check the captions and the music
  cues after it. The numbers only find candidates; whether it is a reaction is decided by looking.

## 4. Same voice

- **When:** anyone who speaks in more than one clip, and after every voice change.
- **Rule:** one voice path per person. Either all of their lines keep the video model's own voice, or all are
  re-voiced to one preset. Never a text-to-speech line among their video lines: a clean read in the same preset
  voice still sounds like another person. Someone seen speaking says every line as video, voice-overs included.
  Text-to-speech is for people never on camera.
- **Try the clips' own voices first.** Compare them across the person's clips; re-voice only when they drift.
  Clips' own voices that measured consistent and transcribed correctly were preferred over re-voiced ones.
- **Tools:** Resemblyzer (github.com/resemble-ai/Resemblyzer) voice prints across the clips; pitch (F0) and timbre
  per line; the transcript of every word.
- **Pass:** prints, pitch and timbre agree, and every word is right.
- **Fail:** send the outliers to a human to hear, then re-voice or regenerate. Resemblyzer is not enough on its own:
  it scored a rejected take as the same person.
- **Demucs** (github.com/facebookresearch/demucs) splits voice from background, as a check only. The non-vocal part
  should sit 25 to 40 dB under the voice (room tone). Music in it: regenerate the take rather than strip it.
- **Voice-changed audio runs about 20 ms shorter than its picture.** Pad each piece's sound to its picture length
  and join everything in one concat filter, or the timeline drifts.

## 5. Render verification

### Every generated clip
- **ffprobe for 9:16.** Every video call sets 9:16 explicitly, even when the references (character sheets) are
  16:9: a model's default can be landscape. A 720p clip must measure 720×1280. Regenerate any clip that is not
  vertical; never crop a landscape clip, which costs resolution and framing.
- Then the Look, Read and Listen checks above: first second, people, gaze, hands, transcript, music.

### Every export: the pipeline's verify step
Run it on every version after every render, not only the version that changed.

| Check | Tool | Pass |
|---|---|---|
| Resolution | ffprobe | 1080×1920 |
| Frame rate | ffprobe | the plan's fps (the pipeline runs at 24) |
| Frame count | `ffprobe -count_frames` | exactly the plan's frame count |
| Black frames | `blackdetect=d=0.04:pix_th=0.10` | 0 |
| Loudness | `ebur128=peak=true` | about −18 LUFS integrated |
| True peak | `ebur128=peak=true` | under −1 dBTP |
| Words | faster-whisper large-v3 diff | transcript = script, end card heard |
| Voices | section 4 | same voice per person |
| Copies | MD5 | every copy matches |

A verify report, one line per version (neutral labels):
```
ad 1.1: 1080×1920, 24 fps, 1212 frames (plan 1212) · black 0 · −17.9 LUFS · TP −4.4 dBTP · diff: "seven" → "7"
```

The master stage is a loop of its own: set the gain to the target, hold the peaks with a 4× oversampled limiter,
encode, then measure again after the AAC encode. Repeat, up to four passes, until the result is within 0.15 LU of
the target and the true peak is at or under the limit (the pipeline aims at −17.8 LUFS and −2 dBTP).

**On a fail:** fix the stage that caused it (cut list, captions, mix, master), re-render every version that shares
the changed part, and run verify on all of them again. Keep the verify report next to the exports.

### Copies and checksums
- Keep one combined folder with the newest export of every video. The concept folders only link to it, and old
  versions go into the concept's `old/` folder ([output folders](https://github.com/Radakunddev/Radakund-hitrate-Meta-Ads-Rules/blob/main/content/rules/output-folders.md)).
- On every re-export, replace the file there and on the backup disk, and check the backup by MD5.
  Matching checksums are the pass.
- Before changing a build for a fix, keep a copy of the build as delivered, so the delivered version can be rebuilt.

## 6. Model test loop

- **When:** a new model appears, and every few weeks for the shortlist: models change monthly.
- **Do:** same frame, same line, one take per model. Score each take on the eight criteria. Then decide.

| # | Criterion | What to look for |
|---|---|---|
| 1 | Lip sync | p, b and m sounds; close-ups show it first |
| 2 | Same face | takes reference pictures? keeps the person across 20 clips? |
| 3 | Physics | hands, sitting down, objects that appear from nowhere |
| 4 | Length | seconds per generation decide how the script is split |
| 5 | Native 9:16 | cropping a wide clip costs resolution and framing |
| 6 | Sound | does it speak? can its voice be kept, or replaced? |
| 7 | Cost × retakes | price per second times the takes you will need; queue time sets your day |
| 8 | Filters | logos, real people, children: some models refuse; know before you write |

- **Pass:** the new model beats the current pick on the criteria that matter for the shot type.
- **Fail:** keep the current pick and test again later. A test can retire a model too: one was dropped when another
  did better at the same price.
- Generation is one swappable step. The edit, the checks and the delivery stay the same whichever model wins.

## 7. Generation hygiene

- **One take per still or clip** (count = 1). Look before you queue more.
- **Estimate credits before a batch.**
- **After a timeout, check the job list** (pending and recent) before retrying. Timed-out calls are sometimes
  queued and sometimes not, and a blind retry pays twice.
- **File outputs into a project folder as they are made** (on Lumen Brain, its project folders), and keep the job
  ids next to the clip names.
- **Never chain references.** Each image-to-image pass warps the face, hands and room a little more; after three or
  four passes the result was visibly warped. Make every new picture in one pass from the character sheet or the
  approved frame, never from an output of an output. Keep a written description of each recurring person and
  repeat it in every prompt.
- **Sheets are references, never the first frame.** Attach at least two pictures and say the sheet never appears.
- **Keep speaking clips short** (about 5–10 s). In one long take, music crept in partway and the last line came out
  with the mouth closed. Fix a bad line with a short clip of just that beat.
- **9:16 on every call**, checked with ffprobe on arrival (section 5).

## 8. Delivery and learning loop

Ship → notes from the client or reviewer → fix and re-check → re-export → the lesson becomes a rule in the skill.

### Notes to fixes
- Gather every note on an item into one list. Turn each into one concrete change: a number in the cut list, a line
  of copy, a regenerated shot, a gain.
- Re-run the loops the fix touches: a frame sheet at the changed cut, the transcript, the sound, then the full
  verify on every version.
- Re-export every version that shares the change, replace the files everywhere and check the checksums.

### The lesson becomes a rule
- For each note ask: could this happen again? If yes, write it into the skill that caused it, not only into the
  video.
- Write it as three parts: the rule; why, in one clause (what went wrong, who said it, when); how to apply it.
- Put the rule into the newest copy of the skill and rebuild the other copies from it.
- A correction about how the team works is a rule too. Check the files before describing a workflow: one write-up
  called most edits code-only, and the files showed most renders run in Resolve or After Effects.

### Fix uploaded docs in place
- Once a doc is uploaded and someone has commented on it, fix it in the shared doc itself, not by uploading a new
  copy.

### A reviewer's silent rewrites
Some reviewers do not comment on your version. They copy the doc, write their changes straight into the copy and
leave only a few comments, since many would clutter it. They may rewrite only part of the batch and ask you to apply
the lessons to the rest.
- Compare the reviewer's unmarked text line by line with your own. The comments are only the notes; most of the
  learning is in the silent rewrites.
- Marks from the client in another colour may be in the same doc. Handle them separately.
- Measure what changed (for example, the average words per on-screen line before and after) and write the pattern
  down as rules with their why.
- Build the next version on the reviewer's copy: their part stays as they wrote it, and your changes in the rest
  are marked in a light colour.

### Before the next batch
- Re-read the latest lessons in the brand guide before writing the first item, and again before delivery.
  Repeated mistakes must not reach the client.
- Search the new work for wording that was banned last time.
- Load the companion page a task needs before the first prompt, not after the first bad result.

## Tools

| Tool | Repository | Used for |
|---|---|---|
| FFmpeg / ffprobe | github.com/FFmpeg/FFmpeg | frames, size, fps, frame count, black frames, loudness, every file check |
| faster-whisper | github.com/SYSTRAN/faster-whisper | transcripts of every clip and export, word times, voice-activity detection |
| earshot | github.com/Leonxlnx/earshot | choosing, trimming, reviewing and A/B-ing sound |
| Resemblyzer | github.com/resemble-ai/Resemblyzer | voice prints across a person's clips |
| Demucs | github.com/facebookresearch/demucs | voice and background split, as a check |
| Real SFX | github.com/Clipwing/skills | real recorded effects from the own library |
| Openverse | github.com/WordPress/openverse | openly licensed effects when the library has none |

Generation runs on the Lumen Brain hub or direct model APIs; the loops above stay the same either way.

## Companion pages

- “AI video production”: the models and the generation steps these loops check.
- “UGC prompts”: the prompt rules behind the Look checks for phone-style footage.
- “Edit and sound”: the code-built edit, captions, mix and master that verify measures.
- “Ad concepts and hooks”: the scripts that the transcripts are compared with.
- “3D reels in Blender”: its own QA steps run these loops too.
