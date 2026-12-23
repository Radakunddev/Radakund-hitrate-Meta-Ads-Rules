---
title: Animated video
order: 2
summary: Cartoons, puppets, miniatures and 3D: the pictures set the look, and the clips only move it.
---

## Script and four hooks
Model: Claude
From: The concept type and the brand's facts
You get: One body, four hooks, one end card

Pick the look first from the [animation styles](/animation), because the script has to use it. Cartoons run on dialogue: every line belongs to a character on screen. A 30 second clip holds about 80 words, so split a longer body where the scene changes.

## Element frames: the characters
Model: GPT Image 2.6 Sunburst, 1K
From: The approved script and the style page
You get: One sheet for each main character

This is the first thing you generate for animation. Make each sheet from nothing, with no picture attached. If something is wrong, write a sharper prompt and start again; never edit the last output. Put no lettering on caps or shirts, because the video model redraws it as nonsense.

For photoreal miniatures use GPT Image 2 instead.

```
Character model sheet for an original character, in this look: [the look block from the style page].
Plain light background. The character: [name], [age, job], [build], [one feature you recognise across a room], [plain clothes and props, no lettering].
Top row: full-body turnaround: front, three-quarter, side, back.
Middle row: seven expression heads: neutral, blink, smug grin, joy, shock, angry, hurt.
Bottom row: hand studies: open palm, fist, pointing finger, [the props this character holds].
Identical design and proportions in every view. No text, no labels. Not based on any existing character or real person.
```

## Element frames: the places
Model: The same picture model as the characters
From: The style page
You get: One empty 9:16 picture for each place

No people in it, no writing on signs or screens. It keeps the street or the office the same in every shot.

## Hook starting frames
Model: The same picture model as the characters
From: Each character's own sheet, one per character
You get: One 9:16 frame per hook

Show the first moment of the action, not its end, and leave room for what will move. Use a side view: the event on one side, the people watching it on the other.

```
A single vertical animation frame, 9:16, in this look: [the look block from the style page].
[Name] is the character from the reference sheet, drawn exactly as on it: [five signature features].
SIDE VIEW. [The event, only just starting] on the LEFT. [Who watches] on the RIGHT, turned to it. Nobody looks at the camera. [Place, plain daylight].
Faces in the upper middle, plain sky or wall in the top eighth, a calm lower third. No text anywhere.
```

## Approve the pictures
Model: Your own eyes
From: Every sheet, place and starting frame
You get: A yes before any video is paid for

Check the hands, and check that the silhouette does not remind you of a famous character.

## The body, before the hooks
Model: Happy Wan, 9:16, 720p
From: The character and place frames, attached as references
You get: One clip of up to 30 seconds with every voice in it

The body has no starting frame. It comes first because it sets the voices. Cut a few clean seconds of each voice from it for the next step. If a single shot is wrong, make only that shot again.

```
Vertical 9:16 animation in this look: [the look block from the style page].
The first reference picture is [Name] ([signature features]). The second is [Name 2]. The third is the place: [one line]. Everyone keeps the exact design of the reference in every shot.
CUT 1 ([place, framing, who is where]): [action]. [Name] says: "[line]"
CUT 2 ([framing]): [Name 2] answers: "[line]"
One speaker at a time, in this order, word for word. Each mouth matches its own words.
Audio: dry production sound only, like the raw effects and dialogue track of a cartoon before any music is added. Only these sounds: [list], and the lines. No background music and no score at any moment. No narrator, no subtitles, no lettering anywhere.
```

## The four hooks
Model: Happy Wan, 9:16, 720p
From: Each hook's starting frame and the voice samples
You get: Four clips of about 6 seconds

Ask for a camera that holds still and for movement that goes on while the line is spoken. Otherwise the action is over before the words start.

```
Vertical 9:16 animation in exactly the look of the starting frame. [Beat 1: the action starts]. [Beat 2: it goes on behind the speaker]. The camera holds this wide side view for the whole clip and does not push in.
[Name] says: "[line]" The mouth matches the words. The attached audio is a voice reference only: match its timbre, never repeat its words.
Audio: dry production sound only: [sounds], and the line. No background music at any moment. No subtitles, no lettering.
```

## Narrator, if there is one
Model: ElevenLabs v4
From: The approved script
You get: One warm, clear voice for the whole video

With a narrator, change the order: record the voice first, then make silent clips to its length. The narrator never whispers. If the product speaks, use ElevenLabs v3.

## Edit
Model: Any editor: DaVinci Resolve, After Effects, Premiere Pro or code
From: Clips, voices and the brand's real logo
You get: Four finished versions with captions and an end card

Any program works, and so does plain code with ffmpeg or Remotion: ask Claude to write the edit for the one you have. Level the hooks to the body, because they often come back quieter. Close the silent gaps. Phone screens, "a week later" cards and the end card are made here. Mark the heads by hand: face detection does not see cartoons or puppets.

## Music
Model: ElevenLabs Music v2.5, or a licensed track
From: The finished cut
You get: A quiet instrumental bed in the mood of the film

Comic for an old cartoon, a sad solo piano for a drama. Never a big orchestra.

## Check and export
Model: faster-whisper, earshot and ffprobe
From: Every export
You get: 1080×1920 files that match the plan

Compare the transcript with the script word by word. Check that props and clothes stay the same from shot to shot, and that no lettering slipped in.
