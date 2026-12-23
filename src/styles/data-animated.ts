import type { BuiltStyle, StyleImage } from "./types";

const CUTOUT_LIGHT = "soft light from the upper left";
const ON_GREEN =
  "Background: perfectly flat, even chroma green #00FF00, no floor, no shadow, no logo, no text.";

/** A subject to cut out of a flat green background. */
export const cutout = (name: string, subject: string): StyleImage => ({
  name,
  prompt: `${subject} Whole subject in frame with a margin on all sides, ${CUTOUT_LIGHT}. ${ON_GREEN}`,
  cutout: true,
});

/** The painting the museum style repeats in other hands. */
const PAINTING: StyleImage = {
  name: "The painting",
  prompt:
    "Impressionist oil painting with thick visible brush strokes: a desk with an open laptop and a film strip flying out of it into a swirling orange, yellow and deep blue evening sky, strong diagonal lines, vivid, full bleed, vertical, no people, no frame, no text.",
};

/**
 * Styles that are animated from the first frame to the last. In the three
 * collage styles only the voice of the video is used, and generated pictures
 * tell the story; in the other three the person stays on screen.
 */
export const ANIMATED_STYLES: readonly BuiltStyle[] = [
  {
    id: "studio-collage",
    name: "Studio Collage",
    tagline: "Cut-out objects and tight black words on a light studio wall, with one loud yellow.",
    theme: "Objects & type",
    placement: "Full frame",
    bestFor: ["Explainers", "Tech", "Agencies", "Voice-over"],
    fonts: ["Inter Tight"],
    palette: ["#f4f4f3", "#d9d9d8", "#a5a5a5", "#f4ee2e", "#242424", "#e03a2a"],
    continuous: true,
    voiceOnly: true,
    images: [
      cutout(
        "Statue with a laptop",
        "Studio photo of an aged bronze statue of a seated bearded ancient philosopher in a draped robe, chin on his hand, working on a modern plain dark laptop with a blank lid.",
      ),
      cutout(
        "Someone walking",
        "Full-length studio photo of a fictional woman of around 40 with short curly dark hair in a loose dark navy suit and flat shoes, mid-stride walking to the right, carrying an oversized roll of film strip under one arm.",
      ),
      cutout(
        "Old computer",
        "Studio photo of an old 1980s off-white all-in-one desktop computer with a chunky keyboard in front, three-quarter view from slightly above, its screen a plain flat warm yellow.",
      ),
      cutout(
        "Film reel",
        "Studio photo of a black metal 35 mm film reel with its film uncurling at the bottom right, seen straight from the front.",
      ),
      cutout(
        "Pointing hand",
        "High-contrast black and white photo of a man's hand pointing to the left with the index finger, black suit sleeve and white cuff running out of the right edge of the frame.",
      ),
      cutout(
        "Scissors",
        "Studio photo of old dark iron tailor's scissors standing upright, half open, points up.",
      ),
      cutout(
        "Facepalm",
        "High-contrast black and white photo of a white marble bust of a bearded ancient Greek man covering his face with one hand, on a square plinth.",
      ),
      cutout(
        "Television",
        "Studio photo of a small 1970s cream plastic television with two antennas, seen straight from the front, its screen flat chroma green.",
      ),
    ],
    builds:
      "A light grey studio with no floor line. Every phrase gets one cut-out object standing on one flat yellow shape (a square, a ball, a half panel) and one large word. The object stands for what I name: a reel for a clip, scissors for a cut, a statue hiding its face for something I don't like. The next phrase whips the whole set away.",
    material:
      "Background: a soft radial gradient from #f4f4f3 in the middle to #a5a5a5 in the corners. Yellow shapes: flat #f4ee2e; a ball gets a light spot in the upper left and a darker lower edge. Objects: photographic cut-outs, some in colour and some in black and white. Small details: four thin corner brackets, blocks of four short lines at 45% like unread notes.",
    type: "Inter Tight Bold, lowercase apart from names, #242424, letter spacing −5.5%. The main word is 170–250 px, the small words 70–110 px, and they sit so close that they almost touch. The main word may overlap a shape or an object's edge, never a face.",
    light:
      "Soft light from the upper left. Each object drops two shadows: 34 px down with 26 px blur at 34%, and 6 px down with 6 px blur at 22%.",
    camera:
      "A slow 5% push in during every scene. Once, on the name of the product, the camera pushes 2.75× into the screen of the old computer, and the name stands on its yellow screen.",
    speaker: "One generated cut-out per phrase, 55–80% of the width of the frame.",
    motion: [
      "Scene change: the old set leaves in 4 frames with a 22 px blur and a 260 px slide, and the new one arrives in 9 frames from 420 px away with a 26 px blur, expo ease out. Change the direction every time.",
      "Opening: the word STYLE stands behind the statue with three fainter copies stepping up behind it, and the whole set turns from −11° to 0° in 26 frames.",
      "Words come in from a 6-frame blur, each on the moment it is spoken.",
      "Objects do what the word says: the scissors close and the yellow square splits in two; the finger presses the ball and it squashes to 80% for 8 frames with a ring running off it; the television changes picture every 7 frames.",
      "A list slides sideways, one object per item, 1080 px in 10 frames with a strong blur, then the camera pulls back to 37% and shows all of them together.",
      "On a “don't”, a red line (#e03a2a, 13 px) is drawn through the words in 6 frames.",
    ],
    exit: "Every scene leaves with the blur whip, on the cut. The last one holds still.",
    titles:
      "The words are in every scene from start to finish: the lead-in small at the top left, the main word large under it, and what is left over below the object.",
    captions:
      "These words are the captions, exactly as I say them. The top line starts around y 330, the bottom line around y 1450.",
    ae: "One precomp per phrase, 3D layers off. Put the cut-outs on shape layers, add two Drop Shadow effects to each, and whip between the precomps with position and Fast Box Blur (motion blur on). Split the square with two masks. Finish with a light Vignette and 4% Noise.",
    resolve:
      "One Fusion composition per phrase: Background with a radial gradient, sRectangle or Ellipse for the yellow, MediaIn for each cut-out with two Shadow nodes, Text+ for the words with Follower for the word timing. Whip with Transform and Directional Blur.",
    code: "One component per phrase with its first and last frame. The scene wrapper adds the slide, the CSS blur and the push; cut-outs are transparent PNGs with two drop-shadow filters. The squash, the split and the tick of the television are plain functions of the frame.",
  },
  {
    id: "museum-wall",
    name: "Museum Wall",
    tagline: "A painting in a gilded frame tells the story, under white and red italic titles.",
    theme: "Space & light",
    placement: "Full frame",
    bestFor: ["Storytelling", "History", "Luxury", "Voice-over"],
    fonts: ["Playfair Display Italic", "Sora"],
    palette: ["#8a4f30", "#120b06", "#ffffff", "#f0382b", "#f3d9a2", "#f6dc2a"],
    continuous: true,
    voiceOnly: true,
    images: [
      PAINTING,
      {
        name: "The same painting in three other styles",
        prompt:
          "The same scene and composition repainted (use the painting as the reference): 1. an early cubist oil painting in ochre, slate grey and olive; 2. an Edo-period woodblock print in indigo, pale pink and cream; 3. a 1960s pop art silkscreen in hot pink, turquoise and yellow with halftone dots. Full bleed, no frame, no people, no text.",
      },
      {
        name: "Artist's studio",
        prompt:
          "Interior of a dark 1890s artist's studio, tall arched window on the left with pale daylight, an oriental rug, a table with paint jars in the front left, and in the centre a large wooden easel holding a big vertical canvas facing the camera perfectly straight, the canvas filled with completely flat chroma green #00FF00. The upper third is dark empty wall. Moody warm light, film grain, vertical 9:16, no people, no text.",
      },
      {
        name: "Gallery wall",
        prompt:
          "Empty warm brown museum wall seen perfectly straight from the front, one brass picture lamp at the top centre throwing a soft pool of light, dark wood panelling at the bottom, dark corners, vertical 9:16, no paintings, no people, no text.",
      },
      {
        name: "White wall",
        prompt:
          "Bare white plaster gallery wall in soft daylight from the upper left, perfectly straight from the front, very subtle texture, slightly darker corners, completely empty, vertical 9:16, no floor, no text.",
      },
      cutout(
        "Gilded frame",
        "Ornate antique gilded wooden picture frame, vertical, seen perfectly straight from the front, its opening filled with flat chroma green.",
      ),
      cutout(
        "Someone from the past",
        "Full-length studio photo of a fictional man of the 1890s with a dark moustache, black frock coat and waistcoat, one hand on a wooden bellows camera on a tripod, looking at the camera.",
      ),
      {
        name: "Smoke",
        prompt:
          "Thick white and grey smoke clouds filling the whole frame on a pure black background, photographic, soft, high detail, no text.",
      },
    ],
    builds:
      "Smoke clears from an old studio, where a blank canvas on an easel is painted from left to right. From then on that painting is the hero: it hangs on a brown gallery wall in a gilded frame, is cut, repainted in another style, hung four times on a white wall, falls off its nail, and ends as a row of four versions. One scene shows a person of the period instead, with a torn yellow label.",
    material:
      "The painting: thick oil paint, set 2% behind the frame's inner edge with a soft inner shadow. Frame: real gilded wood with a shadow under it. Name plate: brushed brass (#f1d28a to #a87a2c) with dark letters. Label: torn yellow paper (#f6dc2a) with dark red letters.",
    type: "Playfair Display Italic, 800 for white words at 62–124 px and 900 for the red or gold word at 150–236 px, letter spacing −4.5%, lines almost touching and shifted left and right. Label: Sora ExtraBold, 86–98 px. On the white wall the words are nearly black.",
    light:
      "One brass lamp above the frame gives a warm pool of light, and the corners fall to dark brown. A soft dark shadow (26 px blur at 55%) sits behind the words.",
    camera:
      "Always moving, never fast: a 4–12% push in each scene. On the white wall it travels from frame to frame in 13 frames and then pulls back until all four are in view. At the end it pulls back from one frame to the whole wall.",
    speaker:
      "The painting, repainted in new styles as the story goes on, and one scene with the person of the period.",
    motion: [
      "The canvas is painted with a slanted wipe from left to right in 22 frames, starting on the third word.",
      "Every newly hung frame swings on its nail: 7° at first, dying out over about 40 frames.",
      "Words come in from a 7-frame blur, each on the moment it is spoken.",
      "On “cuts” the framed picture splits into three slanted strips that slide 46 px apart in 8 frames, and closes again 24 frames later with a short warm flash as the new style appears.",
      "On “don't like” the frame turns grey, drops to 17° on one nail in 9 frames, then falls out of the picture in 11.",
      "On “another one” the picture changes style every 6 frames, each with a 2-frame flash.",
      "Smoke rolls over the picture for 18–20 frames to hide the two biggest scene changes.",
      "A press of the camera gives a warm flash and a 12 px shake for 8 frames.",
    ],
    exit: "Scenes change under smoke or a warm flash, or in the falling of the frame.",
    titles:
      "The words are in every scene from start to finish, above the picture or below it. Exactly one word or pair of words in each sentence is red or gold and twice as large.",
    captions:
      "These words are the captions, exactly as I say them, on one to three lines, centred around y 330 or y 1500. They never cover the main part of the painting.",
    ae: "Key the green out of the easel and the frame, and put the painting in with Corner Pin. Hang the frame from an anchor point at its top edge and swing it with a decaying sine expression. Cut the strips with three masks on duplicates of the frame precomp. Lay the smoke over with Screen.",
    resolve:
      "Key the easel and the frame with Delta Keyer and place the painting with CornerPositioner. Swing the frame with a Transform whose pivot is at the top and an Expression on the angle. Use three Polygon masks for the strips, and Merge the smoke in Screen mode.",
    code: "Fit the painting into the easel once with a perspective transform and save it as a picture. A Framed component takes the picture, width and angle and turns around its top edge; the swing is 7·e^(−t/20)·cos(t/5). Strips are three copies with a clip-path. Smoke is a picture with mix-blend-mode: screen.",
  },
  {
    id: "red-documentary",
    name: "Red Documentary",
    tagline: "Black and white cut-outs and glowing serif words on blood-red paper.",
    theme: "Paper & print",
    placement: "Full frame",
    bestFor: ["Documentary", "True crime", "Finance", "Voice-over"],
    fonts: ["Gloock"],
    palette: ["#2a0205", "#8c1018", "#f6ebdd", "#0c0a09", "#ff5a45"],
    continuous: true,
    voiceOnly: true,
    images: [
      {
        name: "Red paper",
        prompt:
          "Deep blood-red paper background with fine printed grain, very dark corners, a soft slightly brighter glow in the centre, faint scratches and dust like an old documentary title card, vertical 9:16, completely empty, no text.",
      },
      cutout(
        "Shocked face",
        "High-contrast black and white studio portrait of a fictional man of around 60 with a lined face, grey stubble and thick eyebrows, only head and neck, looking straight into the camera, mouth slightly open as if caught in surprise, hard light from the left.",
      ),
      cutout(
        "Eye",
        "Extreme close-up black and white photo of one wide open human eye with its eyebrow, cut roughly out of a magazine page with scissors, uneven edges.",
      ),
      cutout(
        "Brain",
        "Antique engraved anatomical illustration of a human brain, side view, fine black ink cross-hatching, strong light and dark, no paper around it.",
      ),
      cutout(
        "Film reel",
        "Studio photo of a black metal 35 mm film reel with its film uncurling at the bottom right, seen straight from the front.",
      ),
      cutout(
        "Scissors",
        "Studio photo of old dark iron tailor's scissors standing upright, half open, points up.",
      ),
      cutout(
        "Typewriter",
        "Studio photo of an old black typewriter seen straight from the front, with a blank white sheet of paper in it and no brand name.",
      ),
      cutout(
        "Metronome",
        "Studio photo of an antique wooden metronome with its front door open and the pendulum leaning to the right.",
      ),
      cutout(
        "Film camera",
        "Studio photo of an old black 16 mm film camera with two round film magazines on top, side view, no brand name.",
      ),
    ],
    builds:
      "Dark red paper with drifting dust. For every phrase one black and white cut-out stands in the middle with a red glow around it, and one or two huge serif words slam in under it. White chalk circles, arrows and tally marks are drawn by hand on what matters.",
    material:
      "Cut-outs: black and white, contrast +25%, with a fine printed dot of 7–8 px over them at about 45%. Glow around them: 34 px, rgb(255,110,90) at 42%, plus a dark shadow below. Chalk: 11 px off-white lines with rough, broken edges. Film strips: black with small black and white frames.",
    type: "Gloock, all capitals, squeezed to 84% width, letter spacing −2%, #f6ebdd. Lead-in words 84–110 px, main words 120–350 px: as large as the frame allows. Two glows behind them: 26 px at 55% and 90 px at 45%, in warm red.",
    light:
      "A soft glow in the middle of the paper that flickers by 7% every 2 frames, and corners that fall to nearly black.",
    camera: "A slow push of 5–13% in every scene, and fast pans between the items of a list.",
    speaker:
      "A generated black and white face or object for each phrase. Only the picture on an old television may be in colour.",
    motion: [
      "Lead-in words come in from an 8-frame blur. Main words slam: from 140% to 100% in 6 frames, each on the moment it is spoken.",
      "Chalk lines are drawn in 7–14 frames right after the word, and shiver to a new shape every 4 frames.",
      "The brain beats: 4.5% larger every 21 frames. When the name appears over it, it darkens to 38% in 8 frames.",
      "The scissors come up from below, close in 6 frames, and the film strip splits into two halves that swing apart by 110 px and 7°.",
      "A list pans sideways, 1080 px in 11 frames with a 30 px blur; the metronome swings 6° each way.",
      "On a “don't”, two red chalk lines (#ff5a45) cross the words out in 7 frames.",
      "Dust: about 30 small pale flakes float upwards at different speeds, some out of focus.",
    ],
    exit: "Each scene leaves in 4 frames with a 22 px blur; the next one is already moving when it arrives.",
    titles:
      "The words are in every scene from start to finish: the lead-in above the picture, the main word below it, and the name of the product across the darkened picture.",
    captions:
      "These words are the captions, exactly as I say them. The top line sits around y 300, the main word between y 1250 and 1650.",
    ae: "Turn the cut-outs black and white with Tint and Curves, add CC Ball Action or Color Halftone at 45%, and Glow twice. Draw the chalk as shape layers with Trim Paths, Roughen Edges and Turbulent Displace stepped at 7–8 fps. Dust: CC Particle World. Finish with grain and a Vignette.",
    resolve:
      "Black and white with ColorCorrector, the dot with a FastNoise or a halftone picture in Overlay, and two SoftGlow nodes. Chalk: Polygon paths with Write On and a stepped Displace. Dust: pEmitter with pRender. Finish with FilmGrain.",
    code: "Prepare the halftone once in Python or sharp and save transparent PNGs. Chalk is SVG paths with stroke-dashoffset under feTurbulence and feDisplacementMap, with the seed stepped every 4 frames. Glows are CSS text-shadow and drop-shadow. Dust is a seeded list of divs moved by the frame.",
  },
  {
    id: "lime-punch",
    name: "Lime Punch",
    tagline: "A darkened shot, small white words and one big glowing lime line.",
    theme: "Simple captions",
    placement: "Behind you",
    bestFor: ["Talking head", "Education", "Business", "Podcasts"],
    fonts: ["Inter Tight"],
    palette: ["#c8f52a", "#ffffff", "#050605", "#ff3b30", "#fff6cf"],
    continuous: true,
    images: [
      cutout(
        "Icon for a list, one for each item",
        "Simple 3D icon of [the thing I name], made of dark green glass with a glowing lime edge, seen straight from the front.",
      ),
    ],
    grade: { exposure: -0.44, contrast: 1.12, saturation: 0.9, temperature: 0, tint: 0 },
    builds:
      "My shot goes dark around me while I stay bright. Every sentence is one small white line and one big lime line that glows, in front of my chest or behind my head. A list becomes dark green glass bars with a tick, and a doubt turns the shot black and white with a glowing ring around my face.",
    material:
      "Lime words: flat #c8f52a with a 22 px glow at 55% and an 80 px glow at 35%. Bars: dark green glass, 730×108 px, 30 px corners, a thin lime edge at 50%, a lime icon tile on the left and a tick on the right.",
    type: "Inter Tight. White words SemiBold, 76 px, letter spacing −4%. Lime words Bold, 128–230 px, −5.5%, lowercase apart from names. The two lines almost touch, and the white one is shifted to the side.",
    light:
      "The corners and the top of the shot fall by about half; my face stays the brightest thing.",
    camera:
      "Each shot starts at 106% and pushes in another 5%. The black and white shot is 12% closer.",
    speaker:
      "In place, cut out a second time and laid over the background at full brightness, so the words can stand behind my head.",
    motion: [
      "White words: out of a blur in 6 frames, each on the moment it is spoken.",
      "Lime words: slam from 140% to 100% in 6 frames, then the block drifts 3% larger until the cut.",
      "Bars slide in from 120 px on the left with a 12 px blur in 9 frames, and the tick pops 6 frames later.",
      "On a doubt: black and white from the cut, a pale yellow ring is drawn around my face in 14 frames, and a red line through the words in 6.",
      "When I talk about footage: four white corner marks, a blinking red dot with REC and a running timecode.",
      "Twice in 20 seconds, a cut is hidden by vertical blinds: thin bright and dark stripes running sideways for 14 frames.",
    ],
    exit: "The words leave in 3 frames with a 12 px blur, on the cut.",
    titles:
      "Every sentence is set this way. About half of them stand on my chest around y 1300; the strongest three or four stand behind my head around y 560, where the head may hide up to a fifth of the letters.",
    captions: "These words are the captions, exactly as I say them, one phrase at a time.",
    ae: "Cut me out with Roto Brush on a copy of the footage. Darken the lower copy with Curves and a radial mask, put the words between the two copies, and add Glow twice to the lime layer. The blinds are the Venetian Blinds effect on a white solid.",
    resolve:
      "Cut me out with Magic Mask on a second track. Darken the lower track with a Power Window, put Text+ between the tracks, and add two SoftGlow nodes. Build the blinds with a stretched Background and Duplicate.",
    code: "Three layers: the darkened footage, the words, and my cut-out from a segmentation matte. The glow is two CSS text-shadows. The blinds are a repeating-linear-gradient whose position moves with the frame. The ring and the red line are SVG paths with stroke-dashoffset.",
  },
  {
    id: "side-notes",
    name: "Side Notes",
    tagline: "You stand to one side, and your points are written down next to you.",
    theme: "Simple captions",
    placement: "Around you",
    bestFor: ["Education", "Coaching", "Lists", "Business"],
    fonts: ["Figtree"],
    palette: ["#d9f24a", "#ffffff", "#14160a", "#0a0a08"],
    continuous: true,
    images: [
      {
        name: "Cards behind me, six to eight",
        prompt:
          "Vertical picture of [an example of what I talk about], one clear subject, dark background, cinematic light, all in one matching colour mood, no text, no logo.",
      },
    ],
    grade: { exposure: -0.5, contrast: 1.08, saturation: 1, temperature: 0, tint: 0 },
    builds:
      "I am moved to one side of the frame, and the free side becomes a page of notes that is written as I speak: small white lines, one big lime line, a word on a lime highlight, a word in a drawn box. When I talk about many things, a strip of picture cards runs behind my head.",
    material:
      "Lime highlight: flat #d9f24a, 12 px corners, dark text. Box: a 3 px white line with 22 px corners and 7% white inside. Icon tiles: 122 px, lime glass at 8–34% with a lime edge. Cards: 196×348 px pictures with 22 px corners and a soft shadow.",
    type: "Figtree. Small lines Medium, 60 px, white. Big line ExtraBold, 102–122 px, lime, letter spacing −4%. A number in a box is 230 px. All left-aligned when I am on the right, right-aligned when I am on the left.",
    light:
      "The background is darkened to about 70% and only slightly blurred, 4 px: the room stays easy to recognise. A gradient darkens the top third and the side of the notes further, so the words are easy to read. I stay sharp and at full brightness. Pull the edge of my cut-out 2 px in and soften it, so no light rim shows around me.",
    camera:
      "The shot is 137% large and moved about 190 px to one side. It pushes in 5% more until the cut. Change sides every two or three cuts, always on a cut.",
    speaker: "Off-centre, cut out and laid over the darkened background and the cards.",
    motion: [
      "Words come in from a 6-frame blur, each on the moment it is spoken. Lines that are already there never move.",
      "The highlight grows from the left in 9 frames, 2 frames before its first word.",
      "The box is drawn around the words in 12–14 frames.",
      "Icon tiles pop from 60% with a small overshoot in 10 frames, and their word slides in from 70 px.",
      "The cards rise one after another, 2 frames apart, and the strip moves 260 px to the left over 80 frames.",
    ],
    exit: "The whole page leaves in 3 frames with a 9 px blur, on the cut.",
    titles:
      "One page of notes for each sentence or cut: three or four lines, starting around y 330, always on the free side and above my shoulder.",
    captions:
      "The notes are the captions, exactly as I say them, and stay until the page is full. Never put a line over my face.",
    ae: "Cut me out with Roto Brush, scale both copies from one null and darken the lower one with Curves and a gradient and give it a 4 px Fast Box Blur. Make the highlight a shape layer scaled from its left edge and the box a stroke with Trim Paths. Put the cards between the two copies.",
    resolve:
      "Cut me out with Magic Mask on a second track and move both tracks together with an adjustment of zoom and position. Darken the lower one with a gradient and give it a very light blur. Use Text+ with sRectangle masks for the highlight and the box, and place the cards on a track in between.",
    code: "The same transform on the darkened footage, with a 4 px CSS blur, and on my cut-out. Notes are a flex column whose lines keep their place from the first frame, so nothing jumps when a word appears. The box is an SVG rect with stroke-dashoffset; the strip is a flex row between the two layers.",
  },
  {
    id: "three-steps",
    name: "Three Steps",
    tagline: "A counter, a big fading number and a phone that shows each step.",
    theme: "Objects & type",
    placement: "Around you",
    bestFor: ["Tutorials", "Apps", "How-to", "Launches"],
    fonts: ["Sora"],
    palette: ["#ddf247", "#ffffff", "#12140a", "#33420c", "#7d9a1c"],
    continuous: true,
    images: [
      {
        name: "Pictures on the phone, one for each thing shown",
        prompt:
          "Vertical picture of [what the app or the step shows], one clear subject, clean and bright, no text, no logo.",
      },
    ],
    grade: { exposure: -0.6, contrast: 1.08, saturation: 1, temperature: 0, tint: 0 },
    builds:
      "The hook says how many steps there are, with a huge number. Every step then has a counter at the top, its number, a two-line headline and a round pill with an icon. Between the steps the shot cuts to a 3D phone on a dark green dotted background that shows what I am talking about.",
    material:
      "Numbers: lime at the top, fading to nothing at the bottom. Pill and counter: flat #ddf247 with dark signs. Icon tiles: dark green, 40 px corners, a thin lime edge. Phone: a grey metal edge, black bezel, and my own app or a simple dark interface with lime buttons.",
    type: "Sora. Number ExtraBold, 430–520 px. Headline: small line Medium 56 px in white, big line ExtraBold 70–148 px in lime. Captions Bold, 62 px, white, letter spacing −3.5%.",
    light:
      "Behind me the shot is darkened to about two thirds and only slightly blurred, 4 px. The top third falls almost to black under the headline. Pull the edge of my cut-out 2 px in and soften it, so no light rim shows around me. The phone scene is lit by a green glow from the lower right corner.",
    camera:
      "My shots push in 5%. The phone turns slowly from one side to the other, 25–38° in all, over the whole cut-away.",
    speaker:
      "In the lower two thirds, cut out and at full brightness, with the number and the headline above my head. In the phone scenes my footage can play on the phone.",
    motion: [
      "Opening, from the very first frame: the big number counts 1, 2, 3 with 5 frames each and the last one pops from 72% with an overshoot, the small line slides in word by word from 70 px on the right, 3 frames apart, and the lime line pops from 55% with a short glow at frame 19. Everything has landed by frame 30.",
      "A new step: the counter's dot pops from 60% with an overshoot in 9 frames, the number rises 110 px in 11, the headline slides in from the right by 40 px, and the pill pops 4 frames later.",
      "The phone comes up from 500 px below in 14 frames, expo ease out.",
      "On the phone, things happen on the word: the wall scrolls, a switch turns lime, the picture zooms by 28%, a button is pressed to 94%.",
      "A cursor glides to the button in 16 frames and shrinks to 82% while it presses.",
      "Captions rise 14 px and fade in within 4 frames.",
    ],
    exit: "Steps and phone scenes change on a hard cut.",
    titles:
      "The headline sums up the step in two to five words and does not have to be what I say. The counter always shows how many steps are left. Use as many steps as I name, from two to five.",
    captions:
      "Under the headline and the phone, my words run as plain white captions, 2 to 4 words at a time, exactly as I say them: around y 1375 on my shots, above the phone at y 272 in the phone scenes. The headlines are the labels.",
    ae: "Fill the numbers with a Gradient Ramp and an alpha matte. Build the phone from a rounded shape and the screen precomp in 3D, both parented to one null that turns around Y, with a camera at 50 mm. Cut me out with Roto Brush for the shots with a headline.",
    resolve:
      "Text+ with gradient shading for the numbers. Phone: an ImagePlane3D with rounded corners and the screen as its texture, turned with Transform3D. Cut me out with Magic Mask on a second track.",
    code: "The phone is a CSS 3D transform: perspective 2600 px, rotateY from the frame, with the screen as normal React inside. The number uses background-clip: text with a gradient. The counter, the headline and the pill read one list of steps with their first frames.",
  },
];
