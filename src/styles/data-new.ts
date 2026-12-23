import type { BuiltStyle } from "./types";

/** Built styles added after the first set, shown ahead of it. */
export const STYLES_NEW: readonly BuiltStyle[] = [
  {
    id: "floating-phone",
    name: "Floating Phone",
    tagline:
      "Your video plays on a 3D phone in mid-air, with glossy pink words and labels around it.",
    theme: "Objects & type",
    placement: "Around you",
    bestFor: ["Apps", "Social", "Launches", "Beauty"],
    fonts: ["DynaPuff", "Rethink Sans"],
    palette: ["#ff4fb4", "#ff6fc4", "#f59ad0", "#ffffff", "#3a1450"],
    continuous: true,
    builds:
      "A large 3D phone floats in the middle of the frame and my whole video plays on its screen. Behind it is the same video, heavily blurred, 50% brighter and 15% more saturated. My words stand above it as glossy inflated letters, small white labels fly in when I name something, and hearts and four-point stars turn slowly around it.",
    material:
      "The phone: a metal frame (#d9cfd6, roughness 0.2), black bezel, a clear glass reflection at 13% over the screen, pink glass back (#f59ad0) with three lenses. Letters, hearts and stars: glossy pink plastic, #ff4fb4 and #ff6fc4, roughness 0.17 with a clear coat. Labels: white pills 104 px tall with a pink icon tile and text in #3a1450.",
    type: "DynaPuff Bold, lowercase apart from names, extruded 34 px with a round 7 px bevel. The main line is up to 186 px or 850 px wide, the small line above it 100 px. Labels: Rethink Sans Bold, 46 px.",
    light:
      "A soft studio: a large white panel above, a narrow blue one on the left, a warm one on the right and a pink glow from below. A soft shadow (#23041c at 42%, 34 px blur, 30 px down) sets everything off the background.",
    camera:
      "Locked, about 39° vertical field of view. The background slides 26 px against the phone's sway, which gives the depth.",
    speaker:
      "On the phone's screen, 566×1244 px, cropped at the sides so the face is in the middle. The dynamic island never covers the head.",
    motion: [
      "The phone always floats: 9 px up and down, and turned 15–20° to one side. It turns to the other side over 22–30 frames at each new thought, easy ease.",
      "On the two strongest words (such as “one click”) it spins a full 360° in 26 frames, easy ease, and comes 40 px closer. The screen faces the viewer again before the next sentence.",
      "Each word pops up 1 frame early: scale 35 to 100% in 7 frames with a small overshoot, tipping up from 40°.",
      "A label pops in on its word in 9 frames with the same overshoot, sways with the phone, and shrinks away in 4 frames.",
      "Hearts and stars turn once in about 160 frames and swell by 35% for 9 frames on a key word.",
    ],
    exit: "A line of text leaves on the single frame the next one starts. The phone never leaves.",
    titles:
      "There is one title area, above the phone, from the first frame to the last. Each new line replaces the last one, with the main word on the lower, larger row.",
    captions:
      "The pink words are the captions, exactly as I say them, 1 to 5 words on 1 or 2 rows, centred around y 325. Labels name a thing or an action in 1 or 2 words, at most three at once, half over the edge of the phone and never over my face.",
    ae: "Use Element 3D, or the Advanced 3D renderer with a phone model in GLB format, and replace the screen material with the footage comp. Extrude the text layers with a round bevel and light them with an environment light from a studio HDRI. Parent everything to one null for the float, and blur a copy of the footage for the background.",
    resolve:
      "In Fusion, build the phone from extruded rounded shapes or import a model with FBXMesh3D, and put the footage on the screen with an ImagePlane3D. Use Text3D with a round bevel, a Blinn or Cook Torrance material and a ReflectMap for the gloss. Join it all in one Merge3D, and lay the render over a blurred copy of the footage.",
    code: "Three.js: extrude rounded rectangles for the phone, and put the footage on the screen as a texture loaded frame by frame. Letters are ExtrudeGeometry made from the font's outlines, in MeshPhysicalMaterial with a clear coat, lit by an environment map of glowing panels. The background is the footage with a CSS blur under a transparent canvas.",
  },
];
