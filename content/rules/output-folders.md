---
title: Output folders
order: 14
summary: All finished videos in one folder, a tidy folder for each concept, and no file stored twice.
---

Every project looks the same, so anyone can find a video or a source file without asking.

```text
Brand - Batch 3/
├── all-exports/            the newest version of every video, nothing else
│   ├── Batch3 Concept1.1 Brand.mp4
│   ├── Batch3 Concept1.2 Brand.mp4
│   └── Batch3 Concept2.1 Brand.mp4
├── concept-1/
│   ├── script.md
│   ├── state.json
│   ├── sheets/             characters
│   ├── frames/             starting frames and places
│   ├── clips/              generated clips, the picked ones marked
│   ├── voice/
│   ├── edit/               the editing project, new renders wait here for the check
│   ├── export/             links to this concept's videos in all-exports/
│   └── old/                replaced versions: v1, v2
├── concept-2/
├── brand.md                facts, offer, banned words, logo, fonts
└── status.md               one line for each concept
```

## The rules

1. **The real file lives in `all-exports/`.** That is where people look first: every finished video, one list, no subfolders.
2. **`concept-N/export/` holds links, not copies.** You see the concept's videos next to its sources, and the disk stores each video once.
3. **One name for each video,** the same everywhere: `<Batch> Concept<N>.<hook> <Brand>.mp4`. No "final", no "new", no version number. Sorted by name, the list is already in concept order.
4. **New renders go to `edit/` first.** Never render straight into `export/`: a program can write through the link and overwrite a delivered video.
5. **After the check, move the file; do not copy it.** If an older version is there, move that to the concept's `old/` first, with `v1`, `v2` at the end of its name.
6. **Send and upload from `all-exports/`.** A link sent on its own opens nothing.
7. When the batch is approved, ask before deleting anything from `old/` or `clips/`.

## Making the link

Use a relative link, so it still works when the whole project folder is moved.

Mac and Linux, from inside `concept-1/export/`:

    ln -s "../../all-exports/Batch3 Concept1.1 Brand.mp4" .

Windows, in PowerShell, from inside `concept-1\export\` (a hard link: same disk, no administrator rights; make it again whenever the video is replaced):

    New-Item -ItemType HardLink -Path "Batch3 Concept1.1 Brand.mp4" -Target "..\..\all-exports\Batch3 Concept1.1 Brand.mp4"

**No links on this disk?** Many USB drives (exFAT) and cloud folders do not keep them. Then leave `export/` out and do not copy: the concept number in the file name already groups the videos.

## Check

- Every video in the plan is in `all-exports/` once, and nothing else is.
- Every link opens.
- No `.mp4` in a concept's `export/` is a second real copy.
