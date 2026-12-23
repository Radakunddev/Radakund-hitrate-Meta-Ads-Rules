import { cutout } from "./data-animated";
import type { BuiltStyle } from "./types";

/**
 * The feminine styles: beauty, fashion and lifestyle looks. Three of them use
 * only the voice and tell the story in generated pictures; in Soft Glam and
 * Blush Rise the person stays on screen, and Glow Diary leaves the whole footage as filmed.
 */
export const BEAUTY_STYLES: readonly BuiltStyle[] = [
  {
    id: "silk-petals",
    name: "Silk & Petals",
    tagline: "Champagne silk, falling petals and glass drops, like a luxury skincare film.",
    theme: "Beauty & glam",
    placement: "Full frame",
    bestFor: ["Beauty", "Skincare", "Wellness", "Girly", "Voice-over"],
    fonts: ["Cormorant Garamond"],
    palette: ["#f6e2dc", "#fbece6", "#e8b9b4", "#6b3a41", "#b98a5a", "#ffffff"],
    continuous: true,
    voiceOnly: true,
    images: [
      {
        name: "Silk, the background of most scenes",
        prompt:
          "Full-frame photo of pale champagne pink silk fabric in soft flowing folds, bright airy morning light from the upper left, very gentle shadows, smooth calm area in the upper half, completely empty, vertical 9:16, no text.",
      },
      {
        name: "Face",
        prompt:
          "Luxury skincare campaign portrait of a fictional adult woman of around 30 with slicked-back dark hair, face in soft three-quarter profile with closed eyes, dewy glowing skin with natural texture, pale champagne pink background, bright airy light, her face in the lower half of the frame and calm empty background above, vertical 9:16, no jewellery, no text.",
      },
      {
        name: "Petal macro",
        prompt:
          "Extreme macro photo of pale pink peony petals filling the frame, a few clear round dew drops on them, bright soft daylight, translucent petal edges with fine veins, creamy and delicate, vertical 9:16, no text.",
      },
      {
        name: "Cream swirl",
        prompt:
          "Full-frame macro photo of a thick smooth swirl of pale pink skincare cream, glossy soft peaks and ridges spiralling around the centre, bright soft daylight, seen from directly above, vertical 9:16, no container, no text.",
      },
      cutout(
        "Bottle",
        "Studio photo of a minimalist frosted opaque pale pink glass serum bottle with a polished gold dropper cap, standing upright, seen straight from the front, blank without any label.",
      ),
      cutout(
        "Peony",
        "Studio photo of a single large blush pink peony flower in full bloom without stem or leaves, seen straight from the front, delicate layered petals.",
      ),
      cutout(
        "Four loose petals, cut apart afterwards",
        "Studio photo of exactly four separate loose pale pink rose petals, each curled differently, far apart from each other in a 2 by 2 arrangement, none touching.",
      ),
    ],
    builds:
      "One calm scene per phrase, all in the same champagne pink world. The picture shows what I name: a bottle floats up among glass bubbles, a drop falls into the cream and bursts into smaller ones, a portrait in an arch parts down the middle on “cut”. Petals drift through nearly every scene and tie them together.",
    material:
      "Real photos of silk, cream, petals and skin. Drops and bubbles: round, clear glass with a white spot in the upper left, a bright lower rim and a soft pink shadow. Labels: rounded bars of milky glass with a 2 px white edge. Picture frames: tall arches with a thin gold line (#b98a5a) 16 px outside them.",
    type: "Cormorant Garamond, #6b3a41. Lead-in words Medium 108 px; main words Italic 176–280 px with −4% letter spacing. Sentence case, always centred, never a heavy weight.",
    light:
      "Bright, airy morning light from the upper left, with a faint warm veil over that corner. Shadows are pink-brown, soft and wide, never grey.",
    camera: "A slow push in of 3–14% in every scene. No shakes, no whips, no fast zooms.",
    speaker:
      "One object or portrait per phrase in the lower two thirds, and four to seven petals falling in front of it, never over a face or a main word.",
    motion: [
      "Scene change: the old scene fades to #fbece6 in its last 6 frames while the new one comes up over 10 frames.",
      "Words come in from a soft blur in 12 frames, each on the moment it is spoken.",
      "Petals fall 3–6 px a frame, sway 70 px from side to side and turn over by squeezing their width between 45% and 100%.",
      "The bottle rises 420 px and turns from −34° to 13° in 50 frames, slowing down all the way, then floats by 16 px. Twelve bubbles spread from behind it, 1 frame apart.",
      "The drop falls for 14 frames, speeding up, wobbles for 4, then bursts into 17 small ones that spread for 20 frames and float.",
      "For something I don't like, the peony loses its colour in 24 frames and drops four petals.",
      "A list: glass bars rise 60 px one under the other, each on its word, with a petal on its corner.",
      "Closing: a tilted row of bottles in four soft shades glides in from the right in 30 frames and keeps drifting.",
    ],
    exit: "Every scene melts into the next. The last one keeps drifting until the end.",
    titles:
      "The lead-in stands small at the top, the main words large in italics under it, and what is left over at the bottom.",
    captions:
      "These words are the captions, exactly as I say them. The top line starts around y 280, the bottom line stays above y 1635.",
    ae: "One precomp per phrase, crossfaded over a #fbece6 solid. Petals: four layers in 3D with a looping position, a wiggle on X and a turn around Y. Drops: a circle with CC Sphere or a radial gradient, an inner glow and a soft Drop Shadow; if you have the time, let a displacement map bend the picture behind them. Finish with 3% Noise.",
    resolve:
      "One Fusion composition per phrase, joined with Dissolves. Petals through pEmitter with the four pictures as an image group, or four Transforms with expressions. Drops: Ellipse masks with a radial Background and a Displace on the picture behind. Text+ with Follower and a soft blur for the words.",
    code: "One component per phrase with its first and last frame, wrapped in a dissolve. Petals and bubbles read their place, size and speed from a seeded random, so each frame is the same every time. A drop is a div with a radial gradient, two inset shadows and one outer shadow.",
  },
  {
    id: "rouge",
    name: "Rouge",
    tagline: "Dark satin, red lipstick and big italics, with every cut smeared across the frame.",
    theme: "Beauty & glam",
    placement: "Full frame",
    bestFor: ["Makeup", "Beauty", "Fashion", "Luxury", "Voice-over"],
    fonts: ["Bodoni Moda"],
    palette: ["#0a0204", "#5a1020", "#d3132b", "#f7ebdd", "#d8a94e", "#f0b3bd"],
    continuous: true,
    voiceOnly: true,
    images: [
      {
        name: "Satin, the background of most scenes",
        prompt:
          "Full-frame photo of oxblood red satin fabric in soft diagonal folds, low-key light from the upper left, deep almost black shadows in the corners, rich highlights, completely empty, vertical 9:16, no text.",
      },
      {
        name: "Lips",
        prompt:
          "Luxury beauty campaign photo, close-up of the lower half of a fictional adult woman's face, around 30, glossy deep red lips slightly parted, natural skin texture, her eyes hidden in deep black shadow, dark brown hair falling into black, one hard soft-edged light from the left, 85mm macro, film grain, the lips in the middle of the frame, upper third almost black, vertical 9:16, no text.",
      },
      {
        name: "Eye",
        prompt:
          "High-contrast black and white beauty macro photo of one eye of a fictional adult woman with a sharp black winged eyeliner and long lashes, looking straight into the camera, natural skin texture, deep black shadows around it, the eye in the middle of the frame, film grain, vertical 9:16, no text.",
      },
      cutout(
        "Lipstick",
        "Studio photo of one open lipstick standing upright, deep red bullet with a fresh slanted tip, polished black and gold case, seen straight from the front, crisp highlights.",
      ),
      cutout(
        "Smear",
        "Macro studio photo of one long horizontal smear of creamy deep red lipstick, thick and glossy with fine ridges, starting full on the left and breaking up at the right end, seen from directly above.",
      ),
      cutout(
        "Compact",
        "Studio photo of an open round gold powder compact seen from the front, slightly from above, its round lid mirror a plain flat soft pink, its base holding pressed blush powder.",
      ),
      cutout(
        "Pointing hand",
        "Studio photo of an adult woman's elegant hand pointing to the left with the index finger, almond-shaped glossy deep red nails, thin gold ring, black satin sleeve running out of the right edge of the frame, natural skin texture.",
      ),
    ],
    builds:
      "A dark beauty campaign cut to my words. Every phrase gets one close-up or one object on red satin, and a thick stroke of lipstick wipes across the frame between them. The make-up plays the parts: a lipstick drops in for a clip, swatches are the choices, the compact opens on the name of the product.",
    material:
      "Real photos: satin, skin, lacquer and gold. The smears are one picture used everywhere, tinted for the other shades (plum, rose, brick). Corners fall to 50% black, with fine film grain at 14% over everything.",
    type: "Bodoni Moda Regular, ivory #f7ebdd, one or two key words in #d3132b. Lead-in words upright at 104 px; main words Italic 200–250 px with −5% letter spacing. Every word has a soft black shadow, 30 px wide.",
    light:
      "One hard light from the upper left, everything else in shadow. Objects drop one deep shadow, 40 px down with 40 px blur at 60%.",
    camera:
      "Slow pushes of 3–12% towards the lips, the eye or the object. Once, on the name of the product, the camera pushes 2.75× into the pink mirror of the compact in 14 frames, and the name stands on it in red.",
    speaker:
      "A generated lips or eye close-up, or one large object that covers half the frame or more.",
    motion: [
      "Scene change: three lipstick strokes, 1 to 2 frames apart, cover the frame in 6 frames and pull off it in 7, all in the same direction. Turn them from −14° to 12° every second time.",
      "Upright words come in from a 9-frame blur; italic words rise 40–60 px. Both land on the moment they are spoken.",
      "For “any style”, four picture panels snap open from the side on four words, 7 frames each, while the pictures inside keep zooming out.",
      "The lipstick drops in from above in 15 frames with a small overshoot and settles at −7°.",
      "Swatches are drawn from left to right, 7 frames each and 4 apart. The hand slides in, presses one for 8 frames, and it grows by 18%.",
      "On “cut”, the portrait splits along a slanted line and the halves slide 46 px sideways and 70 px up and down.",
      "For something I don't like, a lipstick smear is wiped over the words in 6 frames.",
      "A list: each item is a swatch with its word on it, drawn on the word.",
    ],
    exit: "Every scene is wiped off by the lipstick, exactly on the cut. The last one holds.",
    titles:
      "The lead-in stands small at the top, the main words large in italics under it, and what is left over at the bottom.",
    captions:
      "These words are the captions, exactly as I say them. The top line starts around y 300, the bottom line stays above y 1635.",
    ae: "One precomp per phrase. Make the wipe once as its own precomp: three copies of the smear, each revealed and removed by a Linear Wipe, and drop it on every cut. Tint the smears with Hue/Saturation. Push into the mirror with a parent null whose anchor sits in its middle. Finish with a Vignette and Add Grain.",
    resolve:
      "One Fusion composition per phrase. Save the lipstick wipe as a macro of three MediaIn nodes with animated Rectangle masks, and place it on a track above the cuts. Tint with ColorCorrector, push with Transform, finish with a Film Grain node.",
    code: "One component per phrase with its first and last frame. The wipe is one component that takes the frame of the cut and draws three smears with an animated clip-path: inset(). Other shades are CSS hue-rotate and brightness filters on the same picture.",
  },
  {
    id: "soft-glam",
    name: "Soft Glam",
    tagline: "You in front of a blush pink arch, with tall italic words and small glints.",
    theme: "Beauty & glam",
    placement: "Behind you",
    bestFor: ["Beauty", "Girly", "Talking head", "Fashion", "Lifestyle"],
    fonts: ["Instrument Serif"],
    palette: ["#f9dcd8", "#eeb4b6", "#f4e6da", "#dc9db0", "#a8324f", "#6d2f3d"],
    continuous: true,
    grade: { exposure: 0.8, contrast: 0.94, saturation: 0.92, temperature: 0.12, tint: 0.05 },
    builds:
      "My room is gone: I stand cut out in front of a soft pink studio wall with one tall arch behind me, like a beauty campaign set. The words stand large on the wall above my head, and the whole set changes colour with every phrase: blush, champagne, rose, and grey for what I don't like.",
    material:
      "Wall: a radial gradient from almost white in the upper middle to a deeper shade in the corners. Arch: 820 px wide, flat gradient, a soft light edge inside and one thin white line 26 px outside it. Glints: four-pointed white stars with a small glow. No glitter, no hearts, no stickers.",
    type: "Instrument Serif. Lead-in words Regular 96 px in #6d2f3d; main words Italic 200–330 px in #a8324f with −4.5% letter spacing and a soft white glow behind them. Set the small lines off-centre, to the left above and to the right below the main word.",
    light:
      "Soft, frontal beauty light. Lift me by about 0.8 stops, keep the skin texture, and give my cut-out one wide pink shadow. Pull the edge of the cut-out in by 1–2 px and soften it, so no rim shows.",
    camera:
      "The shot pushes in 4% and jumps between 102% and 112% on the cuts. The wall moves less than I do, so the set has depth.",
    speaker:
      "Cut out in the lower two thirds, my head inside the arch, at full sharpness. No skin smoothing and no reshaping.",
    motion: [
      "On every phrase the wall changes colour on the cut and the arch rises 80 px in 14 frames, expo ease out.",
      "Main words rise 60 px and fade in within 10 frames; small words come in from a 10-frame blur. Each lands on the moment it is spoken.",
      "Three glints per phrase, at frames 6, 12 and 16: each grows, turns 40° and is gone in 16 frames.",
      "The block of words grows by 3% while it stands.",
      "A list swaps one huge word for the next in the same place, each on its word.",
    ],
    exit: "Words and wall change together on a hard cut.",
    titles:
      "Each phrase is one block of two or three lines on the wall above my head: a small line, the main words, and sometimes a small line under them.",
    captions:
      "These words are the captions, exactly as I say them, between y 250 and y 700. If my hand or head comes up there, it passes in front of them.",
    ae: "Cut me out with Roto Brush 3 and Refine Edge. Wall: a Gradient Ramp with a radial shape. Arch: a shape layer with an inner shadow and a stroked copy. Words between the wall and me. Glints: one star precomp, copied. Finish with 2% Noise.",
    resolve:
      "Cut me out with Magic Mask and soften the matte. Build the wall and the arch in Fusion from Background, sRectangle and Ellipse, put Text+ between them and me, and use one star shape with an animated Transform for the glints.",
    code: "Three layers: the wall, arch and words in HTML, the cut-out as a transparent video or PNG frames, and the glints on top. One list of phrases holds the first frame, the colours and the lines. Drive every change from the frame.",
  },
  {
    id: "love-letter",
    name: "Love Letter",
    tagline:
      "A pink scrapbook with lace, bows, old stamps and handwriting, moved like stop motion.",
    theme: "Beauty & glam",
    placement: "Full frame",
    bestFor: ["Girly", "Lifestyle", "Weddings", "Small shops", "Voice-over"],
    fonts: ["Pinyon Script", "EB Garamond Italic"],
    palette: ["#f3d9d6", "#fbf3ea", "#e79fab", "#c98a96", "#7a2236", "#c2273f"],
    continuous: true,
    voiceOnly: true,
    images: [
      {
        name: "Scrapbook page, the background",
        prompt:
          "Top-down photo of a blush pink scrapbook page filling the whole frame: fine cotton paper with a very subtle woven texture, a strip of ivory lace along the left edge and another along the bottom edge, soft daylight from the upper left, delicate shadows, the large middle completely empty, vertical 9:16, no text, no people.",
      },
      {
        name: "Four stamps, cut apart afterwards",
        prompt:
          "Four vintage engraved illustrations in an exact 2 by 2 grid of equal square tiles that touch each other with no gaps, each tile full bleed, printed in fine dusty rose and burgundy ink on cream paper: a white swan on water, a garden rose in full bloom, a butterfly with open wings, an ornate hand mirror. No borders, no text, no numbers.",
      },
      cutout(
        "Bow",
        "Studio photo of a large tied bow of wide powder pink satin ribbon with two long flowing tails, seen straight from the front, rich satin highlights.",
      ),
      cutout(
        "Envelope",
        "Studio photo of a closed cream cotton paper envelope seen perfectly straight from the back, horizontal, pointed flap closed with a round burgundy wax seal with a small heart pressed in it.",
      ),
      cutout(
        "Perfume",
        "Studio photo of a vintage cut-crystal perfume bottle of rose pink glass, almost opaque, with a gold collar and a pink silk atomizer bulb with a tassel, seen straight from the front, no label.",
      ),
      cutout(
        "Scissors",
        "Studio photo of small ornate gold embroidery scissors standing upright, half open, points up, a thin powder pink ribbon tied around one handle.",
      ),
      {
        name: "Pictures for the instant photos",
        prompt:
          "Soft editorial photo of [what I am talking about], blush and cream colours, bright daylight, one clear subject, no text, no logo.",
      },
    ],
    builds:
      "The pages of a girl's scrapbook, and the camera travels from one spread to the next. Every phrase has its own page with something laid on it by hand: a letter with a bow, four stamps to choose from, an instant photo, a ribbon that gets cut. The words are written above it.",
    material:
      "Paper, lace, satin and wax, all photographed. Stamps: cream paper with a perforated edge (8 px holes, 26 px apart), a thin burgundy line and a small number in the corner. Cards and photos: warm white with 6 px corners. Each piece drops two brown-pink shadows, one tight and one 18 px wide.",
    type: "Main words in Pinyon Script, #7a2236, 172–280 px. Lead-in words in EB Garamond Medium Italic, 92 px, #5b2a35. Sentence case only: never set the script in capitals.",
    light: "Soft daylight from the upper left, the same on the page and on every object.",
    camera:
      "No zoom. The camera slides to the next page in 10 frames, down, right, down, left, so the pages feel laid out next to each other.",
    speaker: "One arrangement of two to four paper pieces per phrase, 60–85% of the width.",
    motion: [
      "Objects and paper are posed on twos: they hold each position for 2 frames, like stop motion. Only the page slide and the words run at the full 30 frames.",
      "A piece is laid down from 125–135% size with a turn of 5–9° and lands in 8 frames.",
      "Words rise into place one by one in 9 frames, each on the moment it is spoken.",
      "Choosing: a red pencil circle (#c2273f, 11 px) is drawn around one stamp in 9 frames.",
      "On “cut”, the scissors close in 4 frames and the ribbon falls apart in 12, each end 90 px away and 9° down.",
      "For something I don't like, two red pencil strokes cross it out, 5 frames each and 4 apart.",
      "A list: paper tags with a punched hole land one under the other and swing out over 20 frames.",
      "The instant photo changes its picture every 8 frames while I talk about styles or examples.",
    ],
    exit: "The page slides away with everything on it. The last page holds.",
    titles:
      "The lead-in stands small at the top, the main words large in script under it, and what is left over below the objects.",
    captions:
      "These words are the captions, exactly as I say them. The top line starts around y 250, the bottom line stays above y 1635.",
    ae: "Lay the pages out in one large composition and move a camera or a parent null between them. Put Posterize Time at 15 on the objects, not on the words. Stamps: a mask path with round holes, or a perforated matte. Pencil lines: a stroke with Trim Paths and Roughen Edges.",
    resolve:
      "One Fusion composition with the pages side by side and a single Transform that slides between them. Hold the objects for 2 frames with a stepped keyframe curve. Pencil lines: Polygon strokes with an animated write-on. Text+ with Follower for the words.",
    code: "Every page is a component with its first and last frame, and the slide is a translate. Pass Math.floor(frame / 2) * 2 to the objects to pose them on twos. The stamp edge is a CSS mask of repeated radial gradients; the pencil lines are SVG paths with an animated dash.",
  },
  {
    id: "glow-diary",
    name: "Glow Diary",
    tagline: "Your own shot and your own room, with photo cards, hearts and soft italic captions.",
    theme: "Beauty & glam",
    placement: "Around you",
    bestFor: ["Vlogs", "Beauty", "Girly", "Get ready with me", "Lifestyle"],
    fonts: ["Fraunces Italic", "Figtree"],
    palette: ["#fdeeea", "#f8d5d6", "#f2a3b1", "#c9486a", "#7b2b42", "#ffd9dc"],
    continuous: true,
    asFilmed: true,
    images: [
      {
        name: "Photo cards, one for each thing I name",
        prompt:
          "Soft editorial photo of [what I am talking about], one clear subject close up, blush, cream and rose colours, bright soft daylight, natural texture, vertical 3:4, no text, no logo.",
      },
      {
        name: "Portrait card",
        prompt:
          "Skincare campaign portrait of a fictional adult woman of around 30, dewy skin with natural texture, eyes closed, pale champagne pink background, bright airy light, vertical 3:4, no text.",
      },
      {
        name: "Detail card",
        prompt:
          "Extreme macro photo of pale pink peony petals with a few clear dew drops, bright soft daylight, vertical 3:4, no text.",
      },
    ],
    grade: {
      exposure: 0.4,
      contrast: 0.96,
      saturation: 1.02,
      temperature: 0.1,
      tint: 0.05,
      wash: "a very soft pink light (#ffaaaa, soft light, 50% at the top fading to nothing)",
    },
    builds:
      "My shot runs the whole time with its real background, like a page of a video diary. Photo cards pop up in the free space above my head on the words they belong to, small drawings point at them, and four times the shot is framed in a rounded window on a blush page with more pictures around it. If I have photos of my own for a word, use those first.",
    material:
      "Cards: 34 px rounded corners, a 9 px white edge and one soft wine-brown shadow (26 px down, 50 px blur, 34%). Page: a gradient from #fdeeea to #f1bcc4. Labels: white pills, 138 px high, with a pink circle and a white heart. Drawings: thin round strokes, 9–17 px, white or #c9486a. No glitter and no emojis.",
    type: "Figtree Bold 80 px in white for the running words, Fraunces Medium Italic 124 px in #ffd9dc for the one or two words that matter, on the same line. On the blush page the words turn #7b2b42 and #c9486a. Name of the product: Fraunces Italic 146 px in #c9486a on a white card.",
    light:
      "The light of my shot stays. Only a soft dark wine gradient rises from the bottom edge (42% to nothing at half height), so the captions read on any clothes.",
    camera:
      "A 4.5% push in on every shot. One real zoom of 11% when I say something about closeness or detail, in 7 frames, and back out in 9.",
    speaker:
      "Full frame, as filmed, or the same shot seen through a rounded window. My face stays free: cards stay above my hair, captions stay under my chin.",
    motion: [
      "Opening: the shot starts in a rounded window on the blush page and opens to full frame in 14 frames, with three small sparkles.",
      "A card pops from 50% with a small overshoot and a 14° turn in 11 frames, on its word, then floats by 5 px. The picture inside settles from 114% to 104%.",
      "“Any” or “every”: three cards fan out over my head, 4–5 frames apart. For a collection, a strip of cards glides past at 9 px a frame.",
      "Choosing: a cursor glides in within 16 frames and clicks, the card dips to 93% and grows to 112%, and a pink ring is drawn around it in 7 frames.",
      "Window: the shot is cropped to its lower part in 12 frames, expo ease out, and the space above it shows one wide picture or a strip of thumbnails. On “cut”, that strip parts in the middle.",
      "For something I don't like, the shot turns black and white in 8 frames and two pink strokes cross out the card. The next card brings the colour back with a short blush flash.",
      "A list: white pills pop up one under the other, each on its word, and the heart in them beats once.",
      "Closing: the shot sits in the middle of the page with five or more cards around it.",
    ],
    exit: "Cards fade in 5 frames, just before the cut. The last page holds.",
    titles:
      "There is no separate title: the captions run from start to end, 2 to 4 words at a time on one line. Labels and the name card replace the caption while they are up.",
    captions:
      "Centred at y 1385, exactly as I say them, each word rising 24 px and fading in over 6 frames. On the closing page they stand under the window, around y 1590. If my chin is lower than y 1270, move them down for the whole video.",
    ae: "The footage is one layer with a rounded rectangle mask, and only the mask moves. Make one card precomp with a picture placeholder and duplicate it. Pop the cards with Scale and Rotation keyframes, draw the strokes with Trim Paths, and use Black & White or Hue/Saturation for the moment without colour.",
    resolve:
      "Footage on track 1 with a Fusion sRectangle mask for the window, the blush page under it. Every card is a Fusion macro: MediaIn, sRectangle mask, white border and Shadow, with an animated Transform. Text+ for the words, Polygon strokes with an animated write-on for the drawings.",
    code: "The footage is one video element inside a div with an animated clip-path: inset(… round 64px). Card, Pill, Stroke and Caption are small components that take their first frame; one list of words holds the timings, and one list of moments says which card or window belongs to which word.",
  },
  {
    id: "blush-rise",
    name: "Blush Rise",
    tagline: "Your shot in its own colours, and glowing blush italics that glide up into place.",
    theme: "Beauty & glam",
    placement: "Behind you",
    bestFor: ["Beauty", "Talking head", "Coaching", "Fashion", "Girly"],
    fonts: ["DM Serif Display Italic", "Figtree"],
    palette: ["#ffc4cf", "#ffe6e8", "#f59db0", "#f1cfa6", "#e8798f", "#12060a"],
    continuous: true,
    grade: { exposure: 0.15, contrast: 1, saturation: 1, temperature: 0, tint: 0 },
    builds:
      "My footage keeps its own colours and light from start to end: the room I film in is already part of the look. The glam comes from the words, the glints and the thin lines on top. Every sentence is one small white line and one big blush line in glowing italics, in front of my chest or behind my head. Nothing hits or snaps: every word glides up out of its own line. A list becomes rose glass pills, and a doubt draws a thin double ring around my face.",
    material:
      "Big words: a vertical gradient from #ffe6e8 through #ffc4cf to #f59db0, with a 13 px pink glow at 50% and a 46 px glow at 38%. Pills: rose glass, 700×116 px, fully round, a thin pale edge, a cream circle with a four-pointed star. Lines and rings: 2–5 px, one blush and one champagne gold.",
    type: "Small words in Figtree Medium, 68 px, white, letter spacing −2.5%. Big words in DM Serif Display Italic, 146–262 px, −3.5%, lowercase apart from names. The small line is shifted to the side and sits close to the big one, with a soft neutral shadow under it. In a bright or pale room, set the big words in deep rose (#c9486a) and the small ones in #5a2333, and swap the glow for a faint white one, so they stay easy to read.",
    light:
      "As filmed. No colour layer, tint, LUT, vignette or darkening on the footage, at most a small lift in exposure if it is too dark. My cut-out gets exactly the same settings as the footage under it, so its edge disappears. Do not blur the room.",
    camera:
      "Each shot starts at 104% and pushes in another 5%, slowly and evenly. The shot with the ring is 6% closer.",
    speaker:
      "In place, cut out a second time and laid over the background, so the words can stand behind my head. No skin smoothing and no reshaping.",
    motion: [
      "Every word slides up from below its own baseline, hidden by a mask on the line, in 16 frames with a long ease out (quartic). It starts 3 frames early, straightens from a 5° tilt and never overshoots. No scaling, no blur, no bounce.",
      "A narrow pale shine crosses each big word once in 26 frames, starting 12 frames after the word.",
      "While a phrase stands, the block drifts up 14 px and grows by 2%.",
      "The words leave the same way: up and out through the mask in the last 6 frames, ease in.",
      "Pills glide up 110 px in 18 frames, each on its word, the star turns a quarter while it grows, and a soft light runs across the pill.",
      "When I talk about footage or choosing: a tall arch of two thin lines is drawn around me in 26 frames, and a cursor glides in and presses with two thin rings.",
      "On a doubt: two thin rings are drawn around my face in 26 frames, and a pink line through the words in 11.",
      "Three or four times in 20 seconds, a wide soft band of white light sweeps across the frame in 22 frames and hides the cut. Two small star glints per phrase, never on top of the small words.",
    ],
    exit: "The words glide up and out in 6 frames, just before the cut.",
    titles:
      "Every sentence is set this way. About half of them stand on my chest around y 1290; the strongest four or five stand behind my head around y 520, where the head may hide up to a fifth of the letters.",
    captions: "These words are the captions, exactly as I say them, one phrase at a time.",
    ae: "Cut me out with Roto Brush on a copy of the footage and leave both copies ungraded. Give every word its own layer with a rectangular mask or matte that stays still, and animate Position under it with an easy ease that has 90% influence at the end. Glow twice on the big line, CC Light Sweep for the shine, Trim Paths for the arch and the rings.",
    resolve:
      "Cut me out with Magic Mask on a second track and leave both tracks ungraded. In Fusion, one Text+ per word with a fixed Rectangle mask after an animated Transform; draw the curve in the Spline page with a long flat end. Two SoftGlow nodes on the big line, Ellipse and Polygon strokes with an animated write-on.",
    code: "Three layers: the footage as filmed, the words, and my cut-out from a segmentation matte. A word is a span with overflow hidden and an inner span that moves from translateY(118%) to 0 with 1 − (1 − t)⁴. Put the glow on the parent as a drop-shadow filter, so the mask does not clip it, and leave padding for the descenders.",
  },
];
