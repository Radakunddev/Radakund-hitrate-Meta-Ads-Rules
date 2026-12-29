import type { BuiltStyle } from "./types";

/** Motion design styles: every line lives in an object or an interface of its own. */
export const MOTION_STYLES: readonly BuiltStyle[] = [
  {
    id: "mockup-reel",
    name: "Mockup Reel",
    tagline:
      "Every phrase is printed, lit or typed on a real object, and your video keeps playing inside each one.",
    theme: "Objects & type",
    placement: "Full frame",
    bestFor: ["Launches", "Tutorials", "Agencies", "Creators", "Software"],
    fonts: [
      "Anton",
      "Inter Tight",
      "Instrument Serif",
      "Permanent Marker",
      "Bebas Neue",
      "Space Mono",
    ],
    palette: ["#0b1518", "#d63c17", "#efe3cc", "#f0b608", "#7fe62c", "#ff9b55"],
    continuous: true,
    builds:
      "Nine small worlds in 20 seconds, one for each phrase or two. In every world one real object carries my words, and my video plays inside that object or next to it. The order of the sample: three posters slapped over each other on a dark wall in a slanted beam of light; a music player whose rows are my words; a phone on a sunlit desk with a file card and an orange button; a clapperboard with a strip of film; two old televisions; a panel of lit keys; a white post card; a cinema front with a letter board; and a dark shelf with my last words projected on the wall above it. The player shows the real loudness of my voice as a running waveform. Choose the object from what I say: a list becomes rows or keys, an action becomes a button, a cut becomes the clapperboard, a promise becomes a poster. Never use the same object twice, and never show two worlds side by side.",
    material:
      "Everything looks photographed. Wall: dark green-grey plaster (#233238 to #55696c), with a torn newspaper, a typed shot list, a storyboard and a contact sheet taped under the poster. Posters: matte paper with two faint folds, creases and strips of masking tape (#e8d8b0 at 80%). Desk: light oak, a white cup, an orange pencil and a phone with a 3 px metal rim. Clapperboard: cream board, black sticks with cream stripes and one orange stripe. Televisions: lacquered cases in red and mustard with bulging glass, scan lines 2 px dark and 3 px clear. Keys: backlit plastic caps 90 px high with a dark housing, in cream, green (#7fe62c), amber (#ffb02a) and orange (#ff4418). Cinema: dark blue glazed brick, a white letter board and warm bulbs all around it, with the light running round the sign, every third bulb dimmed. Shelf: walnut, four books, a red digital clock, a small upright screen. All small print on the objects is real, short English about my subject, and no brand name appears anywhere.",
    type: "Each object brings its own lettering, and only one line in each world is large. Posters: Anton in capitals (#f6e9cf), each line stretched to the width of the poster; then Inter Tight ExtraBold in black, 330 px; then Instrument Serif Italic, 450 px. Player, phone, keys and post card: Inter Tight, 700 to 800, tracking −45 to −65, 90 to 200 px, with the grey lines beside it at 30 to 45 px. Clapperboard: Permanent Marker, 110 to 170 px, multiplied into the board. Televisions: Space Mono Bold and Anton with a soft glow and a 5 px red and blue split. Letter board: Bebas Neue, black, one word in red. The wall projection: Inter Tight ExtraBold up to 430 px, two rows close together. No letter is lower than 60 px where it is a spoken word.",
    light:
      "One hard key light in each world and dark all around it. On the wall it is a slanted warm beam (#ffdab2) with soft edges, and the shadow side falls to teal, about 3 stops down. On the desk it is low sun through a window, with the bars of the frame lying across the wood and across every card. My words and my video take this light too: lay a picture of the same light on white paper over them in Multiply, so a letter that leaves the beam goes dark. Screens, keys and bulbs glow onto whatever stands next to them. Contact shadows are 12 px and dark, cast shadows long and soft. Fine moving grain at 20% in Overlay, a dark blue vignette at 50 to 60%, and one white world (the post card) so the eye can rest.",
    camera:
      "It never stands still. Inside a world it pushes in by 4 to 8% while it turns 8 to 20° around the object and rolls 2 to 6°, with a slow handheld sway of 10 px. Between two lines of the same world it travels in 10 to 12 frames, strong ease in and out, and swings to the other side. The top and the bottom 15% of the picture are 4 to 8 px out of focus, and something close to the lens passes big and soft: in the hook, two strips of yellow tape 14 px out of focus that cut only the corners.",
    speaker:
      "I am on screen in every world, playing in sync: cut out and printed on the posters, on the cover and in the small pictures of the player, on the phone in front of a blurred copy of my room, in the frame of the film strip, on the lower television, on the monitor above the keys, in the post, in the poster case of the cinema and on the small screen on the shelf. My face is 150 to 420 px high and always free: cards, tape and words stop at my shoulders. Pin the picture to all four corners of the screen, so it follows the camera without being bent, and lay whatever stands in front of the screen (the books on the shelf) over it again.",
    motion: [
      "The hook: the camera falls towards the wall in 17 frames, from the whole wall to one poster, and the letters of my first word print one after another, 1 frame apart, each from 8 px blur and 20% low in 6 frames.",
      "A new poster is slapped over the old one in 7 frames, accelerating, from above the lens, turned by 16°; it lands 1 frame before its word, the wall shakes 10 px for 5 frames, and the shadow shuts under it.",
      "Worlds hand over through the picture: the camera dives into my photo in 8 frames and comes out of the same photo as an album cover, dives into the orange of the pressed button and lands on the clapperboard, flies through the film frame into the television, and the whole cinema shrinks into the small screen on the shelf.",
      "Where no picture connects two worlds, use a whip: 8 frames sideways with full motion blur, the cut hidden in the middle.",
      "Objects do what the word says on its frame: the button goes down 14 px on “click”, the clapper snaps shut on “cuts”, a key flickers twice and lights up, the post swipes to another look on “click”, “another” and “one”.",
      "Words arrive the way their object works: they are typed with a caret in the post, are pressed onto the letter board one by one (4 frames, from 140% and up to 17° off), and come into focus as light on the wall (8 frames), dim first, then bright as the beam sweeps over them.",
    ],
    exit: "A line never leaves by itself: it stays on its object until the camera leaves the world. The last world holds, still pushing in, to the last frame.",
    titles:
      "The posters are the hook: the first one holds the whole promise (“Claude can now edit your videos”), and the next two each take one or two words (“in any”, “style you want.”). After it, change the world with every sentence, and the line inside a world with every phrase, so something new stands on screen every 25 to 45 frames. Leave empty the places where my next words will come, so the eye already knows where to look.",
    captions:
      "The words on the objects are the captions, exactly as I say them, spread over one to four rows, keys or cards. The strongest word of the phrase is 1.5 to 2.5 times larger than its neighbours. Small print (a row's subtitle, a date, the label of a field) stays at 30 to 50 px and grey, and never repeats a spoken word.",
    images: [
      {
        name: "Dark wall",
        prompt:
          "Straight-on photo of a dark green-grey plaster wall at night with old papers taped to it: a torn newspaper page, a typed list, a storyboard sheet and a photo contact sheet, all blurred enough that nothing can be read. One hard slanted beam of warm light crosses the middle from the lower left to the upper right, the rest falls into deep teal shadow. The middle of the wall is empty. Vertical 9:16, film grain, no people, no logos.",
      },
      {
        name: "Sunlit desk",
        prompt:
          "Top-down photo of a light oak desk in low afternoon sun, window bars casting long soft shadows across the wood. In the middle a modern phone lies straight, its screen completely flat chroma green #00FF00. A white cup of coffee at the top left, an orange pencil at the bottom left. Vertical 9:16, no people, no text, no logos.",
      },
      {
        name: "Clapperboard",
        prompt:
          "Top-down photo of a cream film clapperboard on a black studio floor with fine dust, the sticks closed, black with cream slanted stripes and one orange stripe, the board ruled into empty fields, warm hard light from the upper left. Vertical 9:16, no writing, no people, no logos.",
      },
      {
        name: "Two televisions",
        prompt:
          "Straight-on photo of two 1970s television sets on top of each other in a dark room, the smaller one with a red lacquered case and an antenna on top, the larger one below in mustard, both screens completely flat chroma green #00FF00, warm rim light from the left, blue light from the right, a wooden floor with soft reflections. Vertical 9:16, no people, no text, no logos.",
      },
      {
        name: "Cinema front",
        prompt:
          "Photo of a small old cinema front at night, seen slightly from below: a blank white letter board framed with glowing warm bulbs, under it one tall poster case filled with completely flat chroma green #00FF00, a wall lamp on each side, dark blue glazed brick, wet ground with soft reflections. Vertical 9:16, no people, no letters, no logos.",
      },
      {
        name: "Shelf at night",
        prompt:
          "Straight-on photo of a walnut shelf in a dark room lit by one warm lamp: a stack of four books with blank spines on the left, a small upright screen on the right filled with completely flat chroma green #00FF00, and a large empty warm brown plaster wall over the upper half of the picture. Vertical 9:16, no people, no text, no logos.",
      },
    ],
    ae: "One precomp for each world, 1620×2880, so the camera can push in and stay sharp. Put the picture of the object on a 3D layer, pin my footage to its green screen with Corner Pin (or CC Power Pin) and set live text layers onto the surface in the same 3D space. For the light on text and footage, add the beam or the window shadow again as a white solid with soft masks in Multiply over everything printed. The posters, cards, keys and the player are shape layers and live text; give the posters Fractal Noise folds in Soft Light. Animate a two-node camera with depth of field on, turn motion blur on for every layer (180° shutter), and cut the worlds together inside the fastest frames of the dive or the whip. Drive the letters with a Range Selector in steps of one letter. Finish with Add Grain and a vignette on an adjustment layer.",
    resolve:
      "One Fusion composition for each world. Bring in the picture of the object, track nothing: the plate is still, so a Corner Positioner puts my footage onto the green screen once, and the camera move is a Transform or a Camera3D over an ImagePlane3D after the Merge. Write the words with Text+ and the Follower modifier, letter by letter, and place them with the same Corner Positioner. Multiply a soft Polygon-masked Background over words and footage for the beam. Build the player, the cards, the keys and the post from Rectangle masks and Text+. Turn motion blur on in every Transform (quality 8, shutter angle 180), add Defocus to the near tape, and Film Grain and a vignette at the end. Join the worlds on the timeline with hard cuts in the middle of the dive or the whip.",
    code: "Keep one React component for each world and one camera function for each: x, y, scale and three rotations from a keyframe track, applied as a CSS 3D transform to a flat plane 1.5 to 2.5 times the size of the frame. Render the objects once as still pictures in Blender (Cycles, one area light or sun, the wall and the desk straight from above) or generate them, export the four corners of every screen, and lay my footage onto them with a matrix3d made from the four points. Render the same light on white paper as a second picture and lay it over text and footage with mix-blend-mode: multiply. Each key is its own glow picture, added with plus-lighter. For motion blur, average 8 sub-frames in the dives, whips, slaps and swipes and 1 or 2 elsewhere. Blur the top and bottom edges with a masked backdrop-filter, and put the grain on last.",
  },
  {
    id: "clean-launch",
    name: "Clean Launch",
    tagline:
      "An almost empty white screen where one shape with your video in it keeps turning into the next piece of an app.",
    theme: "Apps & screens",
    placement: "Full frame",
    bestFor: ["Software", "Apps", "Launches", "Tutorials", "Tech"],
    fonts: ["Geist"],
    palette: ["#fbfbfc", "#0c0d10", "#ff5418", "#0b0b0d", "#eceef2"],
    continuous: true,
    builds:
      "An almost white canvas (#fbfbfc) with one interface element at a time in the middle, and never a cut: the same rounded window with my video in it changes shape for every phrase. One orange dot (#ff5418) runs through the whole film. It writes each sentence, sits at the end of it as the full stop, and then becomes the working part of the next element: it stretches into a pill in a gap of the sentence and opens on my video, and later it is the badge on an app icon, the playhead of a film strip, the scrubber of a voice message and the handle of a player. Choose each element from what I say: handing something over is a file dropped into an upload field, choosing is a row of round swatches under a cursor, cutting is a film strip that falls apart and snaps together, switching something on is a giant toggle, trying again is a card thrown off a deck, watching is a full-screen player, and a list is a grid of tiles. For a name, the element turns near-black (#0b0b0d) and swallows the frame for about 30 frames, then white comes back from the point where the dot lands.",
    material:
      "Flat and exact. White or video-filled shapes with continuous corners: radius 45 px on small tiles, 95 px on cards, 120 px on the largest card, full on pills. Three soft shadows on top of each other in rgb(16,18,26): 2 px down, 4 px blur, 6%; 21 px down, 45 px blur, 7%; 69 px down, 144 px blur, 10%. Smaller elements get a smaller shadow. A 1.5 px white line at 10% runs inside the edge of every video window. My video has four looks: as filmed; a colour cut-out of me with a white sticker edge on pale blue (#cfe3ee); a halftone print of me on cream (#f4ebdd) with an orange sun behind my head; and a black-and-white cut-out on the orange.",
    type: "Geist SemiBold in #0c0d10, letter-spacing -0.045 em, 125–235 px, as large as fits 940 px. A name is 285 px in white on the dark moment. The opening sentence is 180 px and breaks into four lines around my video. Words inside an element are 105–150 px. The only small text is what the element needs, such as a running time, at 38–50 px.",
    light:
      "Even and bright: the canvas falls from #ffffff in the middle to #f3f4f6 at the bottom, with 2% grain so it does not band. On the dark moment the dot is the only light, a soft orange glow 645 px in radius at 30%.",
    camera:
      "A flat view that never stops: it pushes in by 1–2% a second and starts a new push at every phrase, with 5 px of slow drift and 0.2° of roll. Change the scale strongly. Start at about 150% on the first word and pull back as the sentence grows, so that it always fills the width. Fly into an icon until it covers the frame. Pull back from a full-screen player until it is one tile in two rows.",
    speaker:
      "Inside the moving window: a 560×305 px pill in the first sentence, a 620×805 px window, a 630×840 px card, a 960×1440 px card, a round picture 280–375 px across or the full screen. Track my head and keep it a little above the middle of the window through every change, so that my face is never cropped or covered. I can be recognised after 20 frames, and I leave only for the name on black.",
    motion: [
      "Every move is a real spring laid over the one before, so nothing stops before the next change: about 2.4 swings a second with 0.8 damping, which settles in 12 frames with 2–5% overshoot. Give width, height and position slightly different speeds, so one edge leads and the shape stretches like liquid.",
      "Letters arrive one by one, half a frame apart, from 34% of the type size below, out of a blur, in 7 frames. The line stays centred, so each new word pushes the others aside, and the orange dot runs just ahead of the letters.",
      "The cursor glides in on a curve and shrinks by 16% as it presses. The thing it clicks gives way by 5–14% and springs back, and an orange ring runs out to 255 px in 12 frames and fades.",
      "To change my look, roll the picture up inside the window like the drum of a slot machine, 6–8 frames a look, landing on a spoken word. Numbers roll digit by digit the same way.",
      "A small part breaks out of a bigger one: a progress bar splits into five beads that swell into swatches 1–3 frames apart, and the swatch under the cursor grows by 45% while its neighbours give way.",
      "Use real motion blur, a 180° shutter, on everything that moves more than 5 px a frame, and none on text that can be read.",
    ],
    exit: "Nothing is cut and nothing just fades away. A finished line is pushed out by the shape that grows, 60–390 px in 3–6 frames with a growing blur, and it is gone before the next line comes up in the same place. When a dark shape grows behind a line that is still being read, the letters turn white exactly where the shape is behind them. The film ends on the dot landing as the last full stop.",
    titles:
      "The sentence is the title from the first frame, where the first word is already there. It stands above or below the element, or inside it: in the gap of a pill, as the name of a file, on the track of a switch, in an address field.",
    captions:
      "All my words, exactly as I say them, in lines of 1 to 4 words, each word on its own start time. One or two lines at a time after the opening sentence, above and below the element, between y 165 and y 1720. For a phrase about captions or text, put white boxes (45 px radius, 160 px tall) on my video, with the word I am saying in orange. For a big phrase inside a card, put the words behind my head.",
    ae: "Build one precomp for the window: a rounded rectangle shape layer as an alpha matte over my footage, with size, radius and position on one control null. Animate with keyframes and a spring expression for the overshoot, and link the picture's scale and position to the tracked position of my head. Text: one layer per line with a range selector by characters (position, opacity, blur). The dot is one shape layer from the first frame to the last. Cut me out with Roto Brush for the three designed looks, make the halftone with CC Ball Action or a threshold over a dot screen, and turn on motion blur at 180°.",
    resolve:
      "In Fusion, make the window with one Rectangle mask whose width, height, corner radius and centre are animated in the Spline editor with overshoot, over a MediaIn that follows a tracker on my head. Text+ with a Follower gives the letters their delay, rise and blur. Cut me out with Magic Mask for the designed looks. Soft shadows are three blurred copies of the mask. Keep the dot as one Ellipse mask for the whole film and switch on motion blur in each Transform.",
    code: "Make every position, size and radius a pure function of time: add up the step responses of damped springs, one for each change of target, instead of easing between keyframes. HTML and CSS are enough: absolutely placed layers laid out at four times the size and scaled down, so edges move in parts of a pixel, corner-shape: superellipse() for the corners, and the footage as one picture per frame. Measure each letter once with a Range and place it yourself. Clip a white copy of a line to the window for the change of colour. Render 4–8 moments inside the shutter for each frame and average them for the motion blur.",
  },
  {
    id: "bento-board",
    name: "Bento Board",
    tagline:
      "You are one tile in a grid of flat, bright tiles that keeps rebuilding itself around every line.",
    theme: "Apps & screens",
    placement: "Around you",
    bestFor: ["Apps", "Launches", "Tutorials", "Lists", "Brand films"],
    fonts: [
      "Instrument Sans",
      "Instrument Serif",
      "Anton",
      "JetBrains Mono",
      "Playfair Display",
      "Pixelify Sans",
    ],
    palette: ["#a99fcc", "#f2f25c", "#d2d2d2", "#161616", "#43377a", "#f3f1ea"],
    continuous: true,
    grade: { exposure: 0.4, contrast: 1.05, saturation: 0.92, temperature: 0, tint: 0 },
    builds:
      "The frame is a board of flat, rounded tiles with 24 px between them. One tile is always my footage. The others carry my words and one small working picture of what I name: a clip dropped into a dashed box, a row of patterns that spins and stops, a cursor that clicks, a sound wave cut into blocks, a frame marker that closes in on my face, a play bar. The board rebuilds itself on every new phrase: a tile grows to fill the frame, splits in two, or pushes its neighbours out. The colour behind the tiles changes with it.",
    material:
      "Flat colour, no shadows, no gradients, no 3D. Tiles have 54 px corners, a 36 px margin to the frame and 24 px between them. Lavender #a99fcc, yellow #f2f25c, light grey #d2d2d2, near-black #161616, with violet #43377a and off-white #f3f1ea for small parts. Two neighbours never share a colour. Small labels are yellow or black pills 100–140 px tall, stuck half over the edge of a tile. Pattern tiles are pure shapes in the same colours: rings, dots, stripes, a checkerboard, a half sun, steps, a star, two crossing lines.",
    type: "Instrument Sans SemiBold for everything, letter spacing −4%, sentence case. Each line is sized to fill its tile, up to 880 px wide, so a short word reaches 280 px and a long line about 130 px. Words are #161616 on light tiles, and #f3f1ea, #f2f25c or #a99fcc on black. Only the word about variety changes font, with one letter per tile: Instrument Serif italic, Anton, JetBrains Mono, Playfair Display black italic and Pixelify Sans. Small labels are 50 px or more.",
    light:
      "None on the board: it is flat print colour. My footage keeps its own light and is lifted by 0.4 stops, so it holds up next to the yellow.",
    camera:
      "The whole board is pushed in by 2 to 4% over each phrase, at an even speed, and eases back to 100% while the tiles move, over 12 to 14 frames. On top of that it drifts by 5 px, so no frame is ever still. The board continues past the edges of the frame, and rows slide in from there.",
    speaker:
      "I am always one of the tiles: 1008 px wide and 600 to 1380 px tall most of the time, a 372 px circle next to a short word, and the full frame once or twice. My face stays whole, at the same place inside the tile, with at least 40 px above my head. When a style or a change is named, I am cut out and a pattern opens as a circle from behind my head: yellow and black rings centred on my face. Labels touch only the edge of my tile, below my chin.",
    motion: [
      "Every tile move takes 12 to 14 frames: a fast ease in and out that passes its place by 4 to 10 px and settles. The leading edge starts 1 frame before the trailing edge, and the neighbours start 1 to 3 frames later, so they look pushed. Use 180° motion blur on all of it.",
      "Move the tiles 4 to 6 frames before the phrase, so the tile is in place when its first word is spoken.",
      "Words arrive 2 frames early, letter by letter: each letter rises by half its height and fades in over 7 frames, the next one half a frame later. They leave in 4 frames with their tile.",
      "Hand over with one big move about every 1 to 1.5 seconds: a tile fills the frame and becomes the next background, the whole frame shrinks into a tile, one tile splits into two or five, three rows slam into one, or a row spins past and stops on a new look.",
      "Inside the tiles something always works: a line draws itself in 20 frames, two digits roll on a counter such as “Style 07”, bars rise and fall, a play bar fills under the words and turns them from white to black.",
      "A click is a real event: the cursor arrives in 14 frames, the thing under it shrinks by 4% for 5 frames, a thin ring runs out of it over 11 frames, and the board changes 2 frames later.",
    ],
    exit: "A tile never fades. It slides out of the frame, is pushed out by the next one, or is covered by a tile that grows over it, in 10 to 13 frames.",
    titles:
      "The first word fills the frame on a lavender tile at frame 0. By frame 15 that tile has shrunk to the top and my footage has risen under it. From then on each phrase gets its own arrangement of two to four tiles, with the phrase's main word on the largest type tile. Lists stack as rows: the row I am talking about opens to 520 px, the others close to 195 px and keep their word, and at the end of the list they join into one tile. End on a wall of small tiles, each with me in another look, and type the last words into a white address bar.",
    captions:
      "The words on the tiles are the captions, exactly as I say them, 1 to 4 words on a line and two lines at most in a tile. Split a phrase over two tiles when the second half answers the first, such as “in any style” above me and “you want.” below me. Besides my words there are only short working labels, such as “Step 2” or “Drop a clip here”, at most two at once. Never show invented numbers or results.",
    ae: "Make each tile a precomp with a rounded rectangle on a shape layer as its matte, and animate the rectangle's Size and Position, never the scale of the precomp, so the corners stay 54 px. Put a small overshoot on every move in the graph editor or with an expression, and offset the neighbours by 1 to 3 frames. Animate the words with a Text Animator: Position, Opacity, based on characters. Use a cut-out of the footage with Roto Brush over the ring pattern, switch on motion blur at 180°, and parent all tiles to one null for the push.",
    resolve:
      "In Fusion, mask each tile with a Rectangle mask with its corner radius turned up, and animate the mask's width, height and centre with keyframes shaped in the Spline editor for the overshoot. Put a Background or the footage through each mask, and merge them in order. Use Text+ with the Follower modifier for the letters, and Magic Mask for the cut-out over the rings. Run everything through one Transform for the push, with motion blur on, quality 8 and shutter angle 180.",
    code: "Draw the whole board on one canvas as a function of time. Store each tile as a list of keyframes (time, x, y, width, height), and move between them along a curve from a damped spring, about 1.5% over its target. Clip each tile to a rounded rectangle, draw the footage frame at its own place inside, and draw the letters as outlines so they scale cleanly. For motion blur, draw 8 to 24 moments inside half a frame and average them in linear light. Prepare the cut-out as frames with alpha before you start.",
  },
  {
    id: "curved-screens",
    name: "Curved Screens",
    tagline:
      "A dark wall of interface panels bends around you, and every phrase turns it to the next screen.",
    theme: "Apps & screens",
    placement: "Around you",
    bestFor: ["Software", "AI tools", "Launches", "Tutorials", "Explainers"],
    fonts: ["Inter Tight"],
    palette: ["#04090c", "#0c1113", "#0b424d", "#5fe3ee", "#f1fbfc", "#7f9298"],
    continuous: true,
    builds:
      "We stand inside a round, concave wall made of tall dark panels, each with its own small piece of interface. My video plays on the large panels. Each phrase has one panel: the wall turns, that panel comes to the front, the phrase is written on its glass and the interface does what I say, such as a clip landing in a drop zone on “drop”, tiles and a click on “pick a style with one click”, a timeline being cut on “cuts”, or a curve drawn by a point of light on “zooms”. The bent wall is the one big idea: there are no loose floating cards.",
    material:
      "The wall: a cylinder seen from inside. Large panels are about 940×1550 px when they face the camera and cover about 36° of the circle each; between them stand narrower ones (500–730 px), and one or two rows of low panels run above. Gaps 55 px, corners 71 px. Panels are near-black glass (#0c1113 at the top to #060a0c at the bottom) with a 3 px light edge, silver (#9fb0b5) on top and teal below, a glow held in the lower edge, and two soft vertical strips of light reflected in the glass that slide as the camera moves. The floor is dark and glossy and mirrors the wall at about 35%, blurrier the higher the thing it mirrors. Interface: white, grey and cyan only, one large thing per panel, real words about my topic. No brand names or logos.",
    type: "Inter Tight, tracking −3 to −5%. Small words Regular, 100–115 px, #f1fbfc. The key word of each phrase Light, 240–290 px, with a gradient from near white (#e9fdff) at its first letter to cyan (#5fe3ee) by two thirds. Left-aligned, 50 px inside the panel's edge. The words float 50 px in front of the glass, so they shift a little against it, and have a soft bloom. Two or three times, a phrase stands free in front of the wall as a bent band of type, key word 280–420 px.",
    light:
      "One source: a thin slot of cyan light (#5fe3ee) in the floor, all the way round the foot of the wall. Its glow is narrow: it hugs the slot and is gone about 150 px above it. The gaps between the panels and the space above stay near black (#04090c to #06181d), so the light reads as thin lit edges, with only faint shafts behind the gaps. One side is always brighter than the other. Dim the slot by 60% wherever words stand in front of it. Light grain, a soft vignette, bloom on cyan and white, and only half as much on my picture.",
    camera:
      "Inside the circle, 52° vertical field of view (60–66° for the two widest shots), 5–6 panel widths of travel per move at most. It never stops: it arrives 25–30° to the side of a panel, rolled 2–4°, and drifts to 5–10° while pushing in about 8%. Real depth of field, focused on the front panel, so the ones near the edge go soft. Motion blur with a 180° shutter on every move.",
    speaker:
      "On the front panel in two shots out of three, in sync, from the first frame. My picture fills the lower 80% of the panel and fades into the dark glass at the top, where the words are. Keep my skin natural: take the reds down slightly, by about a sixth, and let nothing glow on my face. The panel facing the camera is nearly flat, so my face keeps its shape. In captions and timeline shots my face stays above the text. On the other panels I play too, small, in different looks.",
    motion: [
      "Moving on: the wall turns to the next panel in 13–16 frames, strong ease in and out with a longer landing, 1% overshoot that settles in 10 frames. It starts 5–7 frames before the phrase, so the panel is there on the first word.",
      "Words come in letter by letter on their spoken time, 1 frame early: each letter rises 20% of its size and fades in over 9 frames, cyan first and then white, the letters set wide and closing up to normal tracking in 15 frames.",
      "Filling the frame: once or twice the camera pushes into a panel until its glass is the whole picture, holds about 25 frames while the main name is written, then pulls out sideways into the next turn.",
      "Things land for real: a clip or a set of tiles flies in from near the lens, turned 50° and blurred, and locks into its place in 15 frames with a ring of light on contact, tiles 2 frames apart.",
      "The cursor is a white point, 30 px, in a thin 72 px ring. It glides between targets in 9–11 frames; on the click the ring closes to 60%, and a second ring runs out to 380 px and fades in 15 frames. What it touches lifts off the glass and brightens.",
      "One thing carries the eye across: a clicked tile grows into the full player in 8 frames, a long timeline, wider than the frame, wraps round in front of me and runs under a fixed playhead, or a point of light leaves one panel and enters the next.",
    ],
    exit: "Words stay on their panel and leave the frame with it. Only when the same panel gets a new phrase do they rise 25% of their size and fade in 4–5 frames, just before the next word. The last shot pulls back until the whole wall is in view and all panels light up outwards from me in a wave, 3 frames per panel.",
    titles:
      "Hook: start close and 40° to the side of the first large panel with me already playing, then swing to the front over 1 second while the first line is written over my head and the main word lands largest in cyan. For the second phrase, turn to a new panel or show the wall with several of me. Give the brand or product name its own moment, written on glass that fills the frame.",
    captions:
      "The words on the panels are the captions, exactly as I say them. One phrase per panel on two or three lines, one key word in cyan and at least twice as large as the rest. They sit over my head, under my chin, or on the thing itself: on the clips of a timeline (dark teal, #0b424d), one white word per clip, or as a caption being set on my picture with a thin selection box. Never over my face: a moving light or line passes behind me, cut out with a matte. Where a big word stands in front of the light, it is white, and a smaller word next to it is the cyan one. Small interface text is decoration, at most two or three items per panel.",
    ae: "Design each panel as its own comp (540×888 px or larger, at 2× for close shots). Bend them with the Cinema 4D renderer: extruded shape layers and pre-comps with Geometry Options, Curvature 20–30%, placed on a circle by an expression: position = [R*sin(a), 0, −R*cos(a)], Y rotation = a. Or use a cylinder in Element 3D or CC Cylinder (Inside) for a whole row. Parent the wall to one null and turn it with Y rotation keyframes; use a one-node camera with depth of field on. Mirror the wall below the floor, flipped, at 35% with a compound blur. For the light: an ellipse stroke at the foot of the wall with Glow, a teal ramp on Screen, and CC Light Rays or Fractal Noise stretched upwards for the shafts. Track mattes hold my footage in its panel.",
    resolve:
      "In Fusion, make a panel from an ImagePlane3D with 40 subdivisions and bend it with a Bender3D (Bend, axis X), or map a row of panels on the inside of a Shape3D cylinder. Put my footage and the interface together as a 2D comp with rounded rectangle masks and use it as the material. Join the panels in one Merge3D and turn its Y rotation. Camera3D with depth of field in the Renderer3D (OpenGL, accumulation effects on) and motion blur, quality 8, shutter 180. Add a second, mirrored Merge3D for the floor, blurred and at 35%, SoftGlow on the highlights, and VolumeFog or a stretched FastNoise for the light.",
    code: "Three.js with your own shader: one plane with 40 segments per panel, bent in the vertex shader (x = sin(x·k)/k, z = (1 − cos(x·k))/k, k = 1/radius) and placed on the circle. Draw rounded corners, the light edge and the lower glow with a signed distance function in the fragment shader. Interface and words are 2D canvases used as textures; the footage is a texture of its own, drawn just in front of the glass. For motion blur and depth of field render each frame 6–20 times with time, lens position and sub-pixel offset jittered together, and average them. Draw every panel a second time mirrored at the floor. Finish with bloom, a soft highlight roll-off, grain and vignette.",
  },
  {
    id: "cutting-mat",
    name: "Cutting Mat",
    tagline:
      "Your video plays on prints lying on a green cutting mat, and the camera glides over the table from one to the next.",
    theme: "Objects & type",
    placement: "Around you",
    bestFor: ["How-to", "Creators", "Agencies", "Crafts", "Launches"],
    fonts: ["Oranienbaum", "Gloock", "Covered By Your Grace", "Inter Tight"],
    palette: ["#0f6b46", "#ffbc5c", "#fff9eb", "#e4560a", "#17150f", "#1f3fb5"],
    continuous: true,
    builds:
      "A camera looks straight down at a green craft cutting mat far larger than the frame, and I play on the things lying on it: a large photo print, a card in an orange box, an instant photo, a tablet, a strip of film frames, a page of a notebook. Each phrase of my video gets one place on the table with one object that shows what I say, and my words stand on the mat above and below it or are printed on it. At the end the camera rises over a table full of prints of me, all in sync.",
    material:
      "The mat: deep green (#0f6b46) with a fine white grid every 33 px, a stronger line every 5 squares, arcs, circles and ruler numbers at 35% white. Around it 10 to 14 photographed or rendered objects seen exactly from above: a coffee cup on a saucer, scissors with orange handles, a craft knife, a red-capped marker, pencils, a steel ruler, binder and paper clips, tape, a white cable with a blue tie, sticky notes (#ffd23a, #ff8a52, #86c5f4), a notebook, an orange box (#e4560a) with a cream label. My footage is on matte photo paper with a 27 px white margin (75 px below for a line of type) and takes the light and grain of the paper.",
    type: "Oranienbaum in capitals, stretched to 112% height, for the words that glow over the mat: the main word 260–330 px in warm gold (#ffbc5c), the small words 110–145 px in cream (#fff9eb). Gloock in near-black (#17150f), 90–170 px, for words printed on paper. Covered By Your Grace in dark ink (#1b2146) or red (#c8201c), 120–150 px, for words written on notes. Inter Tight for tiny interface text.",
    light:
      "One late-afternoon sun from the upper left. Every object has the same two shadows to the lower right: a tight dark one where it touches the mat and a soft one 15–45 px away, longer the higher the object is. A window pattern with leaf shadows lies over everything (sunlit parts 5% brighter and warm, the rest 30% darker and cool) and moves about 30 px in 10 seconds. Prints lie slightly curled, so they throw a second, softer shadow about 50 px long with a warm edge (#201004). Gold words glow and throw a halo on the mat at 20%; the cream words only have a very faint glow at 13% and a soft dark shadow, so their thin serifs stay sharp. Fine grain and a soft vignette on top.",
    camera:
      "Straight down, one continuous move with no cut. It travels to the next object in 12–14 frames with a strong ease-in-out, dips back 6–10% on the way and turns 2–4°, then keeps pushing in 5–7% while I talk. Two or three objects are always partly in the frame at the edges and drift 30–60 px during each shot. Objects near the lens slide faster than the mat.",
    speaker:
      "Always on an object, in sync, upright and unobstructed: at least 560 px wide on the main prints and 420 px on the smaller ones. The words, tools and shadows stay off my face. Some prints show me cut out on one flat colour or in a one-colour print, as other looks of the same clip.",
    motion: [
      "Objects are pushed in from the edges in 15–20 frames, outQuint, turned 15–30° at the start and straight or within 5° at the end. An object that stands where the next words go slides aside in 14 frames before they come. Paper dropped from above falls in 12 frames and lands with its shadow closing under it.",
      "Glowing words come letter by letter from the left over the time I say them: 6 frames per letter, from 0 to 100% with an 8 px blur that clears. They start 1–2 frames early.",
      "Printed words appear like ink soaking in, left to right in 5–8 frames; handwritten words are drawn along the line of writing at the speed I speak.",
      "The object does what I say, on the word: scissors snip the film strip and the two halves slide 100–190 px apart so the next words stand in the gap (“cuts”, “the whole video”), a magnifying glass stops over my face (“zooms”), a stopwatch runs (“pacing”).",
      "A cardboard arrow is the mouse: it slides to the thing I choose in 10 frames and dips 6% on the click. The next print then shoves the last one off the table, and a print on the tablet slides off and uncovers the same clip playing on the screen.",
      "Everything has motion blur from a 180° shutter, also inside the camera moves. A blurred leafy branch passes the lens on two or three of the fast moves, never over my face while I talk.",
    ],
    exit: "Nothing fades or cuts: the camera leaves the finished object behind and the words stay on the mat until they are out of frame. A print can be carried along to the next place.",
    titles:
      "Every phrase has one main word in gold, two or three times as large as the others, on the mat above or below the object I play on. A few phrases are written on the objects instead: on the white margin of a print, the label of a box, a sticky note, a button on the tablet.",
    captions:
      "These words are the captions, exactly as I say them, 1 to 6 words on up to three lines. They stay where they were written, and the camera moves on to the next free place on the mat.",
    ae: "Build the table as one 3D composition with the mat as a large layer at z 0 and one camera looking straight down. Use cut-out photos from above for the objects, or render them in Blender with one sun lamp from the upper left and a transparent background, with the shadow as a separate layer set to Multiply. Put each object on its own z height (10–300 px) so it slides against the mat, precompose my footage into the prints, and move one null for the camera with strong easing. Glow for the gold words, a leaf-shadow solid in Soft Light over everything, motion blur on with a 180° shutter.",
    resolve:
      "In Fusion, put the mat on an ImagePlane3D and every object on its own ImagePlane3D a little above it, all in one Merge3D with a Camera3D looking straight down. Use pictures of objects from above with a transparent background, or render them in Blender with one sun, and merge the shadow under each as a separate plane. My footage goes on the prints as a texture. Text+ with a write-on for the words and SoftGlow for the gold ones, and motion blur in the Renderer3D at 180°.",
    code: "Render the objects once in Blender (Cycles, orthographic camera from above, one sun, a shadow catcher as a second picture) as transparent PNGs at 1.5 times their size on screen. Draw everything as textured rectangles in one WebGL canvas in table coordinates, with a height per object for parallax and shadow offset, and one function camera(t) for the whole journey. Multiply the footage with the paper texture and a moving sunlight mask, and average 8–24 sub-frames per frame for the motion blur.",
  },
  {
    id: "block-headline",
    name: "Block Headline",
    tagline:
      "Heavy wooden letters slam down on a messy work table, right next to the prints your video plays in.",
    theme: "Objects & type",
    placement: "Around you",
    bestFor: ["Explainers", "Facts", "News", "How-to", "Business"],
    fonts: ["Bowlby One", "Inter Tight", "Permanent Marker"],
    palette: ["#e8261c", "#f2efe8", "#f6c21c", "#141414", "#1f5fa6", "#ece9e0"],
    builds:
      "The whole video is one film of a table, shot from above. Every scene is a new surface with a few tools on it and one flat thing I play in: a taped photo print, a frame of film, the photo on a newspaper front page, a clipping on a clipboard, a small old television. My key words fall from the lens as thick block letters and slam onto that surface, letter by letter. The small words in between stand in a grey box low in the frame. At the end the camera rises and the table is full of prints of me.",
    material:
      "Letters: painted wood blocks, 2 to 7 cm tall, half as deep as they are tall, face in one flat colour, bevel and sides far darker (#6d0c07 under red, #2b2a29 under white, #7a4d05 under yellow), roughness 0.42, light wear. Surfaces: white squared paper with hand-ruled green lines (#2f8d78, one square is 2.5 cm), blue card (#1f5fa6), dark planks, pale wood, a green cutting mat, charcoal felt, a red board (#a8201a). Props are modelled or photographed from above and kept to the corners: pencil, set square, steel ruler, tape roll, scissors, paper clips, marker, magnifier, stopwatch, mouse. One loud colour per scene; everything else is greyish.",
    type: "Bowlby One, capitals, letters 5% of their height apart. The main word is 750–920 px wide on a 1080 px frame and 190–270 px tall; a smaller second word is 85–150 px tall. Keep at least 60 px of air on both sides once a word has landed. Each letter lies up to 1.6° crooked. Grey box: Inter Tight Bold, 55 px, white. Handwriting: Permanent Marker in #e8261c.",
    light:
      "One hard warm lamp (#fff2df) up on the left, about 60 cm above the table, with a pool of light that fades to dark at the edges, so the frame has a natural vignette. Shadows fall down and to the right, about as long as a letter is deep, with soft ends. Very dim cool fill (#aebfd6, 25%). Fine film grain at about 30%, corners slightly out of focus.",
    camera:
      "A 50 mm lens 55–68 cm above the table, tipped 16–24° towards the viewer, so the front sides of the letters show. It never stands still: it creeps in 3–5 cm per scene, rolls 3–5° and sways like a hand-held camera (2 mm). Shallow focus on the table top.",
    speaker:
      "I play in sync, in my natural colours, in every scene: 430–890 px wide at 1080 px, always in the upper half, with my whole head in the picture. No letter, tool or shadow ever crosses my face. Print the footage with a white border, a slightly lifted corner and a weak gloss.",
    motion: [
      "A letter falls from the lens to its place in 4 frames, turning up to 26° as it comes, with real motion blur. It touches down on the first frame of its word, hops 7% of its height once (3 frames) and lies still. The next letter follows after 1.5 frames.",
      "Every hit shakes the camera for 3 frames (up to 15 px and 0.3°, fading out), throws 6 to 10 small flecks and makes the loose tools jump 3–5 mm. Something small that lies where a big word lands gets knocked aside.",
      "Flat things (prints, newspaper, clipping, yellow card, film strip) drop from the lens in 5–7 frames with a quarter turn and slap down with one small bounce.",
      "Scenes change with a whip of the camera: 5 or 6 frames out, 7 frames in, in one direction, cut in the middle of the blur. Twice an object carries the change: a newspaper falls through the frame, and the clipping I play in lifts to the lens and lands on the next surface.",
      "Marker rings and underlines draw themselves in 8–11 frames, easy ease, right after the word they mark.",
      "The camera ends by rising from 54 to 108 cm in 16 frames while eight prints rain down round me and the two biggest words slam.",
    ],
    exit: "Letters never fade or fly off. They stay where they fell and the camera whips away, or something lands on top of them.",
    titles:
      "One or two block words per phrase, always the ones that carry the meaning (such as “EDIT”, “RAW CLIP”, “CUTS”, “ONE CLICK”), red, white or yellow, below the thing I play in. For a list, use a clipboard with one row per item; when I sum it up, slap a stitched yellow card (#f5bd18) over the list and slam the words onto it in black.",
    captions:
      "The words between the block words stand in a small grey box (#404244 at 90%, 84 px tall, 18 px corners, soft shadow) centred at y 1548. Words come in one by one on their time, rising 18 px in 4 frames, and the box grows with them. It pops from 86% in 4 frames and leaves in 2 frames when the block word lands, so no word is on screen twice.",
    ae: "Best route: render the table in Cinema 4D or Blender (Cycles) and finish in After Effects. In After Effects alone: shoot or generate the surfaces and tools from above, cut the tools out, and lay them as 3D layers under a 50 mm camera tipped 20°. Extrude the letters with Element 3D or the Advanced 3D renderer (one layer per letter, 0.02 bevel, dark side material), light them with one spot and turn shadows on. Animate position Z from the camera to 0 in 4 frames, switch on motion blur (180°), and put the shake on a null above the camera with a decaying wiggle. Mask the footage into the prints as 3D layers. Marker lines are strokes with Trim Paths. Grain, corner blur and vignette go on an adjustment layer.",
    resolve:
      "In Fusion, put the surface and the cut-out tools on ImagePlane3D nodes, and make each letter a Text3D node with extrusion depth, a small bevel and a dark second material. One SpotLight with shadows, a Camera3D tipped 20°, motion blur on in the Renderer3D. Animate each letter's Translate Z from the camera to the table in 4 frames. Put the footage on its own ImagePlane3D inside the print. Shake with a CameraShake node keyed to the hits. Vignette, grain and corner blur on the Color page.",
    code: "Render the table in Blender through Python (Cycles, 8 samples plus denoising, 180° motion blur, footage as an image sequence on the prints) and lay the grey box, grain and vignette over the frames in Remotion. Or build it live in Three.js: ExtrudeGeometry letters from the font outlines with separate face and side materials, one SpotLight with a soft shadow map, a PerspectiveCamera tipped 20°, and 4 to 8 sub-frames averaged for motion blur. Take every landing time from the word timings and drive shake, flecks and jumping tools from the same list.",
  },
];
