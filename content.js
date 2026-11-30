// All text on the page lives here. Edit this file to change what the page says;
// index.html and script.js do not need to change.
// Facts come from the SkinKit paper (Ku et al., IMWUT 2021). "TODO" marks what the paper
// does not say and still needs to be confirmed with the mentor.
// shot: the clip ID from the shot list. Put the exported clip in images/ and set media.

window.SKINKIT = {
  // ---------- Part 1: Introduction ----------
  // Each part of the Introduction says its point in one sentence (viki 11/10); details live in the Make and Use steps.
  // The intro says what SkinKit is and what it is for. The counts (5 + 1 wire modules, 16 electronic modules)
  // come right after it, in "About the kit", so they are not repeated here.
  // Then "parts" introduces the two paths, Make and Use (their names and pitches are in paths below).
  headline: "Electronics you wear like a temporary tattoo.",
  intro: "SkinKit is a construction kit for building interactive devices that sit right on your skin, so anyone can try out an idea on the body quickly, with no coding and no soldering.",
  parts: {
    title: "The tutorial: Make and Use",
    lead: "This tutorial has two parts: Make, for those who fabricate their own skin cloth and wire modules, and Use, for everyone."
  },
  overviewVideo: { youtube: "https://youtu.be/Er8yJwxMnp4", shot: "0-00" }, // the lab's SkinKit video, as on the SkinKit page of the lab site

  // The three steps of the prototyping workflow in the paper (section 3.5)
  how: [
    { title: "Build the circuit", text: "Line up electronic modules in order, starting with a power module." },
    { title: "Lay it out with wire modules", text: "Fit wire modules into a shape and click the electronic modules on, with every arrow pointing the same way." },
    { title: "Wear and preview it", text: "Try it on your body, move the modules until it fits, then fix it with medical-grade tape." }
  ],

  // "What's in the kit", right under the intro: an overview only (the details are in the Make and Use steps).
  // Two cards, each with one overview image. count is the big number on the card; highlight (optional) is a line shown in bold under a card's text.
  kit: [
    { count: "5 + 1", name: "Wire modules", image: "images/kit-wire-modules.jpg", text: "Diamonds of skin cloth that carry power, signal and ground between electronic modules, in five shapes plus a blank piece to decorate." },
    { count: "16", name: "Electronic modules", image: "images/kit-electronic-modules.jpg", text: "Small flexible circuit boards that click on with magnets: 5 sensors, 4 modifiers, 5 actuators and 2 power modules.", highlight: "You can also make the ones you need yourself." }
  ],

  // "How the modules connect" (paper section 3.3 and Fig. 1, Fig. 7). Shown in the "Use the kit" path:
  // the diagram and points on the step with block: "connect", the three joins on the step with block: "joins".
  connect: {
    diagram: { image: "images/connect-exploded.jpg", alt: "Exploded view of one joint: top magnets, the flexible circuit board with its colored chip, the flap of the wire module, and the bottom magnets under the metal lines.", caption: "One joint, pulled apart. Diagram from the SkinKit paper (Ku et al., IMWUT 2021, Fig. 1)." },
    points: [
      { title: "Magnets clamp the lines", text: "Six magnets on the circuit module line up with six magnets under the wire modules' metal lines. They pull together through the board and the lines, pressing them into a solid electric contact." },
      { title: "It only fits one way", text: "The two rows of magnets have opposite poles, so a module only clicks on in the direction the signal flows. Arrows on the modules show which way that is." },
      { title: "Lift it off to reuse it", text: "Pull a module off and snap it on somewhere else. You can rearrange the pieces as often as you like." }
    ],
    typesTitle: "Three ways to join pieces",
    types: [
      { name: "Flap to flap", image: "images/connect-flaps.png", text: "The circuit module sits on both flaps. Steadier, for curvier parts of the body." },
      { name: "Flat to flat", image: "images/connect-flat.png", text: "The circuit module lies across two flat ends. Slimmer, for flat, smooth skin." },
      { name: "Flap to flat", image: "images/connect-wire.png", text: "A flap folds onto a flat end, with no circuit module. Extends the circuit or goes around the body." }
    ],
    rule: "The one rule: keep the signal going one way. Line up the arrows on every piece.",
    credit: "Drawings from the SkinKit paper (Ku et al., IMWUT 2021, Fig. 7)."
  },

  // Lab photos of SkinKit on the body (press images "7_SkinKit_*_example"). pos = CSS object-position, keeps the device in frame.
  examples: [
    { label: "Chest", image: "images/ex-chest.jpg", pos: "48% 62%" },
    { label: "Shoulder", image: "images/ex-shoulder.jpg", pos: "28% 56%" },
    { label: "Back of the neck", image: "images/ex-neck.jpg", pos: "52% 50%" },
    { label: "Hand", image: "images/ex-hand.jpg", pos: "55% 50%" },
    { label: "Leg", image: "images/ex-leg.jpg", pos: "65% 40%" }
  ],

  // Four color families (paper, Fig. 3).
  families: [
    { id: "sensor", name: "Sensors", color: "#F2C230", plain: "Notice something about you or the world." },
    { id: "modifier", name: "Modifiers", color: "#3E7CC9", plain: "Change the signal on its way through." },
    { id: "actuator", name: "Actuators", color: "#FFFFFF", plain: "Do something you can see, hear or feel." },
    { id: "power", name: "Power", color: "#D9443A", plain: "Give the circuit energy." }
  ],

  // The 16 modules from the paper, plus the DIY board shown in Fig. 3.
  // image = photo of the module (lab press image "2_FPCB_modules").
  modules: [
    { name: "Proximity", family: "sensor", does: "Notices when something comes close.", image: "images/fpcb-proximity.jpg" },
    { name: "Light", family: "sensor", does: "Reacts to how bright it is around you.", image: "images/fpcb-light.jpg" },
    { name: "Capacitive touch", family: "sensor", does: "Notices when you touch its pad.", image: "images/fpcb-capacitive-touch.jpg" },
    { name: "Temperature", family: "sensor", does: "Feels how warm your skin is.", image: "images/fpcb-temperature.jpg" },
    { name: "Pressure", family: "sensor", does: "Senses air pressure, for example a deep breath.", image: "images/fpcb-pressure.jpg" },
    { name: "Blink", family: "modifier", does: "Turns a steady signal into on-off blinking.", image: "images/fpcb-blink.jpg" },
    { name: "Fade", family: "modifier", does: "Makes the signal rise and fall smoothly.", image: "images/fpcb-fade.jpg" },
    { name: "Inverter", family: "modifier", does: "Flips the signal: on becomes off, off becomes on.", image: "images/fpcb-inverter.jpg" },
    { name: "Volume knob", family: "modifier", does: "Turn it to make the output stronger or weaker.", image: "images/fpcb-volume.jpg" },
    { name: "LED", family: "actuator", does: "Lights up.", image: "images/fpcb-led.jpg" },
    { name: "Vibration", family: "actuator", does: "Buzzes gently against your skin.", image: "images/fpcb-vibration.jpg" },
    { name: "Buzzer", family: "actuator", does: "Makes a sound.", image: "images/fpcb-buzzer.jpg" },
    { name: "Shape-memory alloy", family: "actuator", does: "A small coil that tightens when it warms up. Needs external power.", image: "images/fpcb-sma.jpg" },
    { name: "Thermochromic", family: "actuator", does: "Changes color when it warms up. Needs external power.", image: "images/fpcb-thermochromic.jpg" },
    { name: "Main power", family: "power", does: "Holds the battery. Every circuit starts here.", image: "images/fpcb-main-power.jpg" },
    { name: "External power", family: "power", does: "Extra power for the modules that heat up.", image: "images/fpcb-external-power.jpg" },
    { name: "DIY protoboard", family: "power", does: "Lets you add your own components. TODO: confirm it is in the kit.", image: "images/fpcb-diy-protoboard.jpg" }
  ],

  // ---------- Part 2: Make & use ----------
  paths: {
    // highlight (optional): a key point shown in bold on the path card.
    // audience: the small line above each path's name. Everyone learns Use; only kit makers need Make.
    make: {
      name: "Make the kit",
      audience: "For kit makers",
      pitch: "Make the skin cloth and the wire modules that hold everything together, from tattoo paper, magnets and conductive tape.",
      highlight: "You make two sheets of skin cloth: one to cut with the machine, one to cut with scissors.",
      note: ""
    },
    use: {
      name: "Use the kit",
      audience: "For everyone",
      pitch: "Using the kit comes down to one step: connecting the modules. First meet the pieces you will use, then watch how they connect, then a few things to keep in mind.",
      note: ""
    },
    availability: "SkinKit is not for sale right now. Kits are used in Hybrid Body Lab workshops and courses."
  },

  // image (optional): a close-up shown when someone clicks that item in the step photo.
  // link (optional): { text, href }. Leave href empty to show "link coming soon" until the file is online.
  materials: {
    make: [
      { name: "Temporary tattoo paper", note: "Silhouette temporary tattoo paper, with the adhesive sheet from its package. You need four: two for each skin cloth sheet.", image: "images/mat-tattoo-paper.jpg" },
      { name: "Water-soluble stabilizer", note: "Sulky water-soluble textile stabilizer, the middle layer.", image: "images/mat-stabilizer.jpg" },
      { name: "Plastic scraper", note: "Presses the layers flat and pushes out bubbles." },
      { name: "Scissors and water", note: "" },
      { name: "Foam brush or sponge", note: "Anything that wets the paper backing works. Spread water over it so it lifts off." },
      { name: "Electronic cutting machine", note: "Cuts the skin cloth into diamonds with 4 cm sides. We share the cut file, so you can download it and cut the same shapes.", link: { text: "Download the cut file (Silhouette Studio, .studio3)", href: "files/skinkit-diamonds-40mm.studio3", download: "skinkit-diamonds-40mm.studio3" } }
    ],
    // Second half of the make path: turning skin cloth into wire modules (step with materials: "modules")
    modules: [
      { name: "Skin cloth diamonds", note: "The pieces you cut in the last step.", image: "images/mat-skin-cloth.jpg" },
      { name: "Second skin cloth sheet", note: "The Letter-size sheet you kept whole. The magnets go on it, then you cut it apart with scissors.", image: "images/mat-skin-cloth.jpg" },
      { name: "Magnet template", note: "US Letter paper (8.5 × 11 in). Print at 100% / actual size, not Fit to page. It shows where every magnet goes.", link: { text: "Download the PDF (US Letter)", href: "downloads/skinkit-magnet-sheet-v11.pdf" } },
      { name: "Conductive fabric tape", note: "Becomes the three lines on each wire module.", image: "images/mat-conductive-tape.jpg" },
      { name: "Mini magnets", note: "2 mm wide, 1 mm thick.", image: "images/mat-magnets.jpg" },
      { name: "Scissors", note: "For cutting the tape and the magnet sheet into strips." },
      { name: "Double-sided tape", note: "Covers the second skin cloth sheet, and cut into small triangles for the corners of each diamond." },
      { name: "Tweezers", note: "For placing and lining up the tiny magnets.", image: "images/mat-tweezers-3.jpg" },
      { name: "Single-sided tape", note: "Clear tape, like Scotch tape. Holds the skin cloth sheet still on the template, then seals the magnets in." },
      { name: "Craft knife and ruler", note: "On a cutting mat. For cutting the magnet sheet into long strips." },
      { name: "Cutting mat", note: "Work on it so the craft knife does not cut into your table." },
      { name: "Arrow stickers", note: "Small red arrows. One goes on each wire module to show which way the signal flows." },
      { name: "Multimeter", note: "Only if you make a Cross: you test its lines for shorts at the end.", image: "images/mat-multimeter.jpg" }
    ],
    use: [
      { name: "Circuit modules", note: "The colored blocks, 2 × 2 cm each.", image: "images/mat-circuit-modules.jpg" },
      { name: "Wire modules", note: "Diamond pieces of skin cloth with three metal lines and magnets." },
      { name: "Double-sided tape", note: "Regular tape to fix your layout, and medical-grade tape (e.g. Vapon clear tape) for your skin.", image: "images/mat-tape.jpg" },
      { name: "Scissors and tweezers", note: "Tweezers help separate the tiny magnets." }
    ]
  },

  chapters: [
    { id: "m1", path: "make", name: "Make two sheets of skin cloth" },
    // byType: after the step with choices, the chapter's steps are done once per wire module type,
    // and the step list shows one group per type.
    { id: "m2", path: "make", name: "Make the strips" },
    { id: "m3", path: "make", name: "Make the modules", byType: true },
    { id: "u1", path: "use", name: "Connect the modules" },
  ],

  // One step = one short looping clip. media: { video: "images/1-01.mp4" } or { image: "images/1-01.jpg" }.
  // marks (optional, video only): key actions in the clip, { t: seconds from the start, text }. Each gets a dot on the progress line, and its text shows under it while it plays.
  // materials: true shows that path's materials list in the step; a name ("modules") shows that list instead.
  // choices (optional): cards shown under the text, { id, name, image, text, go }. go = shot of the step a card opens (it also picks that type).
  // callout (optional): a key point shown in bold in a box before the step text.
  // forType (optional): a note per wire module type, shown with a type picker. media: false hides the media box.
  // wireBase: the wire module type the step videos show; it is picked by default. For other types, a step with forType
  // shows a blank video box and only their own note (none yet: left blank until they are filmed).
  // need (optional): what this step uses, shown as "You need" under the text. A name from the materials lists
  // reuses that item's photo; { name, note, image } adds a one-off. Leave it out on "Gather your materials" steps.
  wireBase: "double-flaps",
  steps: [
    { chapter: "m1", shot: "1-01", title: "Gather your materials", callout: "You make two sheets of skin cloth: one for the cutting machine to cut into diamonds, and one for the magnets that you cut with scissors.", text: "Lay out everything below so it is within reach. The list is for both sheets.", materials: true, tip: "", media: {
        image: "images/materials-make-v4.jpg",
        // Clickable things on the photo, in % of its width/height (a dot marks each one; dot: [x, y] in % of the area moves it). item = a name from materials (uses its note and image);
        // label/text/image override or describe things that are not on the list.
        hotspots: [
          { item: "Water-soluble stabilizer", x: 16.5, y: 6, w: 35, h: 20 },
          { item: "Plastic scraper", x: 52.5, y: 4, w: 15, h: 19 },
          { item: "Temporary tattoo paper", x: 20.5, y: 28, w: 29, h: 69 },
          { label: "Adhesive sheets", text: "Come in the tattoo paper package. One goes on the shiny side of each tattoo paper.", image: "images/mat-adhesive.jpg", x: 52.5, y: 29, w: 28, h: 66 },
          { label: "Scissors", text: "For cutting the stabilizer to the size of the paper.", x: 79.5, y: 16, w: 12, h: 51 },
          { item: "Foam brush or sponge", x: 7.0, y: 43, w: 12, h: 42.5 }
        ]
      } },
    { chapter: "m1", shot: "1-02", title: "Add adhesive to two tattoo papers", text: "Take two sheets of temporary tattoo paper. On the shiny silicone side of each, apply the double-sided adhesive sheet that comes in the package. You end up with two identical sheets, each with adhesive on its shiny side.", tip: "", need: ["Temporary tattoo paper", { name: "Adhesive sheets", note: "From the tattoo paper package", image: "images/mat-adhesive.jpg" }, "Plastic scraper"], media: { video: "images/1-02-v8.mp4", marks: [
          { t: 0, text: "Peel the backing off the adhesive sheet" },
          { t: 4.5, text: "Lay it on the shiny side of the tattoo paper" },
          { t: 10.67, text: "Scrape out the bubbles" },
          { t: 13.95, text: "Repeat on the second sheet" }
        ] } },
    { chapter: "m1", shot: "1-03", title: "Sandwich the stabilizer", text: "Cut a piece of water-soluble stabilizer the same size as the paper. Stick one tattoo paper on each side of it, adhesive facing in. Press out any bubbles.", tip: "Press from the center outward. Bubbles weaken the layers.", need: [{ name: "The two tattoo papers from the last step", image: "images/mat-tattoo-paper.jpg" }, "Water-soluble stabilizer", "Scissors", "Plastic scraper"], media: { video: "images/1-03-v8.mp4", marks: [
          { t: 0, text: "Lay the first tattoo paper on the stabilizer, adhesive side down" },
          { t: 5.97, text: "Press out the bubbles" },
          { t: 8.7, text: "Flip it over" },
          { t: 10.98, text: "Add the second tattoo paper on the other side" },
          { t: 17.5, text: "Press out the bubbles again" }
        ] } },
    { chapter: "m1", shot: "1-04", title: "Peel and dry", text: "Wet both sides with water. The paper backings will lift off easily. Let it dry for about an hour. This is your skin cloth. Repeat Steps 2 to 4 to make the second sheet.", tip: "", need: ["Water", "Foam brush or sponge"], media: { video: "images/1-04-v10.mp4", marks: [
          { t: 0, text: "Wet the paper backing" },
          { t: 5.52, text: "Flip it over" },
          { t: 7.63, text: "Wet the other side" },
          { t: 12.08, text: "Peel the backing papers off slowly" },
          { t: 21.38, text: "Let it dry for about an hour" }
        ] } },
    { chapter: "m1", shot: "1-04c", title: "Cut it into diamonds", callout: "One sheet is for cutting. Save the other sheet whole for the next stage.", text: "Download our cut file (link below), open it in your cutting machine's software, load one dry sheet of skin cloth and cut. That is all. The saved sheet holds the magnets in Make the wire modules.", tip: "The diamonds have 4 cm sides and edges that fit into each other like a puzzle.", need: ["Electronic cutting machine"], figure: { image: "images/cutfile-preview.png", alt: "Preview of the cut file: a grid of 4 by 5 squares, each with short diagonal cuts, that the cutting machine cuts into the skin cloth." }, media: null },
    { chapter: "m2", shot: "1-05m", title: "Gather your materials", callout: "Three layers of tape, three jobs: single-sided tape around the edges holds the sheet still, double-sided tape over the whole sheet holds the magnets, and single-sided tape on top seals them in.", text: "Lay out everything below. First you make the magnet strips, which every type of wire module uses.", materials: "modules", tip: "", media: {
        image: "images/materials-modules-21.jpg",
        hotspots: [
          { item: "Single-sided tape", x: 25.1, y: 19.9, w: 11.0, h: 11.3 },
          { item: "Mini magnets", x: 39.7, y: 11.2, w: 10.2, h: 23.6 },
          { item: "Arrow stickers", x: 60.1, y: 17.1, w: 16.4, h: 21.8 },
          { item: "Double-sided tape", x: 27.4, y: 34.7, w: 9.7, h: 12.0 },
          { item: "Craft knife and ruler", x: 24.2, y: 51.9, w: 6.6, h: 28.4 },
          { item: "Magnet template", x: 37.0, y: 39.4, w: 21.7, h: 48.3 },
          { item: "Second skin cloth sheet", x: 58.4, y: 42.4, w: 14.3, h: 34.9 },
          { item: "Cutting mat", x: 73.5, y: 47.3, w: 4.6, h: 13.8 },
          { item: "Scissors", x: 68.2, y: 64.2, w: 7.8, h: 17.4 },
          { item: "Craft knife and ruler", x: 88.7, y: 24.1, w: 2.9, h: 51.7 },
          { item: "Multimeter", x: 2.7, y: 59.9, w: 14.3, h: 40.1 }
        ]
      } },
    { chapter: "m2", shot: "1-07a", title: "Lay the skin cloth over the template", figure: { image: "images/tape-layers-v2.png", alt: "Three stages seen from above: single-sided tape on the four edges, then double-sided tape over the whole sheet, then single-sided tape over the magnets. Below, a side view of the layers from bottom to top: template paper (not stuck), skin cloth, double-sided tape, magnets, single-sided tape." }, text: "Print the magnet template on US Letter paper at 100% (actual size, not Fit to page). Lay your second skin cloth sheet on top of it. Skin cloth is see-through, so the pattern shows. Then fix all four edges in place with single-sided tape, so the sheet cannot slide while you work on it.", tip: "One sheet holds 64 black and 64 white short strips, the magnets for up to 64 wire modules (fewer if you make Cross), so you place them all in one go.", need: ["Second skin cloth sheet", "Magnet template", "Single-sided tape"], media: { video: "images/1-07a-v9.mp4", marks: [
          { t: 0, text: "Tape layer 1 of 3: fix all four edges with single-sided tape" },
          { t: 3.5, text: "Lay the skin cloth on the template" },
          { t: 12.2, text: "Fix one edge with single-sided tape" },
          { t: 18.7, text: "Tape the other edges the same way" }
        ] } },
    { chapter: "m2", shot: "1-07a2", title: "Cover it with double-sided tape", figure: { image: "images/tape-layers-v2.png", alt: "Three stages seen from above: single-sided tape on the four edges, then double-sided tape over the whole sheet, then single-sided tape over the magnets. Below, a side view of the layers from bottom to top: template paper (not stuck), skin cloth, double-sided tape, magnets, single-sided tape." }, text: "Cover the whole skin cloth with double-sided tape. Lay the strips side by side, with no gaps between them, and press each one flat. The magnets stick to this tape in the next step, so every dot on the template needs tape over it.", tip: "Keep the strips straight and touching. A gap means a magnet has nothing to hold on to.", need: ["Double-sided tape"], media: { video: "images/1-07a2-v12.mp4", marks: [
          { t: 0, text: "Tape layer 2 of 3: cover the whole sheet with double-sided tape" },
          { t: 3.5, text: "Use double-sided tape" },
          { t: 8.0, text: "Pull out a strip and tear it off" },
          { t: 12.2, text: "Lay it across the skin cloth and press it flat" },
          { t: 20.3, text: "Keep adding strips side by side until the skin cloth is covered" }
        ] } },
    { chapter: "m2", shot: "1-07", title: "Place the magnets", callout: "Every magnet in a strip must face the same way. All the magnets on black dots go the same face up, and all the magnets on white dots go flipped. If even one is the wrong way round, the module will not click on.", text: "Put a magnet on every dot. You can do it in two ways, so use whichever feels easier. With tweezers: pull one magnet off the stack and set it down on a dot. By hand: pick a magnet off the stack with your fingers and press it onto a dot. If you use your fingers, take extra care that every magnet in a strip faces the same way. Black dots are one face up. White dots are flipped, so their pole is opposite. You don't need to mark anything: the template shows where each magnet goes.", tip: "Not sure a strip is right? Hold your stack of magnets over it: every magnet in the strip should react the same way, all pulling toward the stack or all pushing away. If one behaves differently, flip it. Which face is N does not matter.", need: ["Mini magnets", { name: "Tweezers or your fingers", note: "Either works", image: "images/mat-tweezers-3.jpg" }], media: { video: "images/1-07-v16.mp4", marks: [
          { t: 0, text: "The two rows have opposite poles" },
          { t: 4.77, text: "Way 1, with tweezers: pull a magnet off the stack" },
          { t: 8.77, text: "Set it down on a dot" },
          { t: 13.37, text: "Way 2, by hand: press each magnet onto a dot, every one in a strip facing the same way" },
          { t: 17.67, text: "All the magnets in place, every strip facing the same way" }
        ] } },
    { chapter: "m2", shot: "1-07s", title: "Cover the magnets with tape", figure: { image: "images/tape-layers-v2.png", alt: "Three stages seen from above: single-sided tape on the four edges, then double-sided tape over the whole sheet, then single-sided tape over the magnets. Below, a side view of the layers from bottom to top: template paper (not stuck), skin cloth, double-sided tape, magnets, single-sided tape." }, text: "Lay single-sided tape over the rows of magnets and press it down firmly over every one. The tape seals the magnets in, so none fall off when you cut the sheet apart.", tip: "Press around each magnet with your fingertip so the tape hugs it closely.", need: ["Single-sided tape"], media: { video: "images/1-07s-v7.mp4", marks: [
          { t: 0, text: "Tape layer 3 of 3: seal the magnets with single-sided tape" },
          { t: 3.5, text: "Lay single-sided tape over the rows of magnets" },
          { t: 13.5, text: "Press it down over every magnet" }
        ] } },
    { chapter: "m2", shot: "1-07b", title: "Cut the sheet into strips", text: "Cut the sheet into long strips along the solid lines with a craft knife and ruler. Then snip each long strip into short strips with scissors, one at a time. Hold the long strip firmly in your other hand while you cut, so it does not shift and every short strip comes out the same size. The template paper underneath is not stuck to the skin cloth, so the strips come away on their own, with no backing to peel. Each wire module uses two strips, one for each end (a Cross uses four).", callout: "If you placed the magnets exactly as the template shows, you end up with the same number of black-dot strips and white-dot strips: 64 of each from a full sheet.", tip: "", need: [{ name: "Craft knife and ruler", note: "On a cutting mat" }, "Scissors"], media: { video: "images/1-07b-v12.mp4", marks: [
          { t: 0, text: "Cut along the lines with a craft knife and ruler" },
          { t: 9, text: "You end up with one long strip" },
          { t: 12, text: "Hold the strip firmly in one hand and snip off one short strip" },
          { t: 15.5, text: "Snip the next one, keeping a tight grip so it doesn't shift" },
          { t: 24.3, text: "Short strips ready: as many black-dot strips as white-dot strips" }
        ] } },
    { chapter: "m3", shot: "1-05t", title: "Choose the modules you are going to make", text: "Your magnet strips are ready. Now turn the skin cloth diamonds into wire modules. SkinKit has five types plus a blank one. Flap-in and Flap-out are made the same way, so they share one entry below. Choose the ones your design needs; you can also make several at a time. Every type is made with the same steps: tape the corners, use the template to choose the strips and where they go, then add the lines. Only the details change, and each step shows a drawing for the type you pick.", tip: "The arrow sticker shows which way the signal flows. When you lay the pieces out, keep every arrow following the same direction, from input to output.", choices: [
        { id: "flat", name: "Flat", brief: "No flaps. Slimmer, for flat, smooth skin.", image: "images/wire-flat.jpg", go: "1-05c", text: "No flaps. Two Flat ends make a flat-to-flat joint with a circuit module across them: a slimmer joint for flat, smooth skin, where a slim form matters more than flexibility. A Flat end can also take a folded flap from another piece (flap-to-flat), a wire-only joint with no circuit module, for extending the circuit, going around a part of the body or changing the shape." },
        { id: "flap-in", name: "Flap-in / Flap-out", brief: "A flap on one end. Steadier, for curvier parts of the body. In and Out differ only in magnet polarity.", image: "images/wire-flap-in-out.jpg", go: "1-05c", text: "A flap on one end. A flap is a strip of skin cloth that moves like a hinge, so a circuit module sitting on the flaps of two pieces (flap-to-flap) stays connected when the body bends: use it on curvier parts of the body. The only difference between Flap-in and Flap-out is the magnet polarity, which always matches the signal direction. They are made the same way, just mirrored, so the steps show them together." },
        { id: "double-flaps", name: "Double flaps", brief: "Flaps on both ends, so it takes a circuit module at either end.", tag: "Shown in the videos", image: "images/wire-double-flaps.jpg", go: "1-05c", text: "Flaps on both ends: Flap-in and Flap-out in one piece, so it can take a circuit module on a flap at either end." },
        { id: "cross", name: "Cross shape", brief: "A four-way piece that turns the circuit or splits it in two.", image: "images/wire-cross-v2.jpg", go: "1-05c", text: "A four-way piece. It turns the circuit, or branches it into two ways." },
        { id: "blank", name: "Blank", brief: "No lines or magnets. Decoration, and fills out the shape.", image: "images/wire-blank.jpg", go: "1-05c", text: "Plain skin cloth with no lines or magnets. For decoration, and to fill out the shape you wear. It only needs one step: tape the corners, and it is ready." }
      ], media: false },
    { chapter: "m3", shot: "1-05c", title: "Tape the corners", text: "Start with a skin cloth diamond you cut in Step 5. Cut small triangles from the double-sided tape and stick one on each corner of the diamond. Leave the backing on: you peel it off later, when you want to stick pieces together for good.", tip: "", need: ["Skin cloth diamonds", "Double-sided tape", "Scissors"], media: { video: "images/1-05c-v4.mp4", marks: [
          { t: 0, text: "Cut the double-sided tape into small triangles" },
          { t: 8.2, text: "Stick a triangle on each corner of the diamond" },
          { t: 19.3, text: "Leave the backing on for now" }
        ] } },
    { chapter: "m3", shot: "1-07c", title: "Choose the strips and where they go", onlyFor: ["flat", "flap-in", "double-flaps", "cross"], figureByType: {
        "flat": { image: "images/flat-strips-v3.png", alt: "Three steps for Flat: pick a strip from a black-dot row and one from a white-dot row; hold them face to face, they should snap together (if they push apart, swap one); place them, black just inside the square at the input end and white at the output end." },
        "flap-in": { image: "images/flap-strips-v1.png", alt: "Three steps for Flap-in and Flap-out: pick two white-dot strips for Flap-in or two black-dot strips for Flap-out; Flap-in: Flap-in and Flap-out on the template. Flap-in: white strip on the input flap, white strip just inside the square at the output end. Flap-out: black strip just inside the square at the input end, black strip on the output flap." },
        "double-flaps": { image: "images/double-flaps-strips-v1.png", alt: "Three steps for Double flaps: pick one black-dot and one white-dot strip; hold them face to face, they should snap together; Double flaps on the template: white strip on the input flap, black strip on the output flap." },
        "cross": { image: "images/cross-strips-v2.png", alt: "Three steps for Cross: pick two black-dot and two white-dot strips; pair a white with a black face to face; Cross on the template: one strip per arm, white on the two input arms, black on the two output arms." }
      }, callout: "The magnet poles matter most in this step. If a strip faces the wrong way, two modules push apart instead of snapping together, and the circuit will not connect. A flat end takes black at the input and white at the output. A flap flips over when it folds, so it takes the opposite colour: white on an input flap, black on an output flap.", figure: { image: "images/flap-fold-v1.png", alt: "Flap-in, open and then folded under: the white magnets on the flap turn over and act as black, where a flat end's black magnets sit." }, text: "This works the same for every type. The drawing shows the answer for your type: which strips to pick, how to test them, and where they go. The printed template shows where each strip goes and which colour of magnet it takes. Choose the strips for this module and lay one at each end of the diamond to see where it goes, with its plain edge (no red marks) along the edge of the inner square: on a flap the strip covers the flap, on a flat end it sits just inside the square. The red arrows on the template show the way the signal flows.", forType: {
      "flat": "1 black + 1 white. Both ends are flat: black just inside the square at the input end, white just inside the square at the output end. From the strips you made, pick two with opposite poles, so they attract each other. To check, hold them face to face: if they snap together they are a pair; if they push apart, swap one for a strip from the other kind of row. Then lay them in place, same side up as on the sheet. Each strip is as long as the inner square, so it lines up easily.",
      "flap-in": "Flap-in and Flap-out are made the same way, just mirrored. The video shows one of them.\nFlap-in, 2 white: white on the input flap (it flips when the flap folds), white just inside the square at the output end.\nFlap-out, 2 black: black just inside the square at the input end, black on the output flap (it flips when the flap folds).",
      "double-flaps": "1 white + 1 black. White on the input flap, black on the output flap. Both flip when the flaps fold.",
      "cross": "You need 4 strips: 2 from white-dot rows and 2 from black-dot rows, one strip per arm.\n1. Pair them first: hold a white strip and a black strip face to face. If they snap together, they are a pair.\n2. White strips go on the two input arms (right and bottom, where the circuit comes in), black strips on the two output arms (left and top). See the drawing.\n3. Each strip covers its arm, with its plain edge along the edge of the centre square.\n4. Lay them in place, same side up as on the sheet.\nThe arms fold under when you use the module, which flips the strips. That is why the input arms take white."
    }, tip: "", need: ["Skin cloth diamonds"], media: null },
    { chapter: "m3", shot: "1-05", title: "Add the three lines", onlyFor: ["flat", "flap-in", "double-flaps", "cross"], titleByType: { "cross": "Add the six lines" }, figureByType: { "cross": { image: "images/cross-lines-v3.png", alt: "Cross in four steps: three conductive lines across; tape over the six crossings that must not touch; three lines down, touching only at bottom-left, middle and top-right; tape over the centre and add two arrows, right to left and bottom to top.", more: [{ image: "images/cross-flow-v1.png", alt: "How the current flows in a Cross: turn a module so its arrow points right and the lines read power, signal, ground from top to bottom. On the Cross (arrows left and up) the horizontal lines read ground, signal, power from top to bottom and the vertical lines power, signal, ground from left to right, so only the bottom-left, middle and top-right crossings join the same names. The other six are taped apart, because power touching ground would short the circuit." }] } }, text: "Peel the backing off a strip of conductive fabric tape. Stick it across the diamond so it fully covers one magnet at each end, and fold each end around the edge of the flap. Repeat twice more for three lines: power, ground and signal. A Cross has six lines, three in each direction. Then stick an arrow sticker in the middle to show which way the signal flows.", callout: "The arrow on your first module can point either way. On every module after that, follow the first one: hold the new module next to it so their magnets snap together, and point its arrow the same way. Only modules that connect let the circuit run.", forType: {
      "double-flaps": "Run each line from one flap across to the other.",
      "flat": "First stick the two magnet strips down with double-sided tape, one just inside each end of the square. Then cut each line long enough to cover the magnets at both ends. At the end, trim the arrow sticker so it does not cover the joint, and stick it in the middle.",
      "flap-in": "Flap-in and Flap-out are made the same way, just mirrored. The video shows one of them. First stick the two magnet strips down with double-sided tape (the video shows this step on a Flat module): one on the flap, one just inside the square at the other end.",
      "cross": "1. Cut six lines of conductive tape, about 6 cm each (this length matters). That is a little longer than the module, so each end folds over and covers the magnet on the other side.\n2. Lay three lines across, starting with the middle one. Keep each line straight and line its ends up with the edge of the strips. Press it flat.\n3. Before laying the other three, work out where lines may touch. Follow the arrows: only three crossings may connect, bottom-left, middle and top-right. Cover the other six crossings with a piece of tape a little wider than the line, so those lines cannot touch.\n4. Lay three lines the other way, the same way as before, over the taped spots.\n5. If a line comes out too short, you can add a short extra piece, but it looks messy and conducts less well, so cut a new line if you can.\n6. Cover everything once more with tape before the labels. The underside of each arm is not insulated, so when an arm folds over, its lines would touch the lines underneath.\nA Cross is the same in all four directions: turn it to get any turn you need, so you never stick the arrows the other way round.\nThen test every line in the next step: the centre of a Cross shorts easily."
    }, tip: "Each line has to cover its magnet dots completely. A dot that is only partly covered may not connect.", need: ["Skin cloth diamonds", "Conductive fabric tape", "Scissors"], mediaByType: {
        cross: { video: "images/1-05-cross-v18.mp4", marks: [
          { t: 0, text: "Where the strips go: white on the right and bottom arms, black on the left and top, each stuck down with double-sided tape" },
          { t: 4.0, text: "Prepare six lines of conductive tape, about 6 cm each" },
          { t: 7.0, text: "Stick one end of a line on the strip and press it flat across" },
          { t: 15.67, text: "Lay the other two lines the same way, folding each end over the edge" },
          { t: 29.75, text: "Three lines across" },
          { t: 31.75, text: "Cut small pieces of tape to keep the crossings apart" },
          { t: 34.2, text: "Where to tape: the six crossings that must not touch" },
          { t: 38.17, text: "Tape over the crossings that must not touch" },
          { t: 43.33, text: "Cover the next crossing the same way" },
          { t: 47.57, text: "And the next, so only three crossings stay open" },
          { t: 50.57, text: "Press the tape flat over each covered crossing" },
          { t: 54.43, text: "Lay three lines the other way, over the taped spots" },
          { t: 61.6, text: "One line down" },
          { t: 63.6, text: "Six lines: only the bottom-left, middle and top-right crossings connect" },
          { t: 66.1, text: "Seal the centre: one piece of tape a little bigger than the centre square, over all nine crossings" },
          { t: 70.12, text: "Cover the whole centre with tape, so folded arms cannot short" }
        ] },
        flat: { video: "images/1-05-flat-v14.mp4", marks: [
          { t: 0.0, text: "Put double-sided tape on each magnet strip" },
          { t: 2.82, text: "Where the strips go: one just inside each end of the square, black at the input, white at the output" },
          { t: 6.8, text: "Press one strip down just inside the square" },
          { t: 9.8, text: "Then the other strip at the other end" },
          { t: 12.8, text: "Strips in place, held down with double-sided tape" },
          { t: 15.3, text: "Lay a line of conductive tape across, over a magnet at each end, and press it flat" },
          { t: 22.6, text: "Do the same for three lines" },
          { t: 25.2, text: "A finished Flat module. The arrow shows which way the signal flows; trim it so it does not cover the joints" }
        ] },
        "flap-in": { video: "images/1-05-flap-v9.mp4", marks: [
          { t: 0, text: "Peel the paper backing off the magnet strip" },
          { t: 9.3, text: "Put double-sided tape on the strip (shown here on a Flat module, it works the same)" },
          { t: 12.12, text: "Where the strips go: one on the flap, one just inside the square at the other end" },
          { t: 16.12, text: "Press the strip down onto the flap" },
          { t: 19.59, text: "Lay a line of conductive tape from the magnet on the flap to the magnet at the other end, and press it flat" },
          { t: 25.69, text: "One line" },
          { t: 27.89, text: "Repeat twice more for three lines: power, signal and ground" }
        ] },
      }, media: { video: "images/1-05-v8.mp4", marks: [
          { t: 0, text: "Where the strips go: white on the input flap, black on the output flap, each stuck down with double-sided tape" },
          { t: 4.0, text: "Stick a line of conductive tape on, starting over the magnet on one flap" },
          { t: 10.7, text: "Lay it across the diamond and press it flat" },
          { t: 20.1, text: "Press the other end down over the magnet on the other flap" },
          { t: 24.0, text: "That's one line" },
          { t: 26.5, text: "Repeat twice more for three lines" }
        ] } },
    { chapter: "m3", shot: "1-05x", onlyFor: ["cross"], title: "Test the lines", figure: { image: "images/cross-test-v1.png", alt: "Which pairs should beep on a Cross: both ends of the same line, and same names across the centre, for example the power end on the right to the power end at the bottom. Different names should stay silent, for example the ground end on the right to the power end at the top. If a silent pair beeps, tape that crossing again; if a beeping pair is silent, press the line down or replace it." }, text: "A Cross has six lines that cross each other, so check each one before you use it. Set a multimeter to continuity, touch one probe to each end of a line, and listen: the meter beeps when the line connects and stays silent when it does not. Turn the sound on in the video to hear it. Test every line, in both directions. The centre of a Cross shorts easily, and this is your last chance to catch it. Once every line tests right, add two arrow stickers: one pointing right to left, one pointing bottom to top.", tip: "If a line does not connect, press the tape down firmly again or replace that strip.", need: [{ name: "Multimeter", note: "Set to continuity", image: "images/mat-multimeter.jpg" }], media: { video: "images/1-05x-test-v10.mp4", sound: true, marks: [
          { t: 0, text: "Turn the multimeter to continuity" },
          { t: 3, text: "Test 1: these two ends should connect, so it beeps. A taped pair next to them stays silent" },
          { t: 8.5, text: "Test 2: the middle line only connects to the middle: beep" },
          { t: 12.5, text: "Test 3: the bottom line only connects to the left: beep" },
          { t: 17.8, text: "Check every line" },
          { t: 21.37, text: "Once every line tests right, add two arrow stickers: right to left and bottom to top" },
          { t: 27.37, text: "A finished Cross" }
        ] } },

    { chapter: "u1", shot: "3-02", note: true, noteLabel: "What you will use", title: "Which wire modules to pick", cards: "wire-types", text: "There is no fixed recipe: mix the five wire modules however your design needs. As a guide:", tip: "", need: ["Wire modules"], media: null },
    { chapter: "u1", shot: "1-06e", note: true, noteLabel: "What you will use", title: "Electronic modules", callout: "You can also make your own electronic modules: build the one your design needs and it joins the others the same way.", text: "SkinKit comes with 16: 5 sensors, 4 modifiers, 5 actuators and 2 power modules. The chip color tells you the job: yellow senses, blue changes the signal, white acts, red powers the circuit.", figure: { image: "images/kit-electronic-modules.jpg", alt: "The 16 electronic modules in four rows: sensors (yellow), modifiers (blue), actuators (white) and power (red)." }, tip: "", media: null },
    { chapter: "u1", shot: "1-06c", title: "Connect the modules", collapseBlock: "How the magnets hold it together", text: "A circuit module sits across two wire modules. Magnets do all the joining: nothing is sewn or soldered, and every piece comes apart again.", block: "connect", tip: "Where pieces crowd together, do not squeeze a circuit module in: leave a blank piece there instead.", media: { video: "images/1-06c-v10.mp4", marks: [
          { t: 0, text: "Bring two wire modules edge to edge until they click in" },
          { t: 7.75, text: "Flip the flaps open, then lay the circuit module across both: the magnets click it into place" },
          { t: 16.5, text: "Take the next wire module and fit it on the same way, edge to edge until it clicks in" },
          { t: 27.5, text: "Connect different modules in whatever way your design needs" }
        ] } },
    { chapter: "u1", shot: "3-03", note: true, title: "Pick a connection", text: "Three ways to join two pieces. Pick by the spot on your body and what the circuit needs there.", block: "joins", tip: "", need: ["Wire modules"], media: null },
    { chapter: "u1", shot: "2-01", note: true, title: "Follow the arrows", text: "The one rule: the signal flows the way the arrows point, from power to the end. Line up the arrows on every piece. The magnets only snap together the right way round.", tip: "", need: ["Circuit modules", "Wire modules"], media: null },
  ],

  glossary: [
    { term: "Circuit", meaning: "A path that electricity flows along. Here, a chain of modules." },
    { term: "Signal", meaning: "The message passed from one module to the next." },
    { term: "Skin cloth", meaning: "The thin, soft base made from tattoo paper and stabilizer." },
    { term: "Wire module", meaning: "A piece of skin cloth with three metal lines (power, ground, signal) that carries power and signals." },
    { term: "PCB / FPCB", meaning: "(Flexible) printed circuit board: the thin board each colored module is built on." },
    { term: "Tessellation", meaning: "Fitting identical shapes together with no gaps, like tiles." }
  ],

  safety: [
    "Wear SkinKit on clean, healthy skin only, using medical-grade tape.",
    "Take it off if your skin itches or turns red.",
    "Keep it away from water.",
    "Modules can get hot if there is a short circuit, so connect and test the circuit on a table before you put it on your body. The shape-memory alloy and thermochromic modules also get warm while they work."
  ],

  // Questions people ask. confirm: true shows a "To confirm" tag until the lab checks the answer;
  // an empty a shows "We are checking this with the lab."
  // demo (optional): a small interactive under the answer ("order" or "arrows", drawn in script.js).
  // steps (optional): a numbered list shown under the answer.
  // source (optional): where the answer comes from, shown under it. image (optional): { src, alt, caption }, a photo under the answer.
  faq: [
    { q: "Does the order of the modules matter?", a: "Yes. Each module reacts to the signal from the module before it, starting with the power module. So an LED right after power is always on, and an LED after a sensor lights up only when that sensor is triggered. Try it in the demo.", demo: "order", source: "SkinKit paper, sections 3.1 and 3.5", confirm: false },
    { q: "What does the arrow sticker on a wire module mean?", image: { src: "images/faq-arrows-wire.jpg", alt: "A Flat wire module with its red arrow sticker circled, in the middle of the three lines.", caption: "The arrow sticker on a wire module, circled." }, a: "The red arrow sticker shows which way the signal runs through the wire module. Besides the magnets, it reminds you of the order of the circuit: the signal starts at the power module and follows the arrows. The magnets at the two ends have opposite poles to match this direction, which is also what makes Flap-in and Flap-out different. Keep every sticker pointing the same way as the arrows on the electronic modules. A Cross shape has two stickers, because it turns or splits the circuit.", source: "SkinKit paper, section 3.4 and Fig. 7", confirm: false },
    { q: "What do the arrows on the electronic modules mean?", image: { src: "images/faq-arrows-module.jpg", alt: "An LED module with its two printed white arrows circled, one on the left edge and one on the right.", caption: "The two printed arrows on an electronic module, circled." }, a: "The two printed arrows show which way the signal goes: in on one side, out on the other. Every module has power (+) along the top, the signal in the middle and ground (−) along the bottom. With every arrow pointing the same way, + meets +, ground meets ground, and each output meets the next input. Turn a module around and the circuit stops working. The magnets help: a module only clicks on the right way round.", demo: "arrows", source: "SkinKit paper, section 3.2, Fig. 3 and section 3.3.2", confirm: false },
    { q: "How do I take it off? Does it hurt?", a: "Don't stick it on hairy parts of the body, or taking it off will hurt. To take it off, peel it slowly from one corner while holding the skin flat, the way you take off a bandage.", confirm: false },
    { q: "Can it get wet? What about sweat?", a: "No. Keep it away from water: like any electronic circuit, the modules can't get wet. Sweat is fine, though. SkinKit is made to handle it.", confirm: false },
    { q: "Can I use it on sensitive skin?", a: "We don't recommend it. If you do, stick it on with medical-grade double-sided tape (Vapon), and take it off if your skin itches or turns red.", confirm: false },
    { q: "Can I reuse the modules and wire modules?", a: "The electronic modules, yes: unsnap them and use them again in your next project. The wire modules depend on how you used them. While you are only laying them out and trying them on, you can rearrange and reuse them. Once you have peeled off the tape backing and stuck them on your skin, they can't be reused.", confirm: false },
    { q: "What battery does it use, and how long does it last?", a: "Pick the battery by its voltage. Different sensors need different voltages, but 2 to 4 V generally works. We use a 3.7 V battery, which goes in the main power module. How long it lasts depends on the battery and on which modules you run.", confirm: false },
    { q: "I connected everything but nothing lights up. What now?", a: "Work through these three checks, in order.", steps: [
      "Check the wire modules. If a magnet is on the wrong way, the current can't get through. Strip the circuit down to the simplest one, a power module and one output such as an LED. If that works, add the other electronic modules back one at a time until you find the problem.",
      "Check that each electronic module is connected the right way: its arrows point the same way as the rest, and its magnets are clicked on firmly.",
      "If everything is connected right, the electronic module itself may be broken. Try another one of the same kind."
    ], confirm: false },
    { q: "Where can I get a SkinKit?", a: "SkinKit is not for sale right now. Kits are used in Hybrid Body Lab workshops and courses.", confirm: false }
  ],

  citation: {
    text: "Pin-Sung Ku, Md. Tahmidul Islam Molla, Kunpeng Huang, Priya Kattappurath, Krithik Ranjan, Hsin-Liu (Cindy) Kao. SkinKit: Construction Kit for On-Skin Interface Prototyping. Proc. ACM IMWUT 5(4), Article 165, December 2021.",
    doi: "https://doi.org/10.1145/3494989",
    funding: "Supported by NSF grant IIS #2047249.",
    project: "https://www.hybridbody.human.cornell.edu/skinkit"
  }
};
