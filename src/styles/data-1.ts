import type { BuiltStyle } from "./types";

/** Styles 1 to 9. Frames are at 30 fps, counted from the moment a word is spoken. */
export const STYLES_1: readonly BuiltStyle[] = [
  {
    id: "stone-block",
    name: "Stone Block",
    tagline:
      "Letters carved from stone rise behind your head, each new line pushing the last one up.",
    theme: "Objects & type",
    placement: "Behind you",
    bestFor: ["Authority", "Finance", "Law", "Construction"],
    fonts: ["Anton"],
    palette: ["#d9d2c6", "#c4baa8", "#6b6457", "#2a2722", "#8fcfff", "#ff8a34"],
    grade: { exposure: -0.02, contrast: 1.16, saturation: 0.52, temperature: -0.15, tint: 0 },
    builds:
      "A block of stone letters builds behind the speaker, line by line. Every new line rises from below and pushes the ones above it up. The first word of a phrase stands alone and large, then shrinks into its line on the next word. The last two words land either side of the head, and at the cut every letter crumbles.",
    material:
      "Matte pale stone (#d9d2c6), roughness 0.95, no metal, noise-bumped and blotchy. Letters 125 px deep with a 4.5 px bevel. The block is 830 px wide with 17 px between lines; the main word is 336 px tall, small lines 103–110 px. Fill a short line with three stone bars (480×22 px).",
    type: "Anton, all caps, true extruded 3D.",
    light:
      "Cool blue from the left (#8fcfff, 2.3), warm orange from the right (#ff8a34, 3.0), faint blue from above (#c9d6ee, 0.8) and a warm point light from the upper front (#fff1de). Letters cast 60% shadows on the wall; the speaker is not lit by them.",
    camera:
      "Locked, 65° field of view, moving with the footage. The footage eases from 105% to 100% over the first 30 frames, outQuint.",
    speaker: "Cut out in front of the block. The foot of the main word tucks behind the head.",
    motion: [
      "Letters rise from under their line (own height + 60 px) in 7 frames, outCubic. A line's first word starts 1 frame before it is spoken, the others 3 frames before. No letter order, only ±0.8 frame of random offset.",
      "The new line pushes the lines above it up by its own height plus 17 px in the same 7 frames.",
      "A solo opening word stands 279–330 px tall, then shrinks into its line in 5.5 frames, inOutCubic, starting 3.5 frames before the next word.",
      "3 frames after each line's first word the picture shakes up to 4 px (9 px on the main word) and settles in about 10 frames.",
      "14 small stone chips break off the top edge per line and fall out over 27 frames.",
    ],
    exit: "Letters collapse: they fall 1300–1800 px in 11 frames, inCubic, turning up to ±31°. They start 1 frame before the cut and fall through it.",
    titles:
      "The same block, shorter: two or three stacked lines. It crumbles from 8 frames before the cut; the closing title stays to the end.",
    captions:
      "A stone ledge (#c4baa8, 868 px wide) that Anton stone letters (#e2d8c6, 112 px, 11 px dark side) rise out of in 6 frames, 1 frame before the word, shedding 12 crumbs. The ledge comes up 150 px in 7 frames with 5% overshoot and stays between groups. Up to 3 words, 1 line.",
    ae: "Set the lines in Anton, switch to the Advanced 3D renderer, and in Geometry Options set Extrusion Depth to 125 and Bevel Depth to 4.5. One shared null's Y Position carries the push-up over 7 frames. Cut the speaker out with Roto Brush, place them above the title, and set the shutter angle to 198°.",
    resolve:
      "In Fusion, one Text3D per line (Extrusion Depth, Bevel Depth) with a CookTorrance material and a BumpMap; Transform3D does the push-up. Use two SpotLights from the sides (the only Fusion light that casts shadows) and a PointLight from the front. Cut the speaker out with Magic Mask and merge them over the Renderer3D.",
    code: "Three.js ExtrudeGeometry from the Anton outlines with a MeshStandardMaterial (roughness 0.95) and a noise bump map. Keep a stack offset per line that every new line adds to. Render a shadow-catcher plane for the wall, then draw the speaker matte over the canvas.",
  },
  {
    id: "front-page",
    name: "Front Page",
    tagline: "A camera reads a real newspaper page while a highlighter marks the words you say.",
    theme: "Paper & print",
    placement: "Full frame",
    bestFor: ["News", "Proof", "Finance", "Storytelling"],
    fonts: ["Source Serif 4", "DM Serif Display", "Roboto Slab"],
    palette: ["#e7dfcc", "#1b1917", "#ffe21a", "#c3121a", "#33241a", "#dfe8ff"],
    grade: { exposure: 0.15, contrast: 1.08, saturation: 0.45, temperature: 0.28, tint: 0.04 },
    builds:
      "The hook is a newspaper front page in close-up. The camera reads the headline and a highlighter paints each word yellow as it is spoken. Then it pulls out to the whole page, a red pencil circles the key word in the side column, and the camera dives into the cover photo, whose halftone dissolves into the live footage.",
    material:
      "Cream, slightly wavy newsprint (#e7dfcc), roughness 0.95, with the back page showing through at 4.5%. Ink #1b1917, highlighter #ffe21a, red pencil #c3121a, desk #33241a. The photo is a 13 px halftone at 45° (#1b1917 on #e3dbc8).",
    type: "Flat printed type: Source Serif 4 Black for the headline, DM Serif Display for the masthead, Roboto Slab Bold for small print. No extrusion.",
    light:
      "Warm key from the upper left (#fff0d6, 2.7), cool fill from the front (#dfe8ff, 1.1) and a faint ambient. The marker and pencil cast shadows on the paper.",
    camera:
      "34° field of view with strong depth of field on the words, weak on the full page, none at the end. Distance goes 1710 px → 3340 px (full page) → 1770 px. It starts 35° low and −17° to the side and ends square to the page.",
    speaker:
      "The speaker is the cover photo, a black and white halftone that becomes the live shot.",
    motion: [
      "Highlighter: paints each word left to right at an even speed, at most 8.5 frames, starting 1 frame before the word. It is already mid-stroke on the first frame.",
      "Camera: reaches the next word in 5–6 frames and creeps on slowly in between.",
      "Pull-out to the full page: 8 frames, inOutCubic.",
      "Red pencil: arrives in 7 frames, outCubic, starting 9 frames before the key word, circles it almost twice in 8.5 frames, easy ease, then leaves in 6.5 frames.",
      "Dive into the photo: starts 6.5 frames before the cut, inOutCubic, while the halftone dissolves to live footage over 5 frames.",
    ],
    exit: "Nothing breaks up: the camera enters the cover photo and the photo is the live picture exactly on the cut.",
    titles:
      "Torn newspaper strips slap onto the wall behind the speaker from 700 px in 4 frames, outCubic, landing on the word and settling their tilt from 52° on a spring (2.6 Hz, damping 13). The highlighter runs over them 1.5 frames after the word.",
    captions:
      "A torn paper strip (#e6dcc6, 147 px tall, fibrous edge) with DM Serif Display at 95 px (#191614). It arrives in 4 frames in poses held for 2 frames, from 90 px to the side and 7° of tilt. A yellow highlighter crosses each word in 4 frames, 1 frame early. Up to 4 words, 1 line.",
    ae: "Lay the page out in a large comp (about 3000×5400), put it in 3D before a 34° camera and turn on Depth of Field. The highlighter is a thick stroke revealed with Trim Paths in Multiply; the red circle is the same, thinner. For the halftone, blend a soft 13 px dot grid with the black and white picture and harden it with Levels.",
    resolve:
      "In Fusion the page is an ImagePlane3D before a Camera3D, with depth of field on in the Renderer3D. The highlighter is a thick Polygon stroke: animate Length from 0 to 1 and merge it in Multiply. Dissolve the photo into the footage over 5 frames.",
    code: "Lay the page out as HTML/SVG or a canvas texture on a plane, with a Three.js PerspectiveCamera keyed between word positions. Draw the highlighter as an SVG path with stroke-dashoffset and mix-blend-mode: multiply. Do the halftone in a fragment shader whose dot size goes to zero in the dive.",
  },
  {
    id: "foggy-glass",
    name: "Foggy Glass",
    tagline:
      "A finger writes on fogged glass, you show through the letters, then a palm wipes it clean.",
    theme: "Space & light",
    placement: "Full frame",
    bestFor: ["Personal", "Emotional", "Morning", "Home"],
    fonts: ["Hand-drawn single stroke", "Inter"],
    palette: ["#6c737c", "#c4d2e0", "#a8b8c8", "#ffffff"],
    grade: { exposure: 0.3, contrast: 0.92, saturation: 0.9, temperature: -0.35, tint: 0 },
    builds:
      "Fogged glass stands in front of the picture and an unseen finger writes the words on it; the footage is sharp through the wet strokes. The phrases take three pages in turn. Between pages the old writing fogs over again, and at the cut a palm wipes the whole pane clean.",
    material:
      "Fog: the footage blurred by 62 px under a cold grey veil (#6c737c) with fine droplets. Inside the strokes the picture is sharp and 6% brighter, refracted 26 px at the edges and 46–60 px in running drops. The lower edge of each stroke is wet and dark. No 3D.",
    type: "Your own single-stroke finger lettering, all caps, each letter tilted up to ±2°. Large words up to 300 px tall with a 30–46 px stroke, small ones 88 px with 21 px. Give the main word's letters different treatments: plain, double line, dotted, thick, wavy.",
    light:
      "No separate light; the fog takes the scattered light of the footage. Dim any bright practical light behind the letters by 86%.",
    camera:
      "Locked; the glass moves with the footage, which eases from 105% to 100% over 30 frames, outQuint.",
    speaker:
      "Behind the glass, with a wiped 410×524 px oval already clear around the face on the first frame.",
    motion: [
      "Large letters: one stroke writes on in 3.4 frames at an even speed; the next stroke starts 1.1 frames later.",
      "A word starts 4.5 frames before it is spoken, its letters spread over 4.2 frames.",
      "Small words start 4 frames before their line, 2 frames a stroke.",
      "Page change: the old writing fogs over in 4 frames, easy ease, 4.5 frames before the next line, leaving a 13% ghost; the fog brightens up to 12% for 9 frames like a breath.",
      "Drops: 72% of the large letters shed one, 6–14 frames after writing, running 90–340 px in 36 frames in three sticking steps.",
    ],
    exit: "The palm clears the glass in the last 7.4 frames with 5 strokes, alternating direction from the bottom up, each 520–600 px wide. The last haze goes in the final 0.9 frame, so the cut lands on a clean picture.",
    titles:
      "The fog comes up in 7 frames, starting 4 frames before the section, and the finger writes in the same way. It clears over the last 5 frames, inOutCubic, without the palm; the closing title keeps it.",
    captions:
      "A breath patch on the glass (1000×296 px, 30 px background blur) grows from its centre in 9 frames, outCubic, and the finger writes 63 px letters into it, 2.8 frames a letter, starting 2 frames early. A few letters drip. Up to 3 words, 1 line.",
    ae: "Duplicate the footage: keep the lower copy sharp, and on the upper one use a 60 px Gaussian Blur, a cold Tint and a little Fractal Noise. The writing is a thick stroke revealed with Trim Paths, used as an Alpha Inverted Matte for the fogged layer. A Displacement Map from the same matte bends the picture at the stroke edges.",
    resolve:
      "In Fusion the fog is Blur, ColorCorrector and faint FastNoise. The letters are thick Polygon strokes with Length animated from 0 to 1, and that mask cuts the fog. A Displace node driven by the same mask refracts the edges.",
    code: "One fragment shader over the video: sample a blurred and a sharp copy and mix them by a stroke mask drawn to a canvas with stroke-dashoffset timing. Offset the UVs by the mask's gradient for refraction, and add drops as moving circles in the same mask.",
  },
  {
    id: "block-world",
    name: "Block World",
    tagline: "Words build from cubes in a tiny voxel world, and you are made of cubes too.",
    theme: "Eras & worlds",
    placement: "Full frame",
    bestFor: ["Gaming", "Kids", "Learning", "Nostalgia"],
    fonts: ["Custom 5×7 pixel letters", "Press Start 2P"],
    palette: ["#f7c325", "#38cfc4", "#d8402a", "#6fae45", "#ff8a1f", "#efeae0"],
    grade: { exposure: 0.42, contrast: 1.06, saturation: 1.32, temperature: 0.1, tint: 0 },
    builds:
      "The whole picture is a landscape of building blocks and the speaker is made of blocks as well. The blocks of one phrase leap across to form the next, while the second line of each phrase pushes up out of the ground. Day turns to sunset and then night, and at the end every letter bursts into the camera.",
    material:
      "Matte blocks with a 16 px pixel texture, no metal or gloss. Give each word its own block: gold (#f7c325), quartz (#efeae0), turquoise (#38cfc4), red and white stripes (#d8402a / #f3efe6). The main word uses a different block per letter: grass (#6fae45), stripes, gold, turquoise, lava (#ff8a1f); the last words glow (#ffcf6b). Rear words are 12 blocks tall and 3 deep. Use original textures, not a game's.",
    type: "Your own thickened 5×7 pixel letters, stretched to 12 rows for large words. Every pixel is a real 3D cube.",
    light:
      "Three lights that follow the time of day. Key: day from the upper left (#fff1d2, 3.0), sunset low from the right (#ff9a50, 3.1), night weak from the left (#93b0ff, 1.15). Sky light goes #cfe2ff → #b48fb5 → #50659f. At night the letters glow, from 0.15 up to 0.9.",
    camera:
      "40.6° field of view, creeping in 7.8% overall. It pans from −4.9° to 5.7° by frame 40 and ends at 1.1°, starting 5.7° above and ending just below. Light depth of field.",
    speaker:
      "A relief of 9 px blocks: colour from the footage, depth from the matte, standing between the rear and front words.",
    motion: [
      "Leap: blocks fly in arcs for at least 5 frames and land on the word, setting off 2–2.5 frames before the next line with up to 2.2 frames of random delay. Spare blocks fly up and out.",
      "Second lines push up from 13 blocks below in 5.5 frames with 4.5% overshoot, cubic-bezier(0.33, 1.37, 0.67, 1), starting 4 frames before the word.",
      "The main word comes from 17 blocks below, sweeping left to right over 3.4 frames, starting 5 frames early.",
      "On a change the front words sink back into the ground in 4 frames, accelerating.",
      "Time of day: day to sunset on frames 14–24, sunset to night on 38–49, easy ease.",
      "The camera jolts 0.35–0.55 block when a heavy word lands and settles in 6 frames.",
    ],
    exit: "In the last 3.8 frames the letters burst into the camera, scattering and spinning. The cut lands inside the burst.",
    titles:
      "Blocks fall into place on the wall behind the speaker in 8–10 frames, landing on the word. In a list the same blocks rebuild each new word. The title collapses over the last 4.5 frames; the closing one stays.",
    captions:
      "A floating grassy island, 15 blocks wide (870 px), carries pixel letters of 9 px cubes. Letters drop 176 px in 4 frames and bounce once by 9 px, 0.8 frame apart, 1 frame early. Up to 4 words on 2 lines; the keyword is coloured, the rest cream.",
    ae: "Build the block letters and landscape in Cinema 4D Lite and bring them in as a Cineware layer. Cut the speaker out with Roto Brush and pixelate them with Mosaic (120 × 213 blocks). Curve the Position paths of the leaps, push the letters into the camera over the last 4 frames, shutter angle 115°.",
    resolve:
      "In Fusion, turn a low-resolution pixel font into particles with pImageEmitter and put a Shape3D cube on each with Replicate3D. Key the DirectionalLight and Background colours for the time of day. Cut the speaker out with Magic Mask and use Mosaic Blur with blocks of about 9 px.",
    code: "Three.js InstancedMesh of cubes: compute each word's cube positions, match the cubes of one word to the next, and interpolate along arcs. Sample the video into a small canvas to colour and displace the speaker's cubes, and key the lights by frame.",
  },
  {
    id: "letter-corridor",
    name: "Letter Corridor",
    tagline:
      "The camera races between house-sized letters until you appear at the end of the corridor.",
    theme: "Space & light",
    placement: "Full frame",
    bestFor: ["High energy", "Sport", "Launches", "Challenges"],
    fonts: ["Anton"],
    palette: ["#ffd21f", "#101012", "#ff5c9d", "#2856ff", "#fff8ee", "#ff4a22"],
    grade: { exposure: 0.25, contrast: 1.14, saturation: 1.22, temperature: 0, tint: 0 },
    builds:
      "The camera flies through the windows of coloured walls, one wall per phrase: yellow, pink, blue. Letters pop out of each wall as thick blocks above and below its window. The speaker is visible at the far end and the last flight goes into the live picture.",
    material:
      "Flat matte walls 50 px thick with 55 px deep letters, no bevel or gloss. Yellow wall #ffd21f with black letters (#101012); pink #ff5c9d and blue #2856ff with cream letters (#fff8ee). Window edges are darker (#f0b400, #e83d83, #1b3fd0). A striped corridor runs between walls, a stripe every 150 px.",
    type: "Anton, all caps, extruded. Main words 146–189 px tall, the rest 74–129 px.",
    light:
      "White key from the upper left behind the camera (2.1) and an even white ambient (1.55). Letters cast shadows on their wall; the speaker is not lit.",
    camera:
      "65° field of view. It starts 5180 px away and ends at 1500 px, slowing about 1100 px before each wall and creeping on. It sways up to 4.9° and 63 px sideways and rolls up to 5.5°.",
    speaker:
      "Seen through the windows in the original picture. The final framing matches the footage exactly, so the cut is invisible.",
    motion: [
      "Letters start 2.4 frames before the word, 0.3 frame apart, growing from 55% to 100% while pushing out of the wall to full depth, on a spring (3.4 Hz, damping 10).",
      "At the same time they slide 140 px into place in 3 frames, outCubic: the top line from above, the bottom line from below.",
      "Wall to wall: a 7-frame flight, inOutQuint, starting 4 frames before the line's first word and arriving 3 frames after it.",
      "Last flight: 5.6 frames through the final window to the speaker, inOutCubic, arriving on the cut.",
      "Roll: the camera tips the other way at each wall, between −5.5° and 5.5°, and ends level.",
    ],
    exit: "None of its own: the camera flies through the last window into the live picture.",
    titles:
      "The camera backs out of the footage in 9 frames, outCubic, to words standing on a wall. A list runs along three walls with 7.5-frame flights. It flies back in over the last 8 frames; the closing title rests on the yellow wall.",
    captions:
      "A four-sided beam (840×163 px), a different colour per side, with Anton at 103 px. It turns 90° per group, 2 frames early, overshooting by 6° at 5 frames and settling by 11. Unspoken words sit at 22% and the keyword changes colour. It enters from the left in 8 frames. Up to 4 words, 1 line.",
    ae: "Mask a 375×570 px window in three large 3D planes and space them 1180 px apart. Letters are extruded text in the Advanced 3D renderer (Extrusion Depth 55) and the farthest layer is the footage. Run the camera's Z Position through the eases above in the Graph Editor, shutter angle 216°.",
    resolve:
      "In Fusion the walls are ImagePlane3Ds with a window in the alpha and the letters are Text3Ds, all in one Merge3D. Animate Camera3D Z in the Spline Editor, 7 frames per wall. Turn on Motion Blur in the Renderer3D and make the footage the rearmost ImagePlane3D.",
    code: "Three.js: walls as ShapeGeometry with a hole, letters as ExtrudeGeometry, the footage as a VideoTexture plane sized so the final camera matches the frame one to one. Key camera z per wall and accumulate sub-frames for motion blur.",
  },
  {
    id: "foil-balloons",
    name: "Foil Balloons",
    tagline: "Letters inflate like foil balloons, then drift off to make room for the next word.",
    theme: "Objects & type",
    placement: "Behind you",
    bestFor: ["Celebrations", "Openings", "Sales", "Birthdays"],
    fonts: ["DynaPuff"],
    palette: ["#ff6a2b", "#dfe6ef", "#2f7dff", "#ff3f8e", "#ffb526", "#22c37a", "#8b52ff"],
    grade: { exposure: 0.5, contrast: 0.98, saturation: 1.22, temperature: 0.12, tint: 0.06 },
    builds:
      "Flat foil letters inflate behind the speaker and float on strings, three groups in turn. Before the next words arrive the old ones break loose and rise away.",
    material:
      "Mirror foil: metalness 0.92, roughness 0.2, a crinkled surface under a glossy coat. Main letters are about 231 px tall and 107 px thick. Orange #ff6a2b, silver #dfe6ef, blue #2f7dff, pink #ff3f8e, gold #ffb526, green #22c37a, purple #8b52ff, string #e9e4da.",
    type: "DynaPuff Bold, all caps, inflated 3D. Big words in one colour, small words silver, the main word a colour per letter. Strings only on the larger lines.",
    light:
      "Cool from the upper left (#d8ecff, 1.6), warm from the right (#ff9a4a, 1.5), faint white from above (0.7), with studio lights reflected in the foil. Balloons cast 45% shadows on the wall.",
    camera:
      "Locked, 65° field of view. The footage eases from 109% to 100% over 20 frames, outQuint.",
    speaker: "Cut out in front of the balloons; the last two words float either side of the head.",
    motion: [
      "Inflate: size from 62% and thickness from 4% to 100% on a spring (3.1 Hz, damping 9). It reaches 100% in 3.1 frames, overshoots (thickness 112%, size 104.6%) and settles in 10–12.",
      "The main word's first letter starts 1.4 frames early, the rest 0.76 frame apart. Two-word lines start 2.2 frames early, 0.2 frame apart.",
      "While inflating they rise 110 px in 9 frames, outCubic, and untwist from 74.5°.",
      "Float: ±10 px sideways, ±12 px up and down, turning up to ±17°.",
      "Fly off: the top line breaks loose 6.5 frames and the bottom line 2.5 frames before the next words, 0–1.4 frames of random delay per letter, rising 1300 px in 6.8–8.5 frames, accelerating.",
    ],
    exit: "The balloons break loose 1 frame before the cut and rise 1300 px in 8.5 frames, accelerating through it.",
    titles:
      "Two words float together; a list takes turns in pink, gold and blue. The closing title inflates and stays.",
    captions:
      "Small foil letters (83–94 px) in six colours, inflating from 12% on a spring (3.4 Hz, damping 9), 0.7 frame apart, 1 frame early. They sway ±3° with their strings knotted below, and leave by rising 130 px and fading over 3.4 frames. Up to 3 words, 1 line.",
    ae: "Set the text in DynaPuff Bold, use the Advanced 3D renderer with a Convex Bevel Style and a large Bevel Depth, and add an Environment light with a studio HDRI for reflections. Inflate with a spring expression on Scale (3.1 Hz, damping 9), 0.76 frame per letter. Fly off on Y Position: 1300 px in 8.5 frames, accelerating.",
    resolve:
      "In Fusion use Text3D with a round bevel, CookTorrance and Reflect materials, and a SphereMap studio picture for reflections. Put a spring curve on Transform3D Scale and a Perturb modifier on position for the float. The string is a thin Polygon stroke.",
    code: "Three.js ExtrudeGeometry with a large rounded bevel, MeshPhysicalMaterial (metalness 0.92, roughness 0.2, clearcoat) and an environment map; a noise normal map for the crinkles. Scale z separately from x and y for the inflate, and draw strings as thin tubes.",
  },
  {
    id: "evidence-board",
    name: "Evidence Board",
    tagline:
      "Notes, a photo and red string on a corkboard, the camera following the thread word by word.",
    theme: "Paper & print",
    placement: "Full frame",
    bestFor: ["True crime", "Investigations", "Proof", "Storytelling"],
    fonts: ["Special Elite", "Rubik", "Holtwood One SC", "Playfair Display", "Anton"],
    palette: ["#a9743f", "#c4121b", "#e9dfc8", "#1f1b18", "#1c3f94", "#ffdcae"],
    grade: {
      exposure: -0.08,
      contrast: 1.18,
      saturation: 0.22,
      temperature: -0.1,
      tint: -0.03,
      wash: "#2E4A43 at 10%",
    },
    builds:
      "On a dark corkboard a torch beam leads the camera along the clues. Each phrase is a different kind of evidence: typed paper, embossed label tape, a film strip, cut-out newspaper letters, a note. Red string joins them. At the end the camera pulls out to the whole board and goes into the speaker's photo.",
    material:
      "Cork (#a9743f), roughness 0.95. Papers #e9dfc8, #d9b77c, #f0ebdc with ink #1f1b18. Tapes #17181b, #b3121c, #1c3f94 with raised white letters. String #c4121b, coloured pins. Depth comes from curling paper and shadows, not extruded letters.",
    type: "Special Elite for typed words. The main word is cut-out letters, each in a different face: Rubik Black, Holtwood One SC, Playfair Display Black, Archivo ExtraCondensed Black, Anton.",
    light:
      "A warm torch from the lower right (#ffdcae, 5.2, 38–50° cone) running 1.2 frames ahead of the camera, faint moonlight (#7d9be0, 0.34) and almost no ambient. Papers cast shadows on the board.",
    camera:
      "34° field of view. It pulls out to the whole board over 9 frames, then dives into the photo over 6.8, both inOutCubic. It swings between 12.1° and −6.3° and looks up from 4.6–9.1° below.",
    speaker:
      "A black and white photo on the board where the string ends; it dissolves into the live footage. The film strip's frames play the live picture in black and white.",
    motion: [
      "Papers slap onto the board from 500 px in 3.5 frames, outCubic, landing on the word; tilt settles from 40° on a spring (2.8 Hz, damping 14).",
      "Cut-out letters do the same from 600 px, 1.44 frames apart.",
      "Typing starts 1 frame early at 0.7–1.35 frames a letter, so every word is finished before the camera moves on.",
      "Label tape flattens onto the board from 77°, 3 frames a character, starting 2 frames early.",
      "The film strip slides in from 1700 px in 8 frames, outQuint, starting 5 frames early.",
      "String pulls tight between pins in 4.5 frames, outCubic, 4 frames early. It never crosses a word.",
      "Camera glides clue to clue in 7.5 frames, easy ease, 5 frames early. Neighbouring clues share a framing and only the torch moves.",
    ],
    exit: "The camera enters the photo in 6.8 frames, inOutCubic, and the photo becomes the live picture over 4.3 frames, before the cut.",
    titles:
      "Evidence slaps onto the wall behind the speaker: typed, on red tape, or cut out, with pins and string. The cut takes it away.",
    captions:
      "A note (#e9dfc5) pinned to a red string running across the picture, Special Elite up to 82 px, typed at 0.9 frame a letter from 1 frame early. Each group is a new note swinging in from 9° (2.6 Hz, damping 8). The keyword is red and gets a hand-drawn circle 4 frames later. Up to 4 words, 1 line.",
    ae: "Place the papers as 3D layers on a cork plane and move a 34° camera along them, 7.5 frames per clue, Easy Ease. The torch is a Spot light (Cone Angle 40–50°, Cone Feather 30%, Casts Shadows on) whose target runs 1 frame ahead. The string is a stroke revealed with Trim Paths; type with the Typewriter preset.",
    resolve:
      "In Fusion the papers are ImagePlane3Ds in a Merge3D and the torch is a SpotLight with shadows on. Camera3D and SpotLight follow the same target, the light 1 frame ahead. Animate Text+ Write On for typing.",
    code: "Three.js planes with paper textures and a slight curl, a shadow-casting SpotLight and a camera path keyed to clue positions. Draw string as a TubeGeometry with an animated draw range and type by slicing the string by frame.",
  },
  {
    id: "rotating-billboard",
    name: "Rotating Billboard",
    tagline: "An old three-sided billboard: the slats turn and every turn shows a new word.",
    theme: "Objects & type",
    placement: "Full frame",
    bestFor: ["Statements", "Brands", "Authority", "Any topic"],
    fonts: ["Inter", "DM Serif Display"],
    palette: ["#e2001a", "#f1ece0", "#0d0d0f", "#ffcb00", "#0a3cff", "#8d8a84"],
    grade: {
      exposure: 0,
      contrast: 1.35,
      saturation: 0,
      temperature: 0,
      tint: 0,
      wash: "black and white",
    },
    builds:
      "The picture is a billboard of 9 three-sided vertical slats that turn to show a new poster per phrase: red, cream with a yellow disc, blue. The last turn brings the live footage, with the closing words in white behind the speaker.",
    material:
      "Flat printed posters on 120 px slats: red #e2001a, cream #f1ece0, black #0d0d0f, yellow #ffcb00, blue #0a3cff. Dark grey frame (#1b1c1f), grey wall (#8d8a84), black behind the slats.",
    type: "Inter Black, lowercase, tracking −55, with the main word repeated once in DM Serif Display Italic. Set one long word vertically, turned 90°. Flat print, no extrusion.",
    light:
      "No lamp: a face is 100% bright when square on, falls to 12% as it turns, and a narrow glint runs across it.",
    camera:
      "65° field of view, moving in from 1840 px to 1500 px until the poster fills the frame exactly, and panning from 14.9° to −6.9° and back to 0°.",
    speaker:
      "A different print on each poster, cut out in front of the words: hard black and white on red, 11 px halftone on cream, blue and white duotone (#04103f / #ffffff) on blue. Live on the last face.",
    motion: [
      "Slats turn 120° in 6.5 frames, inOutQuint, left to right, 0.42 frame apart. The full turn takes 9.9 frames and starts 3 frames before the next phrase.",
      "Words grow up from their baseline, 0 to 100% in 5 frames, outCubic, 2 frames early, all letters together.",
      "The repeated main word grows 2.2 frames after the first, 300 px lower, in yellow.",
      "The camera creeps in throughout and settles over the last 3 frames, easy ease.",
    ],
    exit: "The last turn brings the live footage and the camera fills the frame with it on the cut.",
    titles:
      "The slats turn to a red poster at the start and back 8 frames before the cut. In a list every word is a new poster: red on cream, cream on blue, black on yellow.",
    captions:
      "A small 18-slat board (846×150 px) with Inter Black at 91 px. It turns per group, 3 frames early: 126° at 3.4 frames, 118° at 4.6, rest at 120° by 5.6. Colours change per group: blue and white, yellow and black, red and white, cream and black. Up to 4 words, 1 line.",
    ae: "Card Wipe comes close: Rows 1, Columns 9, Flip Axis Y, Flip Order Left to Right, Back Layer the next poster. Take Transition Completion from 0 to 100 in 10 frames. Grow words on Scale Y with the anchor at the baseline in 5 frames.",
    resolve:
      "In Fusion a slat is three ImagePlane3Ds in a triangle (0, 120, 240°), each cropped to its ninth of a poster. Put nine side by side in a Merge3D and turn each Transform3D from 0 to 120° in 6.5 frames, 0.42 frame apart. Render with Motion Blur on.",
    code: "Nine triangular prisms in Three.js or CSS 3D, each face showing a UV slice of a poster canvas. Shade by the angle to the camera, draw posters as SVG with the speaker matte filtered per poster, and use the live video as the last face.",
  },
];
