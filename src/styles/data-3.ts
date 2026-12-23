import type { BuiltStyle } from "./types";

/** Styles 18 to 25. Frames are at 30 fps, counted from the moment a word is spoken. */
export const STYLES_3: readonly BuiltStyle[] = [
  {
    id: "comic-page",
    name: "Comic Page",
    tagline: "Printed comic panels, words in boxes, bubbles and bursts, and you are drawn as well.",
    theme: "Paper & print",
    placement: "Full frame",
    bestFor: ["Humour", "Reactions", "Pop culture", "Gaming"],
    fonts: ["Bangers"],
    palette: ["#ffe14a", "#ff9f1a", "#19a7ff", "#ff5a8a", "#ff3b2f", "#8ee04a", "#0b0a10"],
    grade: { exposure: 0.35, contrast: 1.18, saturation: 1.3, temperature: 0.02, tint: 0 },
    builds:
      "The camera crosses one printed comic page over four panels. In the first the halftone speaker stands with the opening word and a caption strip; in the second a word jumps out of two star bursts; in the third a word stands before four differently coloured prints of the speaker; into the fourth fall five slanted panels, one letter of the main word in each, with a speech bubble below. At the end the dots grow and the drawing becomes the real footage.",
    material:
      "Flat printing ink: black outline (#0b0a10), cream paper (#fbf4e2), dotted or rayed grounds. Letter faces red #ff3b2f, white, yellow #ffe02e → #ff9f1a, blue #35c8ff → #1577ff, green #c8f542 → #4cc02e, with sides in the colour's dark partner.",
    type: "Bangers capitals, extruded with a black ink outline, depth 34–61% of the height. Each letter tilts differently (up to 9.7°) and sits up to 10% higher or lower.",
    light:
      "None, and no shadows: flat print colours. Letter sides are two-tone as if lit from the upper left.",
    camera:
      "Four framings joined by three fast 6-frame moves, inOutCubic. Side angle about −6° → 9° → −8° → 7° → 0°, scale 105 → 129 → 112 → 104 → 100%. It creeps in and relaxes its angle on each framing and never jumps.",
    speaker:
      "A three-colour print from the live footage: dark patches (#12224f) and red dots (#ff5a4a) on a pale ground (#ffe9d2), a 16–21 px dot grid and a 7–10 px black outline.",
    motion: [
      "Letters pop from zero on a spring (4.2 Hz, damping 17.3): up in 1.8 frames, 16% overshoot, still by 6.5. They start 1.5 frames early, 0.6–0.9 frame apart.",
      "Caption strips pop slightly faster (4.7 Hz, damping 19.4), 1.5 frames early.",
      "Star bursts grow behind the word (3.7 Hz, damping 15.3), then tremble every 2 frames by ±2.5% and 3.4°.",
      "The four prints hop one after another, 1.5 frames apart, by 2%.",
      "The five panels fall 752 px in 3.2 frames, outCubic, 2 frames early, 1.1 frames apart, and the letters pop out of them.",
      "The speech bubble pops 1.5 frames early on the letters' spring.",
    ],
    exit: "The panels fly 900 px up and towards the camera in 5.5 frames and the bubble shrinks away, while 46 px dots grow from the centre over 7.2 frames and the real footage comes through them.",
    titles:
      "Words slide in behind the speaker on slanted printed panels, alternately left and right, 1300 px in 3.4 frames, outCubic, 3 frames early. List panels stay stacked. The cut takes them.",
    captions:
      "A speech bubble (#fffdf4) with a 9 px dark outline, an offset print shadow and blue dots, its tail pointing at the speaker's mouth. Bangers 108 px. It springs up from 30% (3.6 Hz, damping 10). The spoken word jumps 16%, keywords red. Up to 5 words on 2 lines.",
    ae: "Build the whole page in one large comp from 3D layers and let a null carry the camera (Zoom 1700) panel to panel with 6-frame eases. Put Cartoon on the cut-out speaker and CC Ball Action on a grid of about 17 px for dots. Extrude the letters and use a damped spring expression on Scale (4.2 Hz, damping 17).",
    resolve:
      "In Fusion the panels are ImagePlane3Ds in a Merge3D with a Camera3D moving on 6-frame keys; letters are Text3D with a depth of a third to a half of their height. Cut the speaker out with Magic Mask, use ResolveFX Abstraction, and multiply a dot grid over it.",
    code: "One large SVG or HTML page moved by a CSS 3D camera. Letters as stacked offset copies with a thick stroke. The speaker goes through a shader: posterise, halftone by luma, outline from the matte. Dot radius drives the final transition.",
  },
  {
    id: "nineties-game",
    name: "Nineties Game",
    tagline: "A low-resolution 3D stage with spinning letters, like booting an old console game.",
    theme: "Eras & worlds",
    placement: "Full frame",
    bestFor: ["Gaming", "Nostalgia", "Humour", "Pop culture"],
    fonts: ["Exo", "Kanit", "Press Start 2P"],
    palette: ["#ffb020", "#e8431c", "#6fe0ff", "#1a5fd8", "#49e06a", "#ff5fa0", "#38f0d0"],
    grade: { exposure: 0, contrast: 1.05, saturation: 1.1, temperature: 0.1, tint: 0.02 },
    builds:
      "The speaker stands as a flat cut-out on a turning checkered disc among three rough 3D levels: desert sunset, island, city at night, each a 120° slice. Every new phrase the camera swings round to the next level and the old words leave with the turn. Rear lines stand behind the speaker, front lines before.",
    material:
      "Rendered at 360×640 and enlarged without smoothing; vertices snap to a grid, textures swim, colour has 31 steps per channel with dithering. Letters have vertical gradients: gold #fff6b0 → #ffb020 → #e8431c, ice #ffffff → #6fe0ff → #1a5fd8, green #f6ff8a → #49e06a → #0e8f7a, with dark sides. Disc #f2efe2 / #d8342a, sand #e6ad62, sea #2297ba, road #151a2e with a turquoise grid.",
    type: "Exo Black Italic with Kanit Black for the second level. Few polygons, a single bevel, depth about a third of the height.",
    light:
      "White sun (2.6), always 40° left of the camera and above, and white ambient (1.15). No cast shadows, only a 35% black blob under the speaker.",
    camera:
      "Orbits the speaker about 249° in all: slow drift, then two fast 112° swings of 7.5 frames each, inOutCubic, backing off 22% in the middle of each. It comes down from 160 px to 10 px.",
    speaker: "A flat cut-out on the disc that always faces the camera.",
    motion: [
      "Main words spin in from the camera's side, −264° to square on, growing from zero, on a spring (2.6 Hz, damping 9): there in 3.8 frames, 18% overshoot, still by 13. 2 frames early, 0.7 frame apart.",
      "Front lines come up about 550 px before the speaker, standing up from −92° on the same spring, 1 frame early.",
      "Small rear lines drop about 770 px in 6 frames, outBack with 5% overshoot, righting from a ±29° tilt.",
      "At rest letters rock ±8° and float ±7 px; the disc turns 2.9° a frame.",
    ],
    exit: "None in the hook, a hard cut. Letters of the short titles turn 86° and shrink to nothing in 3 frames.",
    titles:
      "Letters spin in behind the speaker from −264° on the same spring, 1.5 frames early, 0.6 frame apart. A list shows one word at a time: gold, ice, green. The closing title stacks up and stays.",
    captions:
      "An old RPG text box, 852×214 px, blue gradient (#3a4ec4 → #0e1254), pale frame, on a 3 px pixel grid. Press Start 2P 48 px in white, keyword #ffd84a, typed at 0.7 frame a letter, with an arrow blinking every 5 frames. Up to 6 words on 2 lines.",
    ae: "Work in a 360×640 comp, enlarge it 300% as a Draft quality layer, and add Posterize at 31. Letters are extruded text; the cut-out speaker is a 3D layer set to Auto-Orient towards the camera. A centred null orbits the camera, no motion blur.",
    resolve:
      "In Fusion letters are Text3D, the speaker an ImagePlane3D, and a centred Transform3D orbits the camera. Render the Renderer3D at 360×640 and enlarge with Resize set to Nearest Neighbor. CustomTool for colour steps: min(floor(r1*31), 30)/30, the same for green and blue.",
    code: "Three.js rendered to a 360×640 target with NearestFilter, no antialiasing. Snap clip-space positions to the pixel grid in the vertex shader, skip perspective correction on UVs, and quantise to 5 bits per channel with a Bayer dither. The speaker is a billboard with a VideoTexture.",
  },
  {
    id: "tiny-planet",
    name: "Tiny Planet",
    tagline: "Words orbit you on a ring among planets: they arrive in front and vanish behind.",
    theme: "Space & light",
    placement: "Around you",
    bestFor: ["Travel", "Kids", "Explainers", "Storytelling"],
    fonts: ["Rubik"],
    palette: ["#1d1645", "#462d82", "#8b4db1", "#ffd23f", "#3ce0d0", "#ff6b8b", "#ff9a3c"],
    grade: {
      exposure: 0.12,
      contrast: 1.08,
      saturation: 1.08,
      temperature: -0.15,
      tint: 0.25,
      wash: "#3a1f9e at 10%",
    },
    builds:
      "Flat drawn space replaces the room: nested purple circles, stars and four distant planets. Words orbit the speaker on a tilted ring, passing before the chest and behind the head, and the ring brings the next one forward each time. The main word is five small planets over the head, a letter on each. At the end coloured rings open out of the speaker with the room inside them.",
    material:
      "Flat vector colours, no gradients. Background circles #1d1645, #302265, #462d82, #653c9e, #8b4db1, orbit lines #8f7bff. Word faces white, #ffd23f, #3ce0d0, #ff6b8b, #ff9a3c with darker sides. Planets #ff6b6b, #3ad6c5, #ffc93c, #8b6bff, #4aa8ff with bands, spots, rings, craters or ice caps.",
    type: "Rubik Black capitals, extruded in flat colours, depth 43–49% of height. In front, large words are about 164 px and small ones 119 px.",
    light:
      "None, and no cast shadows. Planets get two-step drawn shading as if lit from the upper left.",
    camera: "Locked. Only the ring and planets move.",
    speaker:
      "Cut out, in the original footage. Half the ring runs in front and half behind; planets come from behind the head.",
    motion: [
      "For each new stop the ring turns 90–114° in 6 frames, inOutCubic, starting 4 frames early. Words come from the right and leave to the left. Two words less than 8 frames apart share a stop.",
      "The ring has a 475 px radius, tilts 11.5° and climbs 150 px a turn, so old words vanish higher up behind the head.",
      "The first word is already in front on frame 0.",
      "The five planets come from behind the head in 7 frames, outBack with 4.5% overshoot, 3 frames early, 0.9 frame apart, growing from 30% on a 220 px arc.",
      "Letters on the planets turn to face you from 183° in the same 7 frames, then rock ±9°.",
    ],
    exit: "Ring letters and planets shrink away in 4.5 frames. A circle opens from the speaker in 6.4 frames, accelerating, edged with orange, yellow and turquoise rings (48–54 px), and inside it is the room.",
    titles:
      "The same ring in the real room, opening from behind the neck in 5 frames, 40% to full radius, 8 frames early. It shrinks away in 4.5 frames; the closing title stays.",
    captions:
      "The rim of a large purple planet (#5b3bd6) with craters and tiny trees; words stand on its horizon. Rubik Black 82 px, white, keyword #ffd23f. For each group the planet turns 36° in 7 frames, inOutCubic, and letters spring up (3.4 Hz, damping 9). Up to 3 words, 1 line.",
    ae: "Put the text on a circular mask (Path Options), turn it with First Margin keys, and use two copies: one behind the cut-out speaker, one in front. A planet is CC Sphere on a banded layer with flat light. The background circles and opening rings are plain shape layers.",
    resolve:
      "In Fusion the Circle layout on Text3D's Layout tab makes the ring; key its Rotation. One copy goes behind the Magic Mask cut-out, one in front. A planet is a Shape3D sphere with lighting off. The opening circle is an Ellipse mask with three coloured rings.",
    code: "Three.js letters placed on a tilted ring in one group; render twice with a clipping plane at the speaker's depth, behind and in front of the matte. MeshBasicMaterial throughout. Key the ring angle per stop, and draw the opening rings in SVG.",
  },
  {
    id: "point-cloud",
    name: "Point Cloud",
    tagline: "Thousands of points of light gather into words, and then into you.",
    theme: "Space & light",
    placement: "Full frame",
    bestFor: ["AI", "Tech", "Data", "Software"],
    fonts: ["Archivo Expanded"],
    palette: ["#0d192f", "#19304d", "#3df2ff", "#ff3fd0", "#ffe84a", "#5dff9b", "#00a8ff"],
    grade: { exposure: -0.1, contrast: 1.25, saturation: 1.1, temperature: -0.18, tint: 0.1 },
    builds:
      "The live footage becomes a 3D scan: 216×384 points of light draw the speaker in deep blue space with a grid of crosses. Words condense out of about 45,000 loose specks, a page per phrase. On a change the old word bursts and the same points form the next. At the end a scan line runs down and every point lands on its pixel, leaving the real footage.",
    material:
      "Self-lit points of 3.4–5.6 px, those behind at 42% brightness. Large words white with blue depth (#00a8ff), small lines #7df6ff, the main word a colour per letter: #3df2ff, #ff3fd0, #ffe84a, #5dff9b, #ffffff. Ground #0d192f → #19304d with crosses every 90 px. The speaker is blue-toned (#19598b, #3fcef9, #f9ffff) with a pink rim (#ff59ce).",
    type: "Archivo Expanded Black capitals built from points. Large letters 84 px deep, small lines 34 px. 60% of the points sit on the front face, the rest scatter through the depth.",
    light: "None: the points glow, with light bloom (0.35 above 0.6 brightness).",
    camera:
      "Sways slowly round the cloud in a sine: −11.4° → 17.2° at frame 44 → 0°, tipping ±2.9°, moving in 4% over the first 60 frames.",
    speaker: "A point cloud with relief depth, moving with the live footage.",
    motion: [
      "Each point flies to its place in 3.4 frames, outCubic, from a scatter of ±260 px and ±340 px in depth. They start 4.6–3.1 frames early in random order.",
      "A new page's first word starts 1.4 frames later so the old one can scatter.",
      "Page change: the old word bursts 4.1 frames early in 1.4 frames, then the points travel to the new word in 2.6 and gather exactly on it.",
      "At rest word points shimmer 0.7 px; 1.5% of the speaker's points jump 35 px sideways every 3 frames.",
      "A band of light runs down the speaker in 34 frames, restarting every 42.5.",
    ],
    exit: "A scan line runs down the picture in 7.5 frames at an even speed and behind it every point becomes its own pixel. Word points scatter in 4 frames and the sharp picture fades in over the last ones.",
    titles:
      "The wall behind the speaker darkens in 6 frames (#01040a, 78%) and the same points form the words. They scatter 3 frames before the cut; the closing title stays.",
    captions:
      "Words of 4.5 px points on a 5.6 px grid, screened over the picture. Base #3df2ff, 28% of points white, keywords in the accent colours. Points fly in 50–260 px over 4.6 frames, outCubic, 3–5.5 frames early. Archivo Expanded Black, 65–80 px. Up to 3 words, 1 line.",
    ae: "Built in: CC Ball Action on the text and the speaker on a grid of about 5 px, Scatter to zero in 3–4 frames, outCubic, with Glow on top. Trapcode Form looks better: a text or layer based grid with Dispersion keyed. Sway the camera about ±15°, Zoom 1500.",
    resolve:
      "In Fusion pImageEmitter breaks the text and the cut-out speaker into points, pTurbulence scatters them, and pRender runs in 3D mode under a Camera3D. Reverse the scatter with TimeSpeed at −1 so dust gathers into words. SoftGlow at the end.",
    code: "Three.js Points with a shader: attributes for the source position, the target and a random delay, mixed by frame. Sample the text shape for targets. The speaker is a 216×384 grid that reads colour from a VideoTexture and depth from luma and the matte. Add bloom.",
  },
  {
    id: "stretch-type",
    name: "Stretch Type",
    tagline: "Each word stretches like rubber and squashes the ones before it. Nothing else moves.",
    theme: "Objects & type",
    placement: "Behind you",
    bestFor: ["High energy", "Statements", "Sport", "Any topic"],
    fonts: ["Anton"],
    palette: ["#0a0a0b", "#f3efe6", "#ff1f2d"],
    grade: { exposure: 0.02, contrast: 1.28, saturation: 0.12, temperature: 0, tint: 0 },
    builds:
      "The wall behind the speaker is one black poster that the letters always fill completely. The first word stretches 845 px tall on its own, then each new line arrives below and squashes the ones above. On the main word the wall turns red in a single frame.",
    material:
      "A flat poster with no depth or texture: black #0a0a0b, off-white #f3efe6, red #ff1f2d. The speaker is almost black and white.",
    type: "Anton capitals. Every line is exactly 1012 px wide and its height stretches freely. 34 px margin, 13 px between lines.",
    light: "No light and no shadow.",
    camera:
      "The title is still. Only the speaker's picture zooms out 5% over the first 30 frames, a fast start and a long slowdown.",
    speaker: "Cut out in front of the poster wall.",
    motion: [
      "A new line grows in 9 frames, outExpo, starting 1.5 frames early.",
      "Meanwhile the previous line gives up 72% of its height and older ones another 30% each time (45% for the main word), so the lines always fill the band from 60 to 905 px exactly.",
      "Letters follow each other 0.42 frame apart, so the edge of the line ripples while it stretches.",
      "A line's second word appears 2 frames before it is spoken.",
      "On the main word the wall switches to red in one frame, the word turns black and the other lines stay off-white. The word peaks at about 513 px.",
    ],
    exit: "Every line flattens to its own middle in 5 frames, inCubic; the red wall stays until the cut.",
    titles:
      "The same wall in black from 126 to 880 px, lines alternating off-white and red, flattening at the end. The closing title turns the wall red again and leaves on the cut.",
    captions:
      "An 800×178 px bar the text fills completely in both directions. It alternates per group: red bar with black type, off-white with red. A new group pushes the old one out from below in 5 frames, outBack, up to 2 frames early. Anton, up to 2 words, 1 line.",
    ae: "Turn the lines into shapes (Create Shapes from Text) and key vertical Scale per letter, 0.42 frame apart, 9 frames, ease 0.16, 1, 0.3, 1. Link line heights to sliders with an expression so they always add up to 845 px. Roto Brush the speaker over the wall, motion blur 216°.",
    resolve:
      "In Fusion each line is a Text+ and a Transform with Use Size and Aspect off, so Y Size can be keyed alone. The wall is a Background whose colour switches to red in one frame. Put the Magic Mask cut-out on top of the Merge chain.",
    code: "SVG glyph outlines scaled on y per letter. One function returns every line's height for a frame so the sum is constant, sampled at frame − letterIndex × 0.42. Flat rectangles for the wall, the speaker matte on top, sub-frame blending for motion blur.",
  },
  {
    id: "pencil-drawing",
    name: "Pencil Drawing",
    tagline: "A hand-drawn cartoon that trembles from frame to frame, with you in pencil too.",
    theme: "Paper & print",
    placement: "Full frame",
    bestFor: ["Personal", "Learning", "Explainers", "Storytelling"],
    fonts: ["Rubik"],
    palette: ["#f5f3ef", "#52525d", "#f16f59", "#ffb400", "#e2b983", "#ff7a86"],
    grade: { exposure: 0.5, contrast: 1, saturation: 0.35, temperature: 0.05, tint: 0 },
    builds:
      "The live footage turns into a pencil drawing on paper and a pencil draws the words over the speaker's head as shaded block letters, three pages in turn. Before a new page it rubs the old letters out, leaving a faint trace. At the end broad slanted strokes shade the picture in and the drawing becomes the real footage.",
    material:
      "Paper #f5f3ef, graphite #52525d, red chalk #f16f59. The pencil is yellow (#ffb400) with a wood tip, a dark point and a pink eraser. The main word's letters use five techniques: hatching, stippling, cross-hatching, solid graphite, red chalk.",
    type: "Rubik Black capitals as extruded blocks with empty faces and shaded sides, depth 60% of height (29% for small lines). Large words turn 19.5° left or right on alternate pages and tilt 9°.",
    light: "None: the density of the hatching makes the shading, darkest underneath.",
    camera:
      "The paper is still. Only the camera on the letters swings slowly, −4.3° → 7.6° at frame 48 and back near 0°.",
    speaker: "A live pencil drawing on the paper, with the letters above the head.",
    motion: [
      "Everything steps every 2 frames (15 drawings a second) and lines cycle through seven variants, which makes the drawing tremble.",
      "Words draw from left to right: large ones in 6 frames, small ones in 4, at an even speed, 3.5 frames early.",
      "The first word is already about 58% drawn on frame 0.",
      "Rubbing out starts 3.5 frames before the new page and fades old words to 8.5% in 3 frames.",
      "The pencil point follows the end of the line, moving up and down ±45% of the letter height, then slides 550 px aside a few frames after the word.",
      "The drawing of the speaker spreads from the centre over the first 8 frames, outCubic.",
    ],
    exit: "34 slanted strokes, each about 68 px wide, shade the picture in from alternating directions over 7.5 frames, leaving the real footage. The pencil leaves to the right.",
    titles:
      "Sheets of paper slap onto the wall behind the speaker in 3 frames (150% to 100%, outBack, a 14° turn), 6 frames early, held with tape (#e9d9a4). Words draw onto them. The cut takes them.",
    captions:
      "A torn sketch sheet with two bits of tape and hatched letters with two trembling outlines, redrawn every 3 frames. The sheet springs up 130 px from a 7° tilt (2.4 Hz, damping 9), stepped on twos. Keywords are red with a double underline. Rubik Black, 84 px, up to 3 words, 1 line.",
    ae: "Posterize Time at 15 on the comp and Turbulent Displace on the lines with Evolution jumping every 2 frames. Find Edges gives the speaker's outline; a slanted hatch texture shows through the dark parts with a luma matte. A 6-frame Linear Wipe draws the words; letters are extruded text.",
    resolve:
      "Use ResolveFX Pencil Sketch on the speaker and Stop Motion for the 15 fps step. In Fusion letters are Text3D and a BSpline mask's Write On draws them in 6 frames. Tremble with a FastNoise-driven Displace keyed to jump every 2 frames.",
    code: "Quantise time to 2 frames and seed the line jitter from the quantised frame. For the speaker, a shader with Sobel edges and hatching picked by luma bands. Draw words with rough SVG paths and a moving clip; reveal the final footage through a mask of 34 strokes.",
  },
  {
    id: "wireframe",
    name: "Wireframe",
    tagline: "White lines running through black space draw the letters, and draw you.",
    theme: "Space & light",
    placement: "Full frame",
    bestFor: ["Tech", "AI", "Premium", "Architecture"],
    fonts: ["Custom single-stroke wire"],
    palette: ["#000000", "#ffffff"],
    grade: {
      exposure: -0.05,
      contrast: 1.15,
      saturation: 0.72,
      temperature: -0.08,
      tint: -0.03,
      wash: "#1A2C30 at 10%",
    },
    builds:
      "In black space one white line hangs in a tangle that reads as a word from a single point only. For each phrase the camera swings to the next viewpoint, where the line shows the next words. Thin loops join the letters, and from the last one a thread runs down to the speaker, who is drawn in line too. At the end the real picture appears inside the drawing.",
    material:
      "Self-lit white tubes on pure black. Tube thickness is 6.8% of letter height, at least 10 px, 9 px for small words; joining loops are 2.8 px at 30%. The line's points scatter several hundred px in depth, so from the side it is only a tangle. The main word's letters: a coil, a zigzag, a wave, a double line, a string of beads.",
    type: "No font: your own single-stroke capitals bent from tube. Large lines up to 890 px wide and 340 px tall.",
    light: "None; the line itself is white.",
    camera:
      "Three viewpoints: 0°, 68.8° and 137.5°. Two swings of 6.5 frames, inOutCubic, starting 4.5 frames before the new phrase. It sways ±2.1° and keeps its distance.",
    speaker: "A live line drawing on black: the edge of the body and two shadow boundaries.",
    motion: [
      "Large words: each stroke runs out in 3.2 frames at an even speed with a brighter tip, 4 frames early. The letters are spread over 3.2 frames.",
      "Small words: 1.6 frames a stroke, the line's letters setting off over 3.4 frames, also 4 frames early.",
      "Joining loops run out in 2.5 frames; the thread to the speaker takes 5.",
      "The beaded letter's beads appear one after another over 3.5 frames.",
      "On a change old lines start fading 4 frames before the new phrase and are gone in 5.",
      "The speaker's outline runs from top to bottom and is done by frame 9, outCubic.",
    ],
    exit: "The lines fade while the picture returns over 5.2 frames: first the speaker inside the line drawing, then the room.",
    titles:
      "The wall behind the speaker blackens to 86% in 7 frames and the tangle turns from −35.5° into its readable position in 9, outCubic, 5 frames early. It fades 3 frames before the cut; the closing title stays.",
    captions:
      "A moving point of light draws the words in the same single stroke, 3.6 frames a word, 3 frames early. The line is 6.4 px and thickens to 10 px after the word, 15 px for keywords. A thin baseline draws under it. Letters 52–57 px tall, up to 3 words, 1 line.",
    ae: "Letters are single-stroke shape layers with a round-cap Stroke of about 10 px; take Trim Paths End from 0 to 100% in 3 frames. Push each letter to a different Z and scale it back so it holds its place from the camera. A null turns the camera 68.8° in 6.5 frames, 180° motion blur.",
    resolve:
      "In Fusion a letter is a Background with a BSpline mask: Solid off, a thicker Border Width, Write On keys to draw it. Put them on ImagePlane3Ds at different Z in one Merge3D. Turn the Camera3D round the centre with Motion Blur on in the Renderer3D.",
    code: "Three.js tubes built from stroke points: for each viewpoint, push every point along its ray from the camera by a random depth so it still projects correctly. Animate the draw range. For the speaker, extract contours from the matte and luma thresholds and draw them as lines.",
  },
  {
    id: "departure-board",
    name: "Departure Board",
    tagline: "Clattering split-flaps spell the line out on an airport board.",
    theme: "Objects & type",
    placement: "Behind you",
    bestFor: ["Travel", "Events", "News", "Deadlines"],
    fonts: ["Anton", "Barlow Condensed"],
    palette: ["#2b2c31", "#0c0c0e", "#5c626d", "#fff4de", "#ffc629", "#7fd6ff"],
    grade: { exposure: 0.02, contrast: 1.1, saturation: 0.8, temperature: -0.3, tint: 0 },
    builds:
      "A real split-flap airport board hangs on two rods behind the speaker: 995×678 px, three rows of 9–10 flaps. Each phrase is a new page: flaps riffle through a few random letters and reach the right one exactly on the word. The main word keeps riffling after it lands, changing typeface every 2.9 frames.",
    material:
      "Semi-matte plastic flaps (roughness 0.5) whose letters glow at 42%; flap #2b2c31 → #191a1d, #0c0c0e at the fold. Steel frame (#5c626d, roughness 0.32, metalness 0.95). Large words #fff4de, small ones #ffc629, the main word a colour per typeface: #ffb547, #7fd6ff, #ff7f97, #a8ec7b, #ffd84d.",
    type: "Anton printed on the flaps, no extrusion. The main word runs through eight faces: Anton, DM Serif Display, Comfortaa, Rubik, Playfair Display, Roboto Slab, Bangers, Bebas Neue.",
    light:
      "Cool key from the upper left (#e4eeff, 2.5), warm from the right (#ff9a4a, 1.3), white from above (0.8), plus a room reflection. The board casts a soft 70% shadow on the wall.",
    camera:
      "The board is fixed to the footage and both zoom out 9% over the first 14 frames, cubic-bezier(0.22, 1, 0.36, 1). On two to four stressed words both punch in 4.5% and stay there until the cut.",
    speaker: "In their own room, cut out, with the board behind them.",
    motion: [
      "A flap falls 180° in 1.6 frames, accelerating.",
      "A letter riffles through 4–5 random flaps before the right one, 8–9.6 frames in all. The right flap starts to fall 2.2–2.4 frames early so it stops on the word; letters are 0.25 frame apart.",
      "The first word of a new page has room for one random flap only. The old page stays readable until 2.6 frames before the new word.",
      "The main word changes typeface every 2.9 frames, 0.4 frame apart per letter.",
      "On a page change about 28% of the empty flaps turn too.",
      "The board itself turns slowly between 4° and −4°, leans back 2° and swings a little at the start.",
    ],
    exit: "The board is pulled up 950 px and out of the picture in 4 frames, inCubic.",
    titles:
      "The board comes down 950 px in 8 frames, outBack, 5 frames before the section, and words riffle in as they are spoken. It is pulled up in 4 frames; the closing board stays.",
    captions:
      "A small split-flap board in a steel frame: 2 rows of 13 flaps, 60×96 px each. Letters riffle through 2–3 flaps at 1.3 frames each, 3–4 frames early, 0.08 frame per column; words not yet spoken stay blank. Letters #f3ecdc, keywords #ffc629. Barlow Condensed Bold 92 px, up to 5 words on 2 lines.",
    ae: "A flap is two 3D layers anchored at the fold: the top half turns from 0 to −90° and the bottom from 90° to 0 on X, 1.6 frames together, accelerating. A Source Text expression picks random letters and ends on the right one. Three shadow-casting lights in the colours above, and a wall layer with Accepts Shadows set to Only.",
    resolve:
      "In Fusion the half flaps are ImagePlane3Ds with the pivot on the fold, X Rotation over 1.6 frames. Letters come from Text+ nodes with keyed text. Use a SpotLight for the shadow, the only Fusion light that casts one, and three separate lights for the three colours.",
    code: "Each cell is a pure function of the frame: a list of letters with start times, giving the current top and bottom letter and the fold angle. Draw with CSS 3D (backface-visibility) or Three.js planes, shade by angle, and put a blurred shadow on the wall under the speaker matte.",
  },
];
