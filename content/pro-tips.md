---
title: Pro tips
summary: Extras, not rules. Some need a second machine or a special setup, so take only what fits you.
---

### Copy a style from Pinterest or YouTube

Found a video whose style you love? Send Claude the link and ask for your video in exactly that style. One to three videos in the same style work better than a long description.

- If Claude cannot open the link, send a screen recording or a few screenshots of it.
- Take the style, not the content: no faces, characters, logos, footage or music from the reference.

```
Make my video in exactly the same style as this reference.

REFERENCE: [Pinterest or YouTube link, one to three of them]
MY VIDEO: [what it is about, or the script]
WHAT I LIKE IN IT: [optional: the light, the pace, the captions]

1. Open the reference and look at it before you write anything: the first second, one frame from every shot, and the frames around the cuts. If you cannot open it, say so and ask me for a screen recording. Never guess the style from the title.
2. Write down what you see, in measurable words: light and its direction, colours with hex codes, lens and camera height, camera movement, framing, materials and texture, how things move, the length of each shot, the kind of cuts, the font, size and place of the text, and the sound.
3. Tell me in one line what makes this style recognisable. Name the technique, and say which picture model, video model or editing program can make it.
4. Write every prompt from that description. Make one test picture or one short shot first, and put it beside a frame of the reference. List the differences and fix them. Show me both and wait for my yes before you make the rest.
5. Make the whole video in the same style, 1080×1920, and compare it with the reference again at the end.

Copy only the style. Do not reuse the reference's people, characters, logos, footage, music or words.
```

### Run it on two computers

Split the batch by concept: concepts 1 to 3 on one, 4 to 6 on the other. Both can edit and render at the same time, which is the one thing a single computer has to do in turns.

- A concept lives on one computer from start to finish. Two agents never work in the same concept folder.
- Both start from the same brand.md and approved scripts.
- Finished files meet in one shared folder. Compare the copies by checksum before you delete anything.
- Both spend from the same credits, so give each its own budget.

### Leave it running and message it from anywhere

Leave the computer on with the agent's session open, and send it notes from your phone: approve a picture, ask for a fix, get a new export. In Claude Code this is called Remote Control.

- Turn off sleep, plug it in, and check the connection before you leave.
- Agree on what it may do without you: fixes and exports yes, spending more than the approved amount no.
- Ask it to send the frames or the export back, so you can judge it on the phone.

### Use a server that is always on

A small server can wait for clips, transcribe, check files and cut with code day and night, and you message it the same way.

- DaVinci Resolve and After Effects need a computer with a desktop. On a server, edit with code (Remotion, FFmpeg).
- Keep keys in the server's own settings, never in a prompt or in the project folder. Do not open the agent to the internet without a sign-in.
