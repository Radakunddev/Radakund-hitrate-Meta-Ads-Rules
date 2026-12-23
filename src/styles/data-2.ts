import type { BuiltStyle } from "./types";

/** Styles 10 to 17. Frames are at 30 fps, counted from the moment a word is spoken. */
export const STYLES_2: readonly BuiltStyle[] = [
  {
    id: "pop-up-book",
    name: "Pop-up Book",
    tagline: "A paper book opens, words stand up as the pages turn, and you are a paper cut-out.",
    theme: "Paper & print",
    placement: "Full frame",
    bestFor: ["Kids", "Explainers", "Celebrations", "Learning"],
    fonts: ["Rubik", "Holtwood One SC", "DynaPuff", "Archivo", "DM Serif Display"],
    palette: ["#e4452b", "#f4b32c", "#1f9e97", "#f27ca0", "#8cc8e6", "#15304d", "#f5ecd7"],
    grade: { exposure: 0.45, contrast: 0.96, saturation: 1.05, temperature: 0.25, tint: 0 },
    builds:
      "A standing pop-up book fills the picture with three spreads, one per phrase. When a page turns the old set folds flat and the new one stands up with it. Words spoken later spring up off the page when they are said, with small props beside them: a film strip, a play button, stars.",
    material:
      "Matte paper and card, roughness 0.96. Each letter is thick coloured card on a thicker white card (#fffdf6) that shows all round as a border. Red #e4452b, mustard #f4b32c, teal #1f9e97, pink #f27ca0, cream #f5ecd7, sky #8cc8e6, navy #15304d. Burgundy cover, green cutting mat below, sand wall behind.",
    type: "Rubik Black, all caps, cut from card with a white border. The main word's five letters use five faces at one height. A paper strip holds each word together and two paper legs stand it on the page.",
    light:
      "Warm key from the upper front left (#fff0d8), cool sky light from above (#dfeaff) and a weak fill. Paper casts soft shadows on the pages and on the speaker's figure.",
    camera:
      "50° lens looking down 11°, stepping sideways before the book: 11.5° → 5.2° → −7.4° → −4° → 5.7° → 0°, inOutCubic. It closes in 23% at the end. Near and far parts are slightly soft.",
    speaker:
      "A paper figure cut from the live footage with an 18 px white border and a beige back, standing on every spread with words behind and in front, casting a shadow.",
    motion: [
      "Page turn: 0 to 97° in 9 frames, inOutCubic, starting 3 frames before the phrase, the paper bending up to 46°.",
      "The set on a page moves with it, always parallel: it folds flat and the new one opens.",
      "Later words stand up from flat to 97° on a spring (2.2 Hz, damping 7), starting 3 frames early and arriving in 4.4. They rock back up to 9° and stop. The word moves as one piece.",
      "Props follow their word by 2–4 frames.",
      "Every drawing holds for 2 frames (15 a second) for a stop-motion feel, with no motion blur.",
    ],
    exit: "The letters do not leave: the camera closes in on the paper figure over the last 5.5 frames and cuts to the live picture on the move.",
    titles:
      "An open book with a teal sunburst; words rise on the same spring. In a list each word gets its own spread, the page turning 6 frames early. Hard cut out.",
    captions:
      "A small open book at the foot of the picture (1040×250 px) with a red cover. It slides up 460 px in 7 frames and down in 5. Words stand up from 88° (3.1 Hz, damping 9.5), about 2 frames early, Rubik Black up to 128 px with a white border. Up to 3 words, 1 line.",
    ae: "Every piece of paper is a 3D layer with its anchor on the fold and a spring expression taking X Rotation from 0 to 97°. Use a shadow-casting Spot light, an Ambient light and Depth of Field on the camera. Finish with Posterize Time at 15.",
    resolve:
      "In Fusion use thinly extruded Text3D and ImagePlane3D pieces, each with a Transform3D whose Pivot is on the fold. Merge3D them with a Camera3D, a shadow-casting SpotLight and an AmbientLight into a Renderer3D. Step the rotation keys every 2 frames.",
    code: "Three.js card pieces in groups whose origin is the fold line, rotated by a spring. Parent each set to its page. Quantise time with Math.floor(frame / 2) * 2, map the speaker matte to a plane with an outlined white border, and use soft shadow maps.",
  },
  {
    id: "liquid-chrome",
    name: "Liquid Chrome",
    tagline: "3D letters flow together from chrome droplets and mirror the room around you.",
    theme: "Space & light",
    placement: "In front of you",
    bestFor: ["Premium", "Fashion", "Jewellery", "Cars"],
    fonts: ["Oleo Script", "Baloo 2"],
    palette: ["#e2f0ff", "#96c4f0", "#3a68b2", "#0e101a", "#ffa757", "#60c5ff"],
    grade: { exposure: 0.02, contrast: 1.2, saturation: 0.52, temperature: -0.4, tint: 0 },
    builds:
      "A single mass of liquid chrome floats before the speaker's chest and melts from one word or pair of words into the next. Each change throws 10 droplets to the sides that fall back. The first word is complete on the first frame.",
    material:
      "Clean mirror chrome with no colour of its own. Edges round over 34 px, the dome is 39 px, and a slow wave runs over the surface. It reflects a white band, orange from the right (#ffa757), blue from the left (#60c5ff) and near-black below (#212735). Black 62% shadow, 30 px down and 6 px right.",
    type: "Oleo Script Bold, title case, up to 430 px. Main words up to 960 px wide, small ones 860. Not extruded: the outline swells into liquid.",
    light:
      "No lamp: four reflected sources light it, a white band above, orange right, blue left and a strong white softbox upper left. The shadow falls on the speaker's chest.",
    camera: "The title camera is locked. The footage starts 9% larger and settles in 20 frames.",
    speaker:
      "Live and whole, behind the title. The chrome hangs at chest height, about 1400 px from the top of a 1920 px frame.",
    motion: [
      "Melt from word to word: 5.6 frames, inOutCubic, starting 3 frames early.",
      "During the melt the outline ripples up to 48 px and fattens by 20 px, strongest halfway. At rest it still moves about 3.5 px.",
      "Droplets: 10 per change, starting 1 frame early, 250–450 px out to both sides, living 11–19 frames, rising 30–175 px then falling. Radius 7–22 px.",
      "Within 46 px a droplet merges with the mass, so stretchy bridges form.",
      "No spring and no per-letter delay; the whole word changes at once.",
    ],
    exit: "Over the last frames the letters shrink away in 5.5 frames, smoothstep, and 10 drops fall 380–680 px, carrying 3 frames over the cut.",
    titles:
      "The same chrome at chest height. The first word swells up in 7 frames, starting 4 early, then melts on. The closing title stays.",
    captions:
      "Chrome letters in Baloo 2 ExtraBold up to 190 px. Each word gathers from a smeared droplet in 5 frames (blur 20 px to 0), 1 frame early, melts away in 4, and a glint crosses it 4–12 frames after the word. Up to 3 words, 1 line.",
    ae: "Use the words as mattes: Gaussian Blur then Levels or Simple Choker makes them flow together, and Turbulent Displace ripples the edge. For chrome, put CC Glass on a blurred studio photo with the text as Bump Map and cut the photo with the text's alpha. A change takes 5–6 frames, Easy Ease.",
    resolve:
      "In Fusion put a Dissolve between two Text+ nodes, then Blur and BrightnessContrast on the alpha so the letters flow together. Ripple with FastNoise and Displace. For chrome use Text3D with a round bevel, a Reflect material and a SphereMap studio photo.",
    code: "Turn both words into signed distance fields and interpolate them in a fragment shader with a smooth-min for the droplets. Derive a normal from the field, then look up a small studio environment for the reflection. Add noise to the distance for the ripple.",
  },
  {
    id: "window-light",
    name: "Window Light",
    tagline: "Sun through the blinds draws the words on the wall and falls across you too.",
    theme: "Space & light",
    placement: "Full frame",
    bestFor: ["Emotional", "Lifestyle", "Travel", "Premium"],
    fonts: ["Roboto Slab"],
    palette: ["#ffe0b4", "#ff4326", "#ffc21a", "#26d07c", "#2a8cff", "#c04bff", "#ff5fa2"],
    grade: { exposure: -0.02, contrast: 1.12, saturation: 0.88, temperature: 0.42, tint: 0 },
    builds:
      "The room is dark from the first frame and sunlight through blinds writes the words on the wall, one light pattern per phrase. On a change the blinds shut, the text swaps while they are closed, and they open again. The main word is coloured stained glass.",
    material:
      "The letters have no body, only light on the wall: soft-edged sunlight (#ffe0b4) cut into slat stripes every 41 px. The room drops to 20% of its light. The main word is stained glass, 46 pieces between black lead lines (#ff4326, #ffc21a, #26d07c, #2a8cff, #c04bff, #ff5fa2, #19d3e0). Dust hangs in the beam.",
    type: "Roboto Slab Bold, all caps, flat. Main words up to 880 px wide, small ones up to 112 px. The slanted light leans verticals 5.7° and horizontals 2.6°.",
    light:
      "One light, the sun, from beyond the upper left. It stripes the wall and falls on the speaker too, there 70–130 px lower, slightly right and softer. Any practical light in the room is off.",
    camera:
      "Locked to the wall, moving with the footage, which pulls back 5% over 30 frames. A faint handheld drift throughout: 2 px, 0.15°, 0.6 Hz.",
    speaker:
      "Stands before the wall with the words behind and the same striped sunlight across them.",
    motion: [
      "Blinds: shut in 1.7 frames, 4 frames before the new line, and open again from 2.3 frames before it, over 3.4 frames, outCubic.",
      "The first word is there when they open. Others slide in 90 px from the left while brightening, 4 frames, outCubic, 3 frames early.",
      "The sun drifts slowly: 0.32 px right and 0.12 px up each frame.",
      "Beams enter from beyond the upper left corner with floating dust.",
      "No spring and no per-letter delay.",
    ],
    exit: "Large 96 px slats open onto the bright real picture over the last 4.9 frames, smoothstep.",
    titles:
      "The room darkens in 7 frames, starting 2 frames early, and each line slides in on its word. The main word is stained glass again; the closing title stays.",
    captions:
      "An evening patch of sun on the chest, 900 px wide, orange (#ff9e3e, 30%) with blind stripes, opening in 9 frames and closing in 5. Words open in 13 px stripes, 6 frames each, 0.35 frame apart, 1 frame early, in Roboto Slab Bold up to 112 px. Up to 3 words, 1 line.",
    ae: "Darken the footage with Exposure at −2.3, put the text over it in Add with a 2–3 px Gaussian Blur, and stripe it with Venetian Blinds (41 px). CC Light Rays makes the beams. Isolate the speaker with Roto Brush and offset the light on them by 100 px down with more blur.",
    resolve:
      "In Fusion, Text+ and Blur merged in Screen over the darkened picture. Draw the blinds with sRectangle, sGrid and sRender, use them as a mask and animate the rectangle height. Magic Mask the speaker and give them an offset, softer copy; ResolveFX Light Rays for the beams.",
    code: "Draw the light pattern (text × slat stripes) to a canvas, skew it, blur it slightly, and in a shader multiply the darkened footage by 1 + light. Sample the same pattern with an offset and larger blur inside the speaker matte. Slat height is one animated number.",
  },
  {
    id: "keycaps",
    name: "Keycaps",
    tagline:
      "Coloured keys fly into place and spell the line in front of a phone you are talking on.",
    theme: "Objects & type",
    placement: "Full frame",
    bestFor: ["Tech", "Software", "AI", "Productivity"],
    fonts: ["Inter", "Rubik", "Holtwood One SC", "DynaPuff"],
    palette: ["#ff5a1f", "#f1efe8", "#2c2e33", "#ffc42e", "#13a59a", "#2f63f0", "#f48fb4"],
    grade: { exposure: 0.25, contrast: 1.08, saturation: 0.95, temperature: -0.05, tint: 0 },
    builds:
      "A phone stands on a pale beige desk playing the live video. Keycaps fly in one by one and spell the sentence row by row before it. Each new row pushes the old ones back until they vanish under the phone. The main word's special keys each recolour the video on the phone as they land.",
    material:
      "Semi-matte plastic keys (roughness 0.5, thin clear coat) on a dark, slightly metallic base (#1c1d20). Orange #ff5a1f, off-white #f1efe8, dark grey #2c2e33; the main word's keys are glossier: #e3342c, #ffc42e, #13a59a, #2f63f0, #f48fb4. Dark metal phone, beige desk (#d9d5cb), orange LED under the keys (#ff7a2e).",
    type: "Inter Black capitals printed flat on the key tops. The main word uses five faces: Rubik, Holtwood One SC, DynaPuff, Archivo Expanded, DM Serif Display.",
    light:
      "Warm key from the upper front left (#fff4e2), cool sky light (#e9f1ff), weak fill, and a faint studio reflection. Soft shadow on the desk.",
    camera:
      "38° lens looking down 24°. It swings 7.4° → 6.9° → −6.9° → −9.7° → −3.4° → 0°, creeps in, then dives 46% closer over the last 6 frames. It tips almost invisibly on every hit.",
    speaker: "On the phone's screen as live video. The camera flies into the screen at the end.",
    motion: [
      "A key flies in from the viewer's side in 5 frames at an even speed, on a high arc, tumbling.",
      "The first letter sets off 6 frames before the word and lands 1 frame before it; the rest follow every 0.7–1.25 frames.",
      "On landing the key presses in and springs back (4.5 Hz, damping 9), up in 2 frames with 37% overshoot.",
      "The LED under it flashes (1.85) and falls to a dim glow (0.35) in about 12 frames.",
      "A new empty row slides in 7 frames early over 6 frames, outCubic; old rows step back in 5.5 frames with a slight overshoot.",
      "Each main-word key gives the phone a new look: red duotone, yellow halftone, teal poster, blue duotone, black and white. The original returns about 8 frames later.",
    ],
    exit: "The camera flies into the phone in 6 frames, inOutCubic, until the live video fills the frame.",
    titles:
      "A keyboard tilted 58° rises before the speaker on a spring (1.7 Hz, damping 13.5) and rocks ±5.7°. In a list each word is a new keyboard, 5 frames early. It sinks in 4 frames; the closing one stays.",
    captions:
      "A dark keyboard at the foot of the picture, one key per word, Inter ExtraBold up to 100 px. The spoken word's key presses in 14 px and lights up in 2 frames (#ffb060); unspoken words sit at 42%. Keywords get coloured keys. Up to 3 words, 1 line.",
    ae: "Model the key in Cinema 4D and import it as a 3D model. The fly-in is 5 frames of Position and Rotation keys, 1.25 frames per letter, with a spring expression on the press. The phone's screen is a precomp of the video that the camera dives into; the LED is an orange layer with Glow.",
    resolve:
      "In Fusion the key is an FBXMesh3D with its letter on an ImagePlane3D, both under one Transform3D, keys 1.25 frames apart. The phone's screen is an ImagePlane3D of the video and the Camera3D ends on it. SoftGlow for the LED, SpotLight for shadows.",
    code: "Three.js rounded-box keycaps with a letter texture on top, instanced per letter and driven by landing frames. The phone screen is a VideoTexture with a small shader for the recolours. Match the final camera to the screen plane so the cut is seamless.",
  },
  {
    id: "anime-impact",
    name: "Anime Impact",
    tagline:
      "Ink-outlined words slam in over speed lines and you are drawn, like an anime opening.",
    theme: "Eras & worlds",
    placement: "Full frame",
    bestFor: ["High energy", "Sport", "Challenges", "Pop culture"],
    fonts: ["Kanit", "Bangers", "Protest Guerrilla", "DynaPuff"],
    palette: ["#fff25a", "#ff9d00", "#d61f26", "#1fc9ff", "#ff4fa0", "#7a1fd6", "#0b0a10"],
    grade: { exposure: 0.3, contrast: 1.16, saturation: 1.18, temperature: -0.08, tint: 0 },
    builds:
      "Three drawn scenes joined by cuts. First a slanted block word before yellow speed lines with a black strip below. Then a word slams in, a blade slices it in two and a slanted band with the speaker's eyes slides across. Last, a purple charge-up bursts into the main word, which changes colour and lettering every 4 frames.",
    material:
      "Drawn 3D blocks: two tones split by a zigzag, a white glint, a dark side and a thick ink outline (#0b0a10). Sets of light, dark and side: yellow #fff25a, #ff9d00, #d61f26; cyan #efffff, #1fc9ff, #1346d6; pink #ffeaf7, #ff4fa0, #7a1fd6; green #f8ffd2, #74e03a, #0e7f4a. Blocks are 1.3–1.8 times as deep as they are tall.",
    type: "Kanit Black capitals as tilted, extruded blocks; the main word also appears in Bangers, Protest Guerrilla and DynaPuff. Small words sit on a slanted black strip in white or yellow (#ffe600).",
    light: "No real light, one painted direction from the upper front left. No cast shadows.",
    camera:
      "Locked, shaking only on impacts. The drive comes from slanted words, cuts and speed lines.",
    speaker:
      "Live footage turned into a drawing: three tones (#241a3c, #cf8468, #ffe4c8), an 8 px ink outline, a flaming aura in the last scene.",
    motion: [
      "Slam: the word appears 2 frames early at 170%, then 93, 105 and 100%, each drawing held for 2 frames with nothing in between.",
      "In place it keeps growing 0.16% a frame, up to 5%.",
      "The sliced word opens on two black and white negative frames before a red ground; the blade cuts at 24° and the halves slip about 60 px apart on the next drawing.",
      "The eye band slides in from the right in 4 frames, outCubic.",
      "The main word bursts out over three black and white drawings, then colour, changing colour and lettering every 4 frames.",
      "Shake on every heavy word: up to 34 px and 1.2°, gone in 10 frames.",
      "Everything steps every 2 frames (15 drawings a second), no motion blur.",
    ],
    exit: "In the last 5.5 frames, inCubic, the main word flies into the camera while the others leave up and down. A jagged hole opens in the drawing and the drawn speaker becomes the real one.",
    titles:
      "The same slam on the wall behind the speaker with a 17-point coloured burst under each big word and half the shake. Hard cut out.",
    captions:
      "A slanted black plate with a 7 px white border and a blue stripe (#23b7ff), Kanit Black up to 122 px. It slams in from alternating sides, 1000 px in 3 frames, 16 px overshoot, with a negative flash on the third frame. Later words drop from 190% in 4 frames. Up to 3 words, 1 line.",
    ae: "Extrude the text with the Cinema 4D or Advanced 3D renderer and put a fatter black copy behind it as the outline. Use Hold keyframes on Scale (170, 93, 105, 100) and Posterize Time at 15 over everything. Speed lines are Fractal Noise and Polar Coordinates; use Roto Brush and Cartoon on the speaker.",
    resolve:
      "In Fusion, Text3D with a deep extrusion and a larger black copy behind, size keys set to Step In. Speed lines are FastNoise and CoordinateSpace. Magic Mask the speaker, then ResolveFX Abstraction and Edge Detect.",
    code: "Quantise time to 2 frames. Draw words as offset SVG copies for the extrusion with a thick stroke behind. Speed lines are random wedges reseeded per drawing. For the speaker, a shader that posterises luma to three tones and draws an outline from the matte edge.",
  },
  {
    id: "magazine-flip",
    name: "Magazine Flip",
    tagline:
      "Fashion pages flip in three strips, every page set differently, and you are the photo.",
    theme: "Paper & print",
    placement: "Full frame",
    bestFor: ["Fashion", "Premium", "Beauty", "Brands"],
    fonts: [
      "Playfair Display",
      "Archivo",
      "DM Serif Display",
      "Anton",
      "Rubik",
      "Oleo Script",
      "Holtwood One SC",
    ],
    palette: ["#e8e0d2", "#e23a1e", "#2342d4", "#f4b3c5", "#d3ec5a", "#f5b521", "#141416"],
    grade: { exposure: 0.3, contrast: 1.06, saturation: 0.72, temperature: 0.05, tint: 0 },
    builds:
      "A spiral-bound magazine cover fills the picture, cut across into three strips: hat, face, body. Each strip flips on its own, so the speaker is always assembled from several issues. Words sit on the top strip behind the head and on the bottom strip over the clothes. There are about 19 flips in under 3 seconds, and the last three uncover the live picture.",
    material:
      "Semi-gloss magazine paper (roughness 0.5) with a matte off-white back (#e9e5db). Issue colours #e8e0d2, #e23a1e, #2342d4, #f4b3c5, #d3ec5a, #f5b521, #141416. Dark wire spiral (#17171a), beige desk.",
    type: "Printed type, a different face per issue: Playfair Display Black, Archivo Expanded Black, DM Serif Display Italic, Archivo Extra Condensed Black, Anton, Rubik Black, Oleo Script Bold, Holtwood One SC.",
    light:
      "Warm key from the upper front left (#fff3e0), cool sky light (#e6eeff), weak fill. Pages cast shadows on each other and light the printed speaker.",
    camera:
      "30° lens from the reader's side, slightly low. It pans from 11.5° to −2.9° over 72 frames, smoothstep, then to 0°, and closes in 13% over the last 11 frames, inOutCubic.",
    speaker:
      "Live footage cut out onto the cover, with a different print per strip: full colour, black and white, blue duotone, halftone, five-tone poster.",
    motion: [
      "Flip: a strip turns on its left edge from 0 to 177° in 7 frames, smoothstep, bending as it goes.",
      "It starts 3.5–4.5 frames before the word, so the word is visible when it is spoken.",
      "The three strips start 0.5–1 frame apart.",
      "The main word changes four times, about every 4 frames, a new face each time.",
      "The last three pages are quicker: 5.2 frames.",
      "No spring and no per-letter delay.",
    ],
    exit: "The last three pages turn 0.4 frame apart with the live picture under them, while the camera squares up and the picture fills the frame, 5.9 frames in all.",
    titles:
      "Spiral paper strips open on the wall behind the speaker, 5–6 frames early, bending out from their left edge in 7 frames. A list is one pad that flips. Hard cut out.",
    captions:
      "A spiral notepad, 852 px wide and tilted 1.4°, Playfair Display Black up to 116 px. Each caption is a flip: 6 frames, inOutCubic, to 172°, about 3 frames early. Words slide up 36 px in 5 frames. Page colours change. Up to 3 words, 1 line.",
    ae: "Cut the cover into three horizontal precomps, move each anchor to the left edge and rotate Y from 0 to 177° in 7 frames. CC Page Turn or Bezier Warp bends the paper. Roto Brush the speaker; Tritone, Posterize and a dot pattern in Hard Mix make the prints.",
    resolve:
      "In Fusion each strip is a finely subdivided ImagePlane3D, bent with Bender3D and turned with Transform3D, Pivot on the left edge. Magic Mask the speaker, ColorCurves for the prints, sEllipse, sGrid and sRender for halftone dots, a SpotLight for shadows.",
    code: "Three.js planes with enough segments to bend in the vertex shader as a function of the flip angle. Render each issue strip to a canvas texture: ground colour, word, speaker matte with its print filter. Queue flips as {strip, startFrame, issue}.",
  },
  {
    id: "seventies",
    name: "Seventies",
    tagline:
      "A painted rainbow stripe runs along the wall, writes the words and ends up framing you.",
    theme: "Eras & worlds",
    placement: "Full frame",
    bestFor: ["Music", "Food & drink", "Lifestyle", "Nostalgia"],
    fonts: ["Custom multi-line stroke", "Caprasimo"],
    palette: ["#3b1a0d", "#c2410c", "#ef8a24", "#f6c75a", "#fbeacb", "#23787a", "#b0305c"],
    grade: {
      exposure: 0.04,
      contrast: 0.86,
      saturation: 0.92,
      temperature: 0.32,
      tint: 0.05,
      wash: "#D98A2B at 12%",
    },
    builds:
      "Four painted stripes run along a cream wall: they start over the first word, go down the right side, cross to the left and finally frame the live picture. The same stripes write the words as stepped lacquer relief while the camera travels down the wall. The last words are written on the live picture.",
    material:
      "Semi-gloss lacquer (roughness 0.42) on matte cream plaster (#efdcb6, 0.92). A big letter has four steps: brown #3b1a0d, rust #c2410c, orange #ef8a24, cream #fbeacb. The main word gets a colour family per letter: rust, petrol (#23787a), burgundy (#b0305c), mustard (#f3c53a), green (#5c7f2b). Relief depth is 12–14% of letter height.",
    type: "Your own single-line alphabet in capitals: four ever narrower stripes follow each line, large letters stretched tall. Small words plain brown, the last words cream.",
    light:
      "Warm key from the upper front left (#ffe6bd) travelling with the camera, cool sky light (#dfeaff), warm fill. The relief casts shadows on the wall.",
    camera:
      "It travels down the wall, swinging −24.1° → 9.2° → 17.2° → 5.7° → 0°, looking up at first, down in the middle and square on at the end, then drops 47% closer over the last 6 frames.",
    speaker:
      "Live picture at the foot of the wall, framed by the stripes; the camera goes into it.",
    motion: [
      "Each letter draws along its own line in 7.5 frames, outCubic, starting 3 frames early. The first word starts 6.5 frames early so it is nearly done on frame 0.",
      "0.7 frame between letters for words of 5 or more, 1 frame for shorter ones.",
      "Inner stripes run 9% behind the outer ones, so the line builds step by step.",
      "Colours cycle through the main word's letters and stop 6–11 frames after it is spoken.",
      "The big stripe reaches the bottom right by frame 35, crosses left by 46 and closes round the live picture by 71.",
    ],
    exit: "The camera enters the framed live picture in 5.9 frames, inOutCubic, until it fills the frame.",
    titles:
      "A cream lacquer board drops behind the speaker on a spring (1.7 Hz, damping 10), righting itself from a 6.9° tilt. Stripes run round its edge in 13 frames and words write on in 8. Hard cut out.",
    captions:
      "Caprasimo up to 142 px with five ever wider outlines (#f7e2b0, #f3ae3d, #e4702a, #b5361a, #4a1f12). The word rises 90 px on a spring (2.7 Hz, damping 9), about 2 frames early, and the outlines open outwards 1.05 frames apart. Film dust and a warm wash over the footage. Up to 3 words, 1 line.",
    ae: "Draw each letter as one line on a shape layer and stack four copies with strokes at 100, 73, 46 and 19% width. Trim Paths draws them in 7–8 frames, 0.7 frame per letter. Drop Shadow for the steps; move the camera down the wall in 3D.",
    resolve:
      "In Fusion each letter is four Backgrounds with Polygon masks of ever smaller Border Width; Write On draws the line. Shadow for the steps, all on an ImagePlane3D. The Camera3D travels down the wall and ends on the footage's ImagePlane3D.",
    code: "SVG paths stacked four times with decreasing stroke-width and stroke-dashoffset by frame, inner copies offset by 9%. Put the wall on a Three.js plane, or use a CSS 3D camera, and place the live video in a rounded frame at its foot.",
  },
  {
    id: "eighties",
    name: "Eighties",
    tagline: "Chrome words shoot out of a grid horizon in neon light, on a worn VHS picture.",
    theme: "Eras & worlds",
    placement: "Full frame",
    bestFor: ["Music", "Nightlife", "Gaming", "Nostalgia"],
    fonts: ["Exo", "Molle"],
    palette: ["#c4164a", "#0f49d8", "#2f8dff", "#ff4fae", "#6eb2ff", "#f0faff", "#02040c"],
    grade: { exposure: 0.05, contrast: 0.8, saturation: 1, temperature: 0.08, tint: 0.06 },
    builds:
      "Night space, a glowing blue horizon and a running blue grid with the cut-out speaker in front. Chrome words shoot out of the horizon and stop behind the speaker, one screen per phrase; on a change the old ones rush past the camera. At the end the real room arrives from the horizon in the same way, as a tile.",
    material:
      "Painted chrome: blue sky, white horizon line and sand desert as a gradient on the face, bevelled edges. Sides red (#c4164a), blue for the main word (#0f49d8). Large words are 1–1.5 times as deep as tall. They reflect in the grid at 42%.",
    type: "Exo Black Italic capitals, extruded with a bevel. The main word is a script: Molle Italic.",
    light:
      "The chrome is painted, not lit. Two painted rims outline the speaker, blue left (#57a4ff) and pinkish red right (#ff4e94), brighter on every big word.",
    camera: "Holds its distance without turning or zooming, drifting slightly sideways.",
    speaker:
      "Cut out before the grid with a night grade and rims on both sides; words stop above and behind the head. The night light fades off in the last 5 frames.",
    motion: [
      "Fly-in: a word arrives from far depth in 8 frames, outExpo, starting 5 frames early; when it is spoken almost no distance is left.",
      "Word by word, no spring or per-letter delay, creeping towards the viewer once in place.",
      "A blue streak (#2f8dff) trails back to the horizon and catches up in 11 frames, outCubic.",
      "A white glint crosses the word in 8.5 frames, starting half a frame after it is spoken; a star flares at the end of big words 4.5 frames after.",
      "Screen change: old words fly past the camera in 5 frames, inCubic, starting 3.5 frames before the next line.",
      "The grid surges forward on every arrival over 11 frames, smoothstep.",
    ],
    exit: "The last words fly out past the camera in 5 frames, inCubic, while the real room arrives from the horizon in 8.4 frames as a tile, straightening from 17°.",
    titles:
      "The room darkens in 4 frames (#02040c, 74%) and words arrive from the camera's side onto the wall, the same 8 frames outExpo. Light returns over the last 2 frames; the closing title stays.",
    captions:
      "Chrome Exo Black Italic up to 146 px: blue sky above, pink ground below, a 9 px pink side. It flies in from 240% and 270 px lower in 7 frames, outQuint, about 3 frames early, with 12 ghost copies. A tape counter, CRT lines and colour split over the footage. Up to 3 words, 1 line.",
    ae: "Exo Black Italic extruded and bevelled in the Advanced 3D renderer, with an Environment light made from a blue, white and sand gradient. Z Position arrives in 8 frames, exponential ease-out, Motion Blur on; CC Radial Fast Blur makes the streak. The grid is the Grid effect on a 3D plane with Glow.",
    resolve:
      "In Fusion, Text3D with extrusion and bevel and a gradient Background as the face material; Transform3D carries Z over 8 frames. Draw the grid with sRectangle, sGrid and sRender on a flat ImagePlane3D. SoftGlow for light, DirectionalBlur in Zoom mode for the streak, Magic Mask for the speaker.",
    code: "Three.js extruded letters with a matcap or gradient shader for the painted chrome, a shader grid plane scrolling to the horizon, and bloom. Key z with an exponential ease. Finish with a VHS pass: scanlines, chroma offset, slight noise.",
  },
];
