---
title: Live action video
order: 1
summary: People who look filmed on a phone: skits, podcasts, talking heads, day-in-my-life.
---

## Script and four hooks
Model: Claude
From: The concept type and the brand's facts
You get: One body, four hooks, one end card

Pick a [concept type](/concepts) and copy its prompt. Count the words before anything is generated: people say about 2.5 to 3 words a second. Read every line aloud.

## Character images
Model: SOUL 2
From: The approved script
You get: One 16:9 sheet for each person who comes back

This is the first thing you generate for live action. The sheet holds the face, body and outfit for every picture and clip after it. Make two, pick one. It is a reference and never the first frame of a clip.

```
Character reference sheet, photographic, on a plain pure white seamless background.
Left part: four full-body views of the same person standing straight with arms relaxed at the sides: front, three-quarter, left side profile, back. Right part: one large head-and-shoulders close-up of the same face looking into the camera.
Exactly the same complete outfit and hair in every view, including the close-up. Soft, even studio light, natural skin texture, real proportions, slightly uneven teeth.
Plain clothes with no printing. No text, no labels, no logos, no props.
The person: [age, job, build, hair, face marks, outfit down to the shoes].
```

## Element frames, for a fixed place
Model: GPT Image 2
From: The character image
You get: One 9:16 picture of the person in the place

Make one when the camera stays put: a talking head at a desk, each podcast speaker at a microphone, a driver in a cab. Every clip of that setup starts from it. For a small change, such as the same desk at night, use Nano Banana Pro on the original once.

Skip this step for scenes that move through places, such as a walk-around or a day in someone's life. There the video model builds the place from the prompt.

```
Vertical 9:16 photo, one frame from a raw phone video. [Name] is the person on the reference sheet: the same face, hair and clothes.
[Name] sits at [place, five real used objects]. The picture is taken by their own phone, propped on the desk in front of them: the phone is the camera and is NOT in the picture. NO phone, NO tripod, NO outstretched arm, NOT a selfie.
26 mm phone lens, deep focus. The top of the head is at about 30% from the top edge, waist up.
Raw, unflattering real-room light: cool daylight from a side window on one side of the face, a warm desk lamp on the other, the window clipping to white, slightly underexposed, sensor noise in the shadows. No golden hour.
Real skin, flyaway hair. Screens and papers are blank. NOT stock photo. NOT polished. NO text, NO logos.
```

## Approve the pictures
Model: Your own eyes
From: Every sheet and frame
You get: A yes before any video is paid for

Open each one at full size. Check hands, teeth, clothes, extra people and stray lettering. A mistake in the picture comes back in every clip. Fix it with a sharper prompt from the start, never by editing the last output again.

## Clips
Model: Omni Flash 1.2 or Happy Wan, by shot
From: The approved pictures, attached as references
You get: 9:16 clips, one take each

| What is in the shot | Model |
|---|---|
| One person talks straight to the lens, close up | Gemini Omni Flash 1.2 or Happy Wan: both are good, Omni is a little better |
| People talk in a scene: skit, podcast, car, walk-around | Happy Wan |
| Nobody talks: a reaction, an action, b-roll | Happy Wan |
| Several shots in one clip, or a designed camera move | Happy Wan |

- Make one test clip first, then the rest.
- Keep a speaking clip at 5 to 10 seconds. Omni gets one line per clip.
- Attach at least two pictures. With only one, the clip may open on the white sheet.
- Write "vertical 9:16" in the prompt and set it in the settings too.
- No music and no writing in the clip. Both are added in the edit.

```
Vertical 9:16 video. One continuous take, no cuts, [N] seconds. Handheld phone camera with slight natural movement.
The first reference picture is [the shot: keep the framing, room and light]. The second is [Name]'s character sheet: keep the face, hair and clothes. It is never shown as a picture and its white background never appears.
Exactly [N] people in frame. Plain daylight, no golden hour. Nobody looks at the camera.
[Name]'s voice: [age, timbre, pace], natural and conversational.
[0-1s] [a small physical action].
[1-5s] [Name] says, word for word, once: "[line]"
[5-6s] [Name] listens, mouth closed, a small nod.
Sound: only the voice and quiet room tone. Absolutely no music. Screens and papers are blank. No text, no captions, no logos.
```

## Voices
Model: The clip's own voice, or ElevenLabs
From: The clips
You get: One voice per person all the way through

- **On camera:** keep the voice the video model made. If it drifts between clips, run all of that person's clips through the ElevenLabs voice changer. Never mix the two.
- **A narrator nobody sees:** ElevenLabs v4. Record the narration first and make the silent clips to its length.
- **The product speaking:** ElevenLabs v3, all lines in one take, then cut apart.

## Edit
Model: Any editor: DaVinci Resolve, After Effects, Premiere Pro or code
From: Clips, voices and the brand's real logo
You get: Four finished versions with captions and an end card

Any program works, and so does plain code with ffmpeg or Remotion: ask Claude to write the edit for the one you have. We mostly use Resolve for live action and After Effects when the text does the work. Start each hook on its first spoken word, close the silent gaps, and keep captions off faces. Phone screens, messages and the end card are made here, never generated. Pick the look from the [editing styles](/editing).

## Music
Model: ElevenLabs Music v2.5, or a licensed track
From: The finished cut
You get: A quiet instrumental bed

Keep it about 18 LU under the speech, a little louder on the end card. Ask who holds the rights before a known track goes into a paid ad.

## Check and export
Model: faster-whisper, earshot and ffprobe
From: Every export
You get: 1080×1920 files that match the plan

Compare the transcript with the script word by word. Look for black frames, words cut in half and text over a face. Aim for −18 LUFS with peaks under −1 dB.
