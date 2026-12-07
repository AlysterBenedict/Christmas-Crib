export const PHASES = [
  { id: 'Prep', label: 'Prep & Cutting', color: '#60a5fa', steps: [1, 3] },
  { id: 'Base', label: 'Base Mat', color: '#a78bfa', steps: [4, 7] },
  { id: 'Terrain', label: 'Timber Terraces', color: '#34d399', steps: [8, 11] },
  { id: 'Sanctuary', label: 'Wood Sanctuary', color: '#fbbf24', steps: [12, 17] },
  { id: 'Backdrop', label: 'Twilight Backdrop', color: '#818cf8', steps: [18, 22] },
  { id: 'Stable', label: 'Timber & Thatch Stable', color: '#f97316', steps: [23, 31] },
  { id: 'Props', label: 'Props & Foliage', color: '#2dd4bf', steps: [32, 36] },
  { id: 'Lighting', label: '5V LED Lighting', color: '#facc15', steps: [37, 39] },
  { id: 'Ground Cover', label: 'Ground & Weathering', color: '#a3e635', steps: [40, 42] },
  { id: 'Idols', label: 'Nativity Idols & Reveal', color: '#f472b6', steps: [43, 48] }
];

export const STEPS = [
  // ======================== PREP (1-3) ========================
  {
    id: 1,
    phase: 'Prep',
    title: 'Gather Materials, Tools & Clear Workbench',
    time: '30 min',
    instructions: [
      'Unpack all materials listed on the Materials Dashboard: twin 17 × 18 in mount-board / sunboard base mat sheets (34 × 18 in total), 6 mm × 12 in square wooden craft sticks, 750+ standard ice-cream sticks, sky sunboard, adhesives, acrylic paints, natural decor, and 5 V USB LED strings (100% zero-foam & zero-plywood craft build!).',
      'Set up a flat workbench next to your 34 × 18 in display table with a cutting mat, steel ruler, junior hacksaw, sharp snap-off craft knife, sandpaper (120 & 220 grit), and hot glue gun.',
      'Group your Nativity idols nearby and verify your tallest standing figure is ~6.5 in (16.5 cm) so doorway clearances stay generous.'
    ],
    tips: [
      'Spread old newspaper on the floor/table before sawing or sanding wooden sticks.',
      'Check all 3 USB LED strings with your 5 V adapter before gluing anything in place.'
    ],
    safety: 'Keep sharp snap-off blades retracted when not cutting, and always rest the hot glue gun on its stand or a ceramic tile.',
    glue: 'None yet (staging step)',
    dryTime: '0 min',
    add: ['wb_kit', 'wb_raw_sticks'],
    remove: [],
    paint: [],
    overlay: [
      { from: [39, 0.5, 4], to: [51, 0.5, 4], label: '12 in (30.5 cm) full stick stock' }
    ],
    camera: { pos: [45, 16, -8], target: [45, 2, 7] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: 'All square craft sticks' },
      { mat: 'ics_sticks', qty: '750–800 ice-cream sticks' },
      { mat: 'base_mat', qty: '2 sheets (cut to twin 17 × 18 in base mat)' }
    ]
  },
  {
    id: 2,
    phase: 'Prep',
    title: 'Cut Square Craft Sticks Per Cut List',
    time: '35 min',
    instructions: [
      'Measure with a steel ruler and pencil-mark all 6 mm square craft sticks per the Cut List: full 12.0 in sanctuary posts (×10), 10.5 in stable posts (×8), 8.0 / 7.4 / 6.2 / 5.0 in terrace cribbing & wall plates, 6.4 in Inn posts, 4.9 in awning posts, 4.4 in shepherd overlook curbs, plus braces, rafters, slot rails, and 1.5 in pegs.',
      'Score each mark with a craft knife or saw cleanly using the junior hacksaw so ends sit square.',
      'Lightly sand cut ends with 220-grit sandpaper and bundle identical lengths with rubber bands or masking tape.'
    ],
    tips: [
      'Cut the 3.0 in (7.6 cm) knee braces with 45° mitered ends so they seat flush against posts and header.',
      'Keep offcuts (1.5–3 in) — you will use them for pegs and bracing.'
    ],
    safety: 'Clamp or firmly hold sticks flat on a scrap board when sawing with the junior hacksaw; never saw toward your fingers.',
    glue: 'None (cutting only)',
    dryTime: '0 min',
    add: ['wb_cut_bundles'],
    remove: ['wb_raw_sticks'],
    paint: [],
    overlay: [
      { from: [36.8, 0.9, 6.2], to: [47.3, 0.9, 6.2], label: '10.5 in (26.7 cm) Posts ×8' },
      { from: [45.5, 0.9, 6.2], to: [53.5, 0.9, 6.2], label: '8.0 in (20.3 cm) Beams ×4' }
    ],
    camera: { pos: [45, 17, -14], target: [45, 1, 7] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: 'Full batch cut to schedule' },
      { mat: 'sandpaper', qty: '220-grit strip' }
    ]
  },
  {
    id: 3,
    phase: 'Prep',
    title: 'Pre-Stain Timber & Roof Ice-Cream Sticks',
    time: '30 min',
    instructions: [
      'Mix burnt umber acrylic paint with water (about 1 part paint to 3 parts water) plus a drop of black to make a dark walnut wood wash.',
      'Brush the walnut wash onto the front lean-to stable sticks, ~90 roof/manger ice-cream sticks, and the 45 floor planks (leave the main sanctuary frame raw for crisp assembly visibility, then stain it together in Step 17).',
      'Wipe lightly with a rag after 10 seconds so wood grain shows through, then lay flat on newspaper to dry.'
    ],
    tips: [
      'Leave the sheep-pen ice-cream sticks unstained for now so you can weather them softly later for contrast.',
      'Staining before gluing avoids glue-squeeze shiny blotches later.'
    ],
    safety: 'Work over newspaper or plastic sheet; wash acrylic brushes promptly in water before paint dries in the bristles.',
    glue: 'None (water-based acrylic wash)',
    dryTime: '30–40 min',
    add: ['wb_stained_ics'],
    remove: [],
    paint: [{ group: 'wb_cut_bundles', stage: 3 }],
    overlay: [
      { from: [48.5, 1.4, 5.2], to: [53.0, 1.4, 5.2], label: '4.5 in (11.4 cm) Stained ICS ×90' }
    ],
    camera: { pos: [46, 13, -3], target: [46, 1, 7] },
    materialsUsed: [
      { mat: 'acrylic_paints', qty: 'Burnt Umber + Black wash' },
      { mat: 'ics_sticks', qty: '90 sticks stained walnut' }
    ]
  },

  // ======================== BASE (4-7) ========================
  {
    id: 4,
    phase: 'Base',
    title: 'Cut, Hinge & Seal Twin 17 × 18 in Base Mat',
    time: '20 min',
    instructions: [
      'Trim two 20 × 30 in heavy mount-board or 5 mm sunboard sheets down to twin 17 × 18 in (43.2 × 45.7 cm) panels, forming a seamless 34 × 18 × 0.20 in (86.4 × 45.7 × 0.5 cm) base mat.',
      'Lay the two halves edge-to-edge on your display table and tape the underside center seam with masking tape so the mat hinges flat for compact storage after Christmas.',
      'Seal the top face lightly with diluted Fevicol MR (1:1 with water) so later acrylic earth paint and sand glue bond cleanly without warping.'
    ],
    tips: [
      'Stick tiny pieces of masking tape or Blu-Tack under the four corners so the lightweight base mat never slides on a smooth tabletop.'
    ],
    safety: 'Keep your craft knife vertical against a steel ruler when trimming the twin 17 × 18 in mat halves.',
    glue: 'Masking tape (underside hinge) + diluted Fevicol MR sealer',
    dryTime: '20 min',
    add: ['base_mdf'],
    remove: ['wb_kit', 'wb_cut_bundles', 'wb_stained_ics'],
    paint: [],
    overlay: [
      { from: [0, 0.2, 0], to: [34, 0.2, 0], label: '34.0 in (86.4 cm)' },
      { from: [34, 0.2, 0], to: [34, 0.2, 18], label: '18.0 in (45.7 cm)' }
    ],
    camera: { pos: [17, 22, -24], target: [17, 0, 9] },
    materialsUsed: [
      { mat: 'base_mat', qty: '2 sheets trimmed to 17 × 18 in' },
      { mat: 'masking_tape', qty: 'Underside center hinge' },
      { mat: 'fevicol_mr', qty: '2 tbsp diluted sealer' }
    ]
  },
  {
    id: 5,
    phase: 'Base',
    title: 'Mark Full 2-Inch Layout Grid & Zone Footprints',
    time: '25 min',
    instructions: [
      'Measure from the front-left corner (0, 0) and draw a light 2-inch (5.1 cm) reference grid across the base mat with pencil or chalk.',
      'Outline the exact footprints: Backdrop slot along z = 17.5 in; Wood Sanctuary x = 6.5–19.5 in, z = 9–16.7 in; Hay-Awning x = 19.7–22.3 in; Stable posts z = 4.5 in (x = 6.5, 11.2, 15.8, 19.5 in); Courtyard L1 x = 22.4–33.6 in, z = 9–16.4 in; Inn + Palms L2 x = 25.6–33.6 in, z = 12.2–16.4 in; Sheep Pen x = 0.75–6 in, z = 1–6 in; Shepherd Deck x = 0.6–5.0 in, z = 7.2–11.0 in; Well center (2.5, 12 in).',
      'Mark the two wooden sanctuary locating-peg centers clearly at (9 in, 13 in) and (17 in, 13 in).'
    ],
    tips: [
      'Snap-check the idol spacing by placing Mary, Joseph and the manger inside the drawn stable footprint before gluing anything.'
    ],
    safety: 'Keep pencil lines light enough to read, and double-check both left and right margins before moving to painting.',
    glue: 'None (layout marking)',
    dryTime: '0 min',
    add: ['base_grid'],
    remove: [],
    paint: [],
    overlay: [
      { from: [6.5, 0.2, 9], to: [19.5, 0.2, 9], label: 'Wood Sanctuary 13 in (33.0 cm)' },
      { from: [6, 0.2, 4.5], to: [20, 0.2, 4.5], label: 'Stable 14 in (35.6 cm)' },
      { from: [0, 0.2, 17.5], to: [34, 0.2, 17.5], label: 'Backdrop slot z = 17.5"' }
    ],
    camera: { pos: [17, 26, -12], target: [17, 0, 9] },
    materialsUsed: [{ mat: 'base_mat', qty: 'Marked twin-panel mat' }]
  },
  {
    id: 6,
    phase: 'Base',
    title: 'Paint Base Board Earth Brown',
    time: '25 min',
    instructions: [
      'Coat the entire top surface and all 4 edges of the base mat with warm earth-brown acrylic (Burnt Umber mixed with a touch of Yellow Ochre).',
      'Leave tiny unpainted pencil ticks at the edge margins (or tape tiny masking-tape flags at x = 5, 6, 9, 17, 21, 26 and z = 4.5, 9, 17.5 in) so you can still locate your layout lines after painting!',
      'Let the earth coat dry completely so it acts as a seamless ground beneath sand, moss and stone.'
    ],
    tips: [
      'Dabbing with a sponge or wide brush creates natural uneven soil tones rather than flat stripes.'
    ],
    safety: 'Protect surrounding furniture from paint drips with newspaper.',
    glue: 'None (acrylic paint)',
    dryTime: '30 min',
    add: [],
    remove: ['base_grid'],
    paint: [{ group: 'base_mdf', stage: 6 }],
    overlay: [
      { from: [0, 0.1, 0], to: [34, 0.1, 0], label: 'Earth-brown sealed ground' }
    ],
    camera: { pos: [17, 22, -20], target: [17, 0, 9] },
    materialsUsed: [
      { mat: 'acrylic_paints', qty: 'Burnt Umber + Yellow Ochre' },
      { mat: 'brushes', qty: 'Flat 1 in brush' }
    ]
  },
  {
    id: 7,
    phase: 'Base',
    title: 'Glue Backdrop Slot Rails & Sanctuary Locating Pegs',
    time: '20 min',
    instructions: [
      'Glue the front backdrop slot rail (12 + 12 + 10 in = 34 in / 86.4 cm) along z = 17.25 in using Fevicol SH (wood-to-mat).',
      'Place a spare offcut of 0.2 in sunboard against the front rail as a temporary spacer, then glue the parallel back rail along z = 17.75 in to lock in an exact 0.25 in slot channel. Remove the spacer immediately.',
      'Glue the two 1.5 in (3.8 cm) unstained locating pegs upright at (9 in, 13 in) and (17 in, 13 in) with hot glue reinforced by a bead of Fevicol SH around the base.'
    ],
    tips: [
      'Testing your sunboard panel sliding in and out BEFORE the glue sets ensures zero binding later.'
    ],
    safety: 'Watch fingers when pressing tiny 1.5 in vertical pegs into hot glue.',
    glue: 'Fevicol SH (rails) + Hot glue tack (pegs)',
    dryTime: '20 min',
    add: ['base_slot_rails', 'base_grotto_pegs'],
    remove: [],
    paint: [],
    overlay: [
      { from: [0, 0.4, 17.25], to: [34, 0.4, 17.25], label: 'Slot rails z = 17.25" & 17.75"' },
      { from: [9, 1.5, 13], to: [17, 1.5, 13], label: 'Locating pegs 8 in apart' }
    ],
    camera: { pos: [17, 16, -8], target: [17, 1, 14] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: '4 × 12", 2 × 10", 2 × 1.5"' },
      { mat: 'fevicol_sh', qty: 'Wood-to-mat joints' }
    ]
  },

  // ======================== TIMBER TERRACES & INN (8-11) ========================
  {
    id: 8,
    phase: 'Terrain',
    title: 'Build Lower Courtyard Timber Cribbing & Plank Deck (1.0 in)',
    time: '35 min',
    instructions: [
      'Assemble a 11.2 × 7.4 in (28.4 × 18.8 cm) perimeter cribbing frame from 3 stacked tiers of 6 mm square sticks (6.2 + 5.0 in spliced front/back, 7.4 in sides) covering x = 22.4–33.6 in, z = 9.0–16.4 in (leaving z = 16.4–18 in clear for the backdrop slot & skyline).',
      'Glue 5 transverse 7.4 in joists across the top of the cribbing at x = 22.4, 25.2, 28.0, 30.8, and 33.6 in.',
      'Deck the top flush to h = 1.0 in using 48 trimmed 3.7 in ice-cream stick planks (3 columns × 16 rows), plus 5 horizontal retaining skirt sticks along the exposed front and left edges.'
    ],
    tips: [
      'Build the cribbing frame flat on your workbench, then glue its underside squarely onto the painted base mat with Fevicol SH.'
    ],
    safety: 'Keep back edge behind z = 16.4 in so the sunboard backdrop and mount-board hills fit cleanly.',
    glue: 'Fevicol SH + Hot glue tack',
    dryTime: '20 min',
    add: ['terrain_l1'],
    remove: [],
    paint: [],
    overlay: [
      { from: [22.4, 1.1, 9.0], to: [33.6, 1.1, 9.0], label: 'Courtyard L1: 11.2 × 7.4 × 1.0 in' }
    ],
    camera: { pos: [28, 13, -9], target: [28, 1, 13] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: '6 × 6.2", 6 × 5.0", 11 × 7.4"' },
      { mat: 'ics_sticks', qty: '53 trimmed planks' }
    ]
  },
  {
    id: 9,
    phase: 'Terrain',
    title: 'Stack Upper Palm/Inn Deck (+1.0 in) & Build 2 Box-Steps',
    time: '30 min',
    instructions: [
      'Stack a second 8.0 × 4.2 in (20.3 × 10.7 cm) timber cribbing platform atop Courtyard L1 at x = 25.6–33.6 in, z = 12.2–16.4 in (bringing total height to 2.0 in / 5.1 cm), decked with 20 ice-cream stick planks + 3 edge trim sticks.',
      'Build two wooden box-steps (2.4 in wide, rising 0.45 in per step) from 1.5 in square-stick stringer cleats and 6 ice-cream stick treads.',
      'Glue the box-steps cleanly against the front of Courtyard L1 at x = 22.6–25.0 in, z = 7.6–9.1 in.'
    ],
    tips: [
      'Check that the Upper Deck sits completely level so the Miniature Bethlehem Inn and Palm Tree #1 stand plumb.'
    ],
    safety: 'Allow Fevicol SH 15 minutes to grip before mounting the Inn frame on top.',
    glue: 'Fevicol SH + Hot glue tack',
    dryTime: '20 min',
    add: ['terrain_l2', 'terrain_steps'],
    remove: [],
    paint: [],
    overlay: [
      { from: [25.6, 2.1, 12.2], to: [33.6, 2.1, 12.2], label: 'Upper Deck L2: 8.0 × 4.2 in (+2")' },
      { from: [22.6, 0.9, 8.3], to: [25.0, 0.9, 8.3], label: '2 Wooden Box-Steps' }
    ],
    camera: { pos: [28, 12, -8], target: [27, 1.5, 12] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: '6 × 8.0", 11 × 4.2", 4 × 1.5"' },
      { mat: 'ics_sticks', qty: '29 sticks (deck + steps)' }
    ]
  },
  {
    id: 10,
    phase: 'Terrain',
    title: 'Build Miniature Bethlehem Inn (Pergola + Window) & Hay-Awning',
    time: '45 min',
    instructions: [
      'On Terrace L2 (x = 29.4–33.4 in, z = 12.8–16.0 in, h = 2.0–8.8 in), frame the Miniature Bethlehem Inn using four 6.4 in square-stick corner posts, wall plates, flat plank roof, and a cantilevered front timber pergola supported by two 4.2 in front posts.',
      'Clad all 4 Inn walls with ~65 trimmed ice-cream stick shiplap planks, framing a recessed closed plank door on the left and a 1.2 × 1.4 in upper window backed with translucent butter paper (lights up warmly in Step 39!).',
      'On the ground floor beside the Sanctuary’s right wall (x = 19.7–22.3 in, z = 9.2–13.2 in, h = 0–5.8 in — safely below the Sanctuary window), build the Side Hay-Awning from two 4.9 in outer posts, 3 sloped rafters, 9 ice-cream stick roof planks, and tuck a golden hay bale underneath.'
    ],
    tips: [
      'Leave the bottom or back of the Inn window box accessible from behind so you can slip 1 LED bead from String C inside in Step 39.'
    ],
    safety: 'Keep the Side Hay-Awning ledger at h = 5.7 in so it clears the Sanctuary’s h = 6.2–9.3 in right lattice window.',
    glue: 'Fevicol SH + Hot glue tack',
    dryTime: '20 min',
    add: ['terrain_inn', 'terrain_hay_awning'],
    remove: [],
    paint: [],
    overlay: [
      { from: [29.4, 8.9, 12.8], to: [33.4, 8.9, 12.8], label: 'Bethlehem Inn 4.0 × 3.2 × 6.8 in' },
      { from: [19.7, 5.8, 11.2], to: [22.3, 5.0, 11.2], label: 'Side Hay-Awning (h < 5.8")' }
    ],
    camera: { pos: [26, 12, -8], target: [26, 4.5, 13] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: 'Inn frame + pergola + awning sticks' },
      { mat: 'ics_sticks', qty: '74 sticks (Inn walls + awning roof)' },
      { mat: 'butter_paper', qty: '1.2 × 1.4 in backlit window pane' },
      { mat: 'dry_grass', qty: 'Tucked hay bale' }
    ]
  },
  {
    id: 11,
    phase: 'Terrain',
    title: 'Build Shepherd Overlook Deck (0.75 in) & Stain Terraces Walnut',
    time: '35 min',
    instructions: [
      'Assemble the Left Shepherd Overlook Timber Deck at x = 0.6–5.0 in, z = 7.2–11.0 in: stack 3 tiers of 6 mm square-stick curbs (4.4 × 3.8 × 0.75 in total) with two internal joists, top flat with 18 trimmed 2.2 in ice-cream sticks, and add 1 front wooden step facing the sheep pen.',
      'Glue the flat-top deck cleanly onto the earth-brown base mat behind the sheep pen.',
      'Brush warm walnut wood wash (Burnt Umber + drop of Black, 1:3 with water) across all wood terraces, box-steps, the Miniature Bethlehem Inn, Side Hay-Awning, and Shepherd Overlook Deck so they dry to rich aged timber!'
    ],
    tips: [
      'A flat timber overlook deck keeps Shepherds #1 and #2 completely level and steady with zero wobble.'
    ],
    safety: 'Keep water-based walnut wash off the translucent butter-paper Inn window.',
    glue: 'Fevicol SH + Acrylic walnut wash',
    dryTime: '30 min',
    add: ['terrain_meadow'],
    remove: [],
    paint: [
      { group: 'terrain_l1', stage: 11 },
      { group: 'terrain_l2', stage: 11 },
      { group: 'terrain_steps', stage: 11 },
      { group: 'terrain_inn', stage: 11 },
      { group: 'terrain_hay_awning', stage: 11 },
      { group: 'terrain_meadow', stage: 11 }
    ],
    overlay: [
      { from: [0.6, 0.8, 9], to: [5.0, 0.8, 9], label: 'Shepherd Deck 4.4 × 3.8 × 0.75 in' }
    ],
    camera: { pos: [14, 15, -14], target: [16, 2.5, 11] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: '14 curb & joist pieces' },
      { mat: 'ics_sticks', qty: '20 planks (deck + step)' },
      { mat: 'acrylic_paints', qty: 'Burnt Umber + Black wood wash' }
    ]
  },

  // ======================== WOOD SANCTUARY (12-17) ========================
  {
    id: 12,
    phase: 'Sanctuary',
    title: 'Assemble Modular Sill Frame & 8 Vertical Posts (12 in)',
    time: '35 min',
    instructions: [
      'Build the 13.0 × 7.7 in (33.0 × 19.6 cm) rectangular bottom sill frame on wax paper using 8.0 + 5.0 in spliced front/rear sticks (x = 6.5–19.5 in, z = 9.0 & 16.7 in) and 7.7 in side rails. Add two 4.1 in cross-ties with snug wooden socket collars slipping around the locating pegs at (9, 13) and (17, 13) — do NOT glue to the base mat!',
      'Erect the 8 full-length 12.0 in (30.5 cm) vertical square posts (doubling the two front corner posts at x = 6.5 and 19.5 in, z = 9.0 in; placing mid-side posts at z = 12.85 in; and 4 rear posts at x = 6.5, 10.8, 15.2, 19.5 in, z = 16.7 in).',
      'Tack joints quickly with tiny hot-glue dots while Fevicol SH locks the timber-to-timber bond.'
    ],
    tips: [
      'Using the locating pegs at (9, 13) & (17, 13) lets the entire wooden Sanctuary lift off in one piece for storage!'
    ],
    safety: 'Keep wax paper under the sill frame during assembly so stray Fevicol does not bond the sanctuary permanently to the base.',
    glue: 'Fevicol SH + Hot glue tack',
    dryTime: '20 min',
    add: ['sanctuary_base_posts'],
    remove: [],
    paint: [],
    overlay: [
      { from: [6.5, 0.3, 9.0], to: [19.5, 0.3, 9.0], label: 'Sanctuary Span 13.0 in (33.0 cm)' },
      { from: [6.5, 0.2, 9.0], to: [6.5, 12.2, 9.0], label: '8 Full 12.0 in (30.5 cm) Posts' }
    ],
    camera: { pos: [13, 14, -19], target: [13, 6.0, 12] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: '10 × 12", 2 × 8", 2 × 5", 2 × 7.7", 2 × 4.1"' },
      { mat: 'fevicol_sh', qty: 'Structural frame joints' }
    ]
  },
  {
    id: 13,
    phase: 'Sanctuary',
    title: 'Fit Top Wall Plates, Mid Rails & 6 Wind-Braces',
    time: '30 min',
    instructions: [
      'Cap all 8 vertical posts at h = 12.375 in (31.4 cm) with continuous 8.0 + 5.0 in front/rear top wall plates and 7.7 in left/right side top plates.',
      'Glue horizontal mid-height rails at h = 6.0 in (15.2 cm) across the rear wall and both side walls (leaving the front portal completely open).',
      'Fit the 6 mitered 4.5 in (11.4 cm) 45° diagonal wind-braces across the upper side and rear corner bays to make the frame rock-solid.'
    ],
    tips: [
      'Check squareness across the top diagonals (front-left to rear-right == front-right to rear-left) before the braces cure.'
    ],
    safety: 'Hold corner frames steady with masking tape or small clamps while Fevicol SH sets.',
    glue: 'Fevicol SH + Hot glue tack',
    dryTime: '20 min',
    add: ['sanctuary_rails_braces'],
    remove: [],
    paint: [],
    overlay: [
      { from: [6.5, 12.5, 9.0], to: [19.5, 12.5, 9.0], label: 'Top Plates h = 12.4 in (31.5 cm)' },
      { from: [6.5, 6.0, 16.7], to: [19.5, 6.0, 16.7], label: 'Mid Rail h = 6.0 in' }
    ],
    camera: { pos: [21, 13, -15], target: [13, 6.5, 13] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: '3 × 8", 3 × 5", 4 × 7.7", 6 × 4.5"' }
    ]
  },
  {
    id: 14,
    phase: 'Sanctuary',
    title: 'Clad Shiplap Ice-Cream Stick Walls & Lattice Windows',
    time: '45 min',
    instructions: [
      'Trim 84 ice-cream sticks to ~4.15 in (10.5 cm) and glue them horizontally in 3 neat columns × 28 rows across the exterior rear posts (z = 16.86 in), leaving a small notch/clearance behind the centerline for LED wiring.',
      'Clad the left (x = 6.34 in) and right (x = 19.66 in) walls with ~3.7 in horizontal ice-cream sticks (46 per side), framing an open 2.9 × 3.1 in square window bay on each side from h = 6.2 to 9.3 in.',
      'Trim each side window with thin ice-cream stick frames and crisp X-lattice mullions so warm interior light filters sideways onto the shepherd meadow and terrace!'
    ],
    tips: [
      'Work upward row-by-row using a spare stick edge as a uniform spacer or tightly butt-joint each course.'
    ],
    safety: 'Use heavy scissors or a sharp craft knife on a cutting mat to trim rounded ice-cream stick ends cleanly.',
    glue: 'Fevicol SH + Hot glue tack',
    dryTime: '25 min',
    add: ['sanctuary_plank_walls'],
    remove: [],
    paint: [],
    overlay: [
      { from: [6.5, 0.5, 16.86], to: [19.5, 0.5, 16.86], label: 'Back Shiplap Wall (84 ICS)' },
      { from: [6.3, 6.2, 11.4], to: [6.3, 9.3, 14.3], label: 'Lattice Window (2.9 × 3.1 in)' }
    ],
    camera: { pos: [2, 11, -13], target: [12, 6, 13] },
    materialsUsed: [
      { mat: 'ics_sticks', qty: '176 ice-cream sticks (84 back + 92 sides)' }
    ]
  },
  {
    id: 15,
    phase: 'Sanctuary',
    title: 'Install 3 Faceted Timber Arch Ribs & 28 Ceiling Slats',
    time: '35 min',
    instructions: [
      'Cut 21 short 2.5 in (6.4 cm) square stick segments with slight (~13°) mitered ends and assemble 3 parallel faceted arches curving from (x = 6.65, h = 6.5 in) up to an apex of h = 10.8 in (27.4 cm) at x = 13.0 in.',
      'Mount the 3 arches at z = 9.05 in (front portal), z = 12.85 in (center), and z = 16.55 in (rear), braced upward to the top wall plates with 9 short ~2.2 in vertical truss struts.',
      'Lay 28 longitudinal 3.85 in ice-cream stick ceiling slats flush atop the 7 outer chord faces (2 slats per chord × 2 bays front-to-back).'
    ],
    tips: [
      'Assemble all 3 arches stacked over one full-size paper template so every curve matches identically!'
    ],
    safety: 'Double-check crown clearance h = 10.8 in — leaves plenty of air above the ox (3.5 in) and donkey (4.4 in).',
    glue: 'Fevicol SH',
    dryTime: '25 min',
    add: ['sanctuary_arch_ribs'],
    remove: [],
    paint: [],
    overlay: [
      { from: [6.65, 6.5, 9.05], to: [19.35, 6.5, 9.05], label: '12.7 in Timber Arch Span' },
      { from: [13, 0.2, 9.05], to: [13, 10.8, 9.05], label: 'Arch Crown h = 10.8 in' }
    ],
    camera: { pos: [13, 10, -14], target: [13, 8, 12] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: '21 × 2.5" chords + 9 × 2.2" struts' },
      { mat: 'ics_sticks', qty: '28 ceiling slats' }
    ]
  },
  {
    id: 16,
    phase: 'Sanctuary',
    title: 'Build Clerestory Angel Loft, Balustrade & Shingled Roof',
    time: '45 min',
    instructions: [
      'Build 4 upper clerestory trusses (z = 9.0, 11.5, 14.1, 16.6 in) rising from the side top plates (h = 12.5 in) via 3.6 in sloped side rafters to flat 6.8 in horizontal loft joists at h = 13.85 in, tied with two 7.8 in longitudinal edge purlins.',
      'Deck the flat Angel Loft (x = 9.5–16.5 in, z = 9.3–15.8 in, top h = 14.0 in) with 32 ice-cream sticks (4.0 in long) plus a 0.6 in rustic side/rear balustrade (open at the front for the Kneeling Angel).',
      'Shingle the left and right sloped upper roof cheeks (x = 5.7–9.6 & 16.4–20.3 in) with 72 overlapping 2.1 in ice-cream stick roof shakes (3 shingled courses × 12 per side).'
    ],
    tips: [
      'Start shingling the roof cheeks at the lower outer eave and overlap upward toward the loft deck just like real cedar shakes!'
    ],
    safety: 'Verify flat loft deck height sits right at h = 14.0 in so the Kneeling Angel (4.5 in) tops out at 18.5 in (< 24 in limit).',
    glue: 'Fevicol SH + Hot glue tack',
    dryTime: '20 min',
    add: ['sanctuary_loft_roof'],
    remove: [],
    paint: [],
    overlay: [
      { from: [9.5, 14.0, 12.5], to: [16.5, 14.0, 12.5], label: 'Angel Loft Deck 7.0 × 6.5 in @ h = 14.0"' },
      { from: [5.7, 12.4, 9.0], to: [9.6, 14.0, 9.0], label: 'Shingled Roof Cheeks (72 ICS)' }
    ],
    camera: { pos: [17, 19, -14], target: [13, 12, 12] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: '8 × 3.6", 4 × 6.8", 2 × 7.8"' },
      { mat: 'ics_sticks', qty: '114 sticks (loft deck + shakes)' }
    ]
  },
  {
    id: 17,
    phase: 'Sanctuary',
    title: 'Lay Timber Barn Plank Floor & Stain Sanctuary Walnut',
    time: '35 min',
    instructions: [
      'Brush warm walnut wood wash (Burnt Umber + drop of Black, 1:3 with water) evenly across the entire assembled wooden Sanctuary frame, shiplap plank walls, arches, Angel Loft, and roof shakes, wiping lightly so wood grain glows.',
      'Glue 45 pre-stained 4.1 in ice-cream stick floorboards inside the sill perimeter (x = 6.7–19.3 in, z = 9.4–16.3 in) in 3 neat columns × 15 rows.',
      'Check that the finished Sanctuary lifts cleanly off and slides smoothly back onto the two base locating pegs!'
    ],
    tips: [
      'Leaving subtle tonal variation between ice-cream stick planks makes the shiplap walls and shakes look genuinely handcrafted.'
    ],
    safety: 'Let walnut stain dry fully before resting the front lean-to stable rafters against the sanctuary portal.',
    glue: 'Fevicol SH (floorboards) + Acrylic walnut wash',
    dryTime: '35 min',
    add: ['sanctuary_floor_finish'],
    remove: [],
    paint: [
      { group: 'sanctuary_base_posts', stage: 17 },
      { group: 'sanctuary_rails_braces', stage: 17 },
      { group: 'sanctuary_plank_walls', stage: 17 },
      { group: 'sanctuary_arch_ribs', stage: 17 },
      { group: 'sanctuary_loft_roof', stage: 17 }
    ],
    overlay: [
      { from: [6.7, 0.2, 12], to: [19.3, 0.2, 12], label: 'Walnut Barn Plank Floor (45 ICS)' }
    ],
    camera: { pos: [14, 15, -18], target: [13, 6.5, 12] },
    materialsUsed: [
      { mat: 'ics_sticks', qty: '45 stained floor planks' },
      { mat: 'acrylic_paints', qty: 'Burnt Umber + Black wood wash' }
    ]
  },

  // ======================== BACKDROP (18-22) ========================
  {
    id: 18,
    phase: 'Backdrop',
    title: 'Cut & Test-Fit Twin Sunboard Sky Panels',
    time: '15 min',
    instructions: [
      'Cut two 5 mm sunboard sheets to exactly 17 in wide × 22 in tall (43.2 × 55.9 cm) each.',
      'Slide both panels side-by-side into the z = 17.5 in slot rails on the base board (x = 0–17 in and x = 17–34 in).',
      'Verify they stand plumb without bowing; you can join the back seam temporarily with masking tape when assembled.'
    ],
    tips: [
      'Lift the panels back out onto a flat table to paint the sky cleanly, then slide them back into the slot!'
    ],
    safety: 'Use a steel ruler as a straightedge guide when scoring sunboard; make 3 light passes rather than 1 forced cut.',
    glue: 'None (friction slot fit for modular storage)',
    dryTime: '0 min',
    add: ['backdrop_panels'],
    remove: [],
    paint: [],
    overlay: [
      { from: [0, 22.3, 17.5], to: [17, 22.3, 17.5], label: 'Panel L: 17 × 22 in' },
      { from: [17, 22.3, 17.5], to: [34, 22.3, 17.5], label: 'Panel R: 17 × 22 in' }
    ],
    camera: { pos: [17, 16, -20], target: [17, 10, 14] },
    materialsUsed: [{ mat: 'sunboard', qty: '2 sheets (cut to 17 × 22 in)' }]
  },
  {
    id: 19,
    phase: 'Backdrop',
    title: 'Paint Twilight Bethlehem Sky Gradient & Stars',
    time: '35 min',
    instructions: [
      'Lay the two sunboard panels side-by-side seam-to-seam so your brushstrokes flow seamlessly across both.',
      'Blend a dusk sky gradient: deep Indigo/Prussian Blue (#1b1f4a) across the top 10 in -> dusty violet-blue (#3a3f7a) across the middle -> warm sunset amber-peach (#e89a5a) around h = 5–8 in fading to dark umber at the bottom.',
      'Splatter or dot tiny cream-gold stars across the upper 13 inches using the tip of a toothpick or fine brush, leaving a soft radial glow behind the right-side hills.'
    ],
    tips: [
      'Work wet-on-wet quickly with a wide flat brush or damp sponge to keep bands silky smooth.'
    ],
    safety: 'Slide panels back into the slot only after paint is completely dry to touch.',
    glue: 'None (acrylic sky gradient)',
    dryTime: '30 min',
    add: [],
    remove: [],
    paint: [{ group: 'backdrop_panels', stage: 19 }],
    overlay: [],
    camera: { pos: [17, 15, -22], target: [17, 11, 16] },
    materialsUsed: [
      { mat: 'acrylic_paints', qty: 'Indigo, Prussian Blue, Yellow Ochre, Crimson, White' }
    ]
  },
  {
    id: 20,
    phase: 'Backdrop',
    title: 'Add Sunboard-Offcut Judean Hills Relief Layer',
    time: '25 min',
    instructions: [
      'Cut two undulating hill silhouettes spanning 33.6 in across and rising 4.2 to 7.9 in high from your two leftover 8 × 20 in sunboard offcuts (saved from trimming the sky panels in Step 18).',
      'Paint them smoky twilight purple-brown (#3b2c40) so they recede naturally into the distance.',
      'Glue 0.4 in (1 cm) thick small sunboard spacer blocks behind the hills and mount them 0.4 in forward of the sky panels (at z ≈ 17.1 in).'
    ],
    tips: [
      'Keeping the 0.4 in relief gap creates authentic parallax shadows and gives room to tuck String C horizon LEDs behind later.'
    ],
    safety: 'Match the center split at x = 17 in if you want left and right backdrop panels to still separate into two flat halves for storage!',
    glue: 'Hot glue + spacer blocks',
    dryTime: '5 min',
    add: ['backdrop_hills'],
    remove: [],
    paint: [],
    overlay: [
      { from: [17, 0, 17.1], to: [17, 7.9, 17.1], label: 'Hills up to 7.9 in, 0.4" spacer' }
    ],
    camera: { pos: [17, 12, -16], target: [17, 5, 16] },
    materialsUsed: [
      { mat: 'sunboard', qty: 'Leftover 8 × 20 in offcuts' },
      { mat: 'hot_glue', qty: '2 sticks' }
    ]
  },
  {
    id: 21,
    phase: 'Backdrop',
    title: 'Build Forced-Perspective Bethlehem Town Skyline',
    time: '35 min',
    instructions: [
      'From leftover base/sunboard offcuts or free thin packaging/cereal-box cardboard, fold/assemble 7 tiny flat-roofed box houses (1.2–1.9 in wide, 3.0–4.8 in tall, 0.45 in deep) with thin parapet roof rims.',
      'Cut two tiny rectangular window openings per house and back them with translucent yellow butter paper so LED light shines through later.',
      'Mount the village on the right side (x = 22–33.6 in, h = 3.2–9.3 in) perched on the hill ridge, spaced 0.8 in forward of the sky panel (z ≈ 16.7 in).'
    ],
    tips: [
      'Tiny miniature houses in the background make your foreground stable look huge and cinematic (forced perspective).'
    ],
    safety: 'Keep town boxes strictly within the right panel (x > 21 in) so the backdrop seam at x = 17 in stays unobstructed.',
    glue: 'Fevicol MR + Hot glue spacers',
    dryTime: '15 min',
    add: ['backdrop_town'],
    remove: [],
    paint: [],
    overlay: [
      { from: [22, 9.6, 16.7], to: [33.6, 9.6, 16.7], label: 'Bethlehem Skyline x 22–33.6"' }
    ],
    camera: { pos: [27, 9, -6], target: [28, 5.5, 16] },
    materialsUsed: [
      { mat: 'sunboard', qty: 'Offcuts or free thin cardboard' },
      { mat: 'butter_paper', qty: 'Window backing scraps' }
    ]
  },
  {
    id: 22,
    phase: 'Backdrop',
    title: 'Craft & Mount the Star of Bethlehem',
    time: '20 min',
    instructions: [
      'Cut a dramatic 4-point star from a small leftover sunboard offcut: 4 in (10.2 cm) horizontal span with an elongated 3.6 in lower comet ray pointing straight down toward the sanctuary.',
      'Poke 3 tiny 3 mm pinholes near the star center (ready for Step 39 LEDs), then wrap/paint in antique metallic gold.',
      'Mount on a 0.3 in spacer at x = 13 in, h = 19.6 in, z = 17.2 in (top tip reaches 21.8 in — well within the 24 in limit).'
    ],
    tips: [
      'Make the star removable with a small Velcro dot or dowel pin if you want flat panel storage.'
    ],
    safety: 'Check top tip height stays below 22.5 in so it clears wall frames behind your table.',
    glue: 'Hot glue (spacer mount)',
    dryTime: '5 min',
    add: ['backdrop_star'],
    remove: [],
    paint: [],
    overlay: [
      { from: [11, 19.6, 17.1], to: [15, 19.6, 17.1], label: '4.0 in Star Span' },
      { from: [13, 16.0, 17.1], to: [13, 21.8, 17.1], label: '5.8 in Comet Ray (max h=21.8")' }
    ],
    camera: { pos: [13, 19, -4], target: [13, 19, 17] },
    materialsUsed: [
      { mat: 'sunboard', qty: 'Small offcut + gold paint' }
    ]
  },

  // ======================== STABLE (23-31) ========================
  {
    id: 23,
    phase: 'Stable',
    title: 'Erect 4 Doubled Front Timber Posts (10.5 in)',
    time: '20 min',
    instructions: [
      'Glue pairs of pre-stained 10.5 in (26.7 cm) square sticks side-by-side using Fevicol SH to make 4 sturdy 12 × 6 mm posts.',
      'Check spacing along z = 4.5 in: x = 6.5 in, 11.2 in, 15.8 in, and 19.5 in. This creates a generous 4.6 in central doorway opening framing Baby Jesus.',
      'Tack posts lightly in place on your layout marks (or onto a thin removable front ground-sill strip if you want the entire stable frame to lift off as one module!).'
    ],
    tips: [
      'Using a dab of hot glue on the bottom end while Fevicol SH sets holds posts upright hands-free in 10 seconds.',
      'Verify with a square that all 4 posts stand strictly plumb at 90°.'
    ],
    safety: 'If choosing the modular lift-off stable option, rest posts on tiny pin holes or a removable sill rather than permanently flooding the base mat with Fevicol.',
    glue: 'Fevicol SH (post lamination) + Hot glue tack',
    dryTime: '15 min',
    add: ['stable_posts'],
    remove: [],
    paint: [],
    overlay: [
      { from: [6.5, 0, 4.3], to: [6.5, 10.5, 4.3], label: 'Post Height 10.5 in (26.7 cm)' },
      { from: [11.2, 5, 4.3], to: [15.8, 5, 4.3], label: '4.6 in Center Bay' }
    ],
    camera: { pos: [13, 12, -20], target: [13, 5.5, 5] },
    materialsUsed: [{ mat: 'sq6_sticks', qty: '8 × 10.5 in stained sticks' }]
  },
  {
    id: 24,
    phase: 'Stable',
    title: 'Assemble Doubled Front Header Beam (14 in)',
    time: '20 min',
    instructions: [
      'Build a strong 14 in (35.6 cm) laminated beam using staggered splices so joints never align: glue an 8 in + 6 in stick on the bottom layer, and a 6 in + 8 in stick on top with Fevicol SH.',
      'Clamp with clothespins or binder clips for 15 minutes until solid.',
      'Seat the header cleanly across all 4 post tops (x = 6.0–20.0 in, h = 10.5–11.0 in, z = 4.5 in) and glue firmly.'
    ],
    tips: [
      'Staggering splices turns two 12-inch sticks into a single rigid 14-inch lintel with zero sag.'
    ],
    safety: 'Wait until Fevicol SH sets before leaning rafters onto the header.',
    glue: 'Fevicol SH + Hot glue tack',
    dryTime: '20 min',
    add: ['stable_header'],
    remove: [],
    paint: [],
    overlay: [
      { from: [6.0, 11.2, 4.5], to: [20.0, 11.2, 4.5], label: 'Header Beam 14.0 in (35.6 cm)' }
    ],
    camera: { pos: [13, 12, -8], target: [13, 10.5, 4.5] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: '2 × 8" + 2 × 6" stained sticks' },
      { mat: 'fevicol_sh', qty: 'Beam lamination' }
    ]
  },
  {
    id: 25,
    phase: 'Stable',
    title: 'Fix Back Ledger Beam (h = 13 in) & Side Ties',
    time: '20 min',
    instructions: [
      'Build a second 14 in (35.6 cm) staggered-splice beam (8+6 & 6+8) for the rear ledger.',
      'Seat it horizontally across the front timber frame of the Wooden Sanctuary at h = 13.0 in, z = 9.0 in (x = 6.0–20.0 in), resting on two tiny glued wood support cleats on the sanctuary front truss.',
      'Glue the two 4.5 in (11.4 cm) side tie beams horizontally at h = 10.6 in from the outer front posts (x = 6.5 and 19.5 in) back to the wooden sanctuary corner posts (z = 9.0 in).'
    ],
    tips: [
      'Resting the ledger on wood cleats (rather than gluing permanently to the portal frame) lets the entire stable frame lift off from the sanctuary for storage!'
    ],
    safety: 'Use a spirit level (or measure 13.0 in up from the base on both ends) so the roof pitch stays true.',
    glue: 'Fevicol SH + Hot glue',
    dryTime: '15 min',
    add: ['stable_ledger', 'stable_side_ties'],
    remove: [],
    paint: [],
    overlay: [
      { from: [6.0, 13.4, 9.0], to: [20.0, 13.4, 9.0], label: 'Ledger 14 in at h = 13.0"' },
      { from: [19.7, 10.6, 4.5], to: [19.7, 10.6, 9.0], label: 'Side Tie 4.5 in' }
    ],
    camera: { pos: [24, 15, -5], target: [13, 11.5, 7] },
    materialsUsed: [{ mat: 'sq6_sticks', qty: '2 × 8", 2 × 6", 2 × 4.5"' }]
  },
  {
    id: 26,
    phase: 'Stable',
    title: 'Install 6 Sloped Roof Rafters (6.5 in)',
    time: '25 min',
    instructions: [
      'Place all 6 pre-cut 6.5 in (16.5 cm) rafters evenly across the 14 in span at x = 6.5, 9.2, 11.9, 14.6, 17.3, and 20.0 in.',
      'Angle each rafter from the rear ledger (h = 13.3 in, z = 9.0 in) down over the front header (h = 11.0 in, z = 4.5 in) — a gentle 26.6° lean-to pitch.',
      'Leave ~1.1 in (2.8 cm) overhanging past the front header out to z = 3.45 in so rain eaves frame the Nativity scene cleanly.'
    ],
    tips: [
      'Keep a consistent 1.1 in front overhang using a small spacer block against the front header.'
    ],
    safety: 'Let hot glue joints cool for 30 seconds before placing weight across rafters.',
    glue: 'Hot glue + Fevicol SH reinforcement',
    dryTime: '10 min',
    add: ['stable_rafters'],
    remove: [],
    paint: [],
    overlay: [
      { from: [20.2, 13.56, 9.27], to: [20.2, 10.65, 3.45], label: '6 Rafters: 6.5 in (16.5 cm) @ 26.6°' }
    ],
    camera: { pos: [24, 16, -6], target: [13, 11.8, 6.5] },
    materialsUsed: [{ mat: 'sq6_sticks', qty: '6 × 6.5 in stained sticks' }]
  },
  {
    id: 27,
    phase: 'Stable',
    title: 'Fit 6 Diagonal 45° Knee Braces',
    time: '15 min',
    instructions: [
      'Glue the 6 mitered 3.0 in (7.6 cm) knee braces at 45° between the front posts (h = 8.4 in) and underside of the front header beam.',
      'Place 1 brace inward on each outer post (x = 6.5 and 19.5 in), and 2 braces (left & right) on each inner post (x = 11.2 and 15.8 in).',
      'Wipe away any shiny hot-glue strings immediately.'
    ],
    tips: [
      'These 6 diagonal braces eliminate side-to-side racking and give authentic carpenter timber-framing character.'
    ],
    safety: 'Watch for hot glue squeezing out of narrow 45° joints.',
    glue: 'Fevicol SH or Hot glue',
    dryTime: '10 min',
    add: ['stable_braces'],
    remove: [],
    paint: [],
    overlay: [
      { from: [11.2, 8.4, 4.3], to: [13.3, 10.5, 4.3], label: '3.0 in (7.6 cm) @ 45° ×6' }
    ],
    camera: { pos: [13, 10, -7], target: [13, 9.2, 4.5] },
    materialsUsed: [{ mat: 'sq6_sticks', qty: '6 × 3.0 in mitered sticks' }]
  },
  {
    id: 28,
    phase: 'Stable',
    title: 'Lay Lower Roof Deck Course (36 Ice-Cream Sticks)',
    time: '25 min',
    instructions: [
      'Take 36 walnut-stained 4.5 in (11.4 cm) ice-cream sticks and lay them side-by-side down the rafter slope along the lower eave half, spanning x = 5.7–20.3 in (~0.5 in overhang past outer rafters).',
      'Align the lower rounded ends flush along the rafter eave tips (z ≈ 3.45 in).',
      'Glue each stick at its two rafter contact points with small dots of hot glue or Fevicol SH.'
    ],
    tips: [
      'Leave tiny 0.02–0.05 in natural gaps between sticks — from below, warm light filters slightly between rough planks like real timber!'
    ],
    safety: 'Support the front header gently from underneath when pressing deck planks down.',
    glue: 'Hot glue + Fevicol SH',
    dryTime: '15 min',
    add: ['stable_deck_lower'],
    remove: [],
    paint: [],
    overlay: [
      { from: [5.7, 10.9, 3.4], to: [20.3, 10.9, 3.4], label: 'Deck span 14.6 in (36 ICS)' }
    ],
    camera: { pos: [14, 19, -7], target: [13, 12, 6.5] },
    materialsUsed: [{ mat: 'ics_sticks', qty: '36 walnut-stained sticks' }]
  },
  {
    id: 29,
    phase: 'Stable',
    title: 'Lay Upper Roof Deck Course (36 Overlapping Sticks)',
    time: '25 min',
    instructions: [
      'Lay the second course of 36 stained ice-cream sticks from the top ridge (z = 9.2 in) sloping downward so they overlap the lower course by ~1.5 in (3.8 cm).',
      'Stagger seams slightly if desired, keeping the upper edge neat against the rock dome.',
      'This double-lapped plank deck gives sturdy structural support for thick straw thatch.'
    ],
    tips: [
      'Check from underneath: the deck now forms a complete, shadow-casting roof canopy.'
    ],
    safety: 'Keep hot glue beads tucked on top of the overlap so none drips visibly into the manger area.',
    glue: 'Hot glue + Fevicol SH',
    dryTime: '15 min',
    add: ['stable_deck_upper'],
    remove: [],
    paint: [],
    overlay: [
      { from: [20.5, 13.7, 9.2], to: [20.5, 12.1, 5.5], label: '1.5 in shingle overlap' }
    ],
    camera: { pos: [14, 19, -7], target: [13, 12.5, 7] },
    materialsUsed: [{ mat: 'ics_sticks', qty: '36 walnut-stained sticks' }]
  },
  {
    id: 30,
    phase: 'Stable',
    title: 'Thatch Roof in 4 Overlapping Straw Rows (Eave to Ridge)',
    time: '40 min',
    instructions: [
      'Gather clean dry golden grass/hay and comb parallel bundles ~2 in (5 cm) long with scissors.',
      'Starting at the front eaves (Row 1), lay a generous bead of hot glue across the lower deck and press tight dry-grass bundles side-by-side so tips overhang the eave by ~0.5 in.',
      'Work upward in 3 more shingled rows (Rows 2, 3, and 4), each overlapping the previous row’s tied tops by 50% until reaching the rock ridge.'
    ],
    tips: [
      'Trim overly wild downward spikes lightly with scissors, but leave gentle unevenness so it looks hand-thatched in 1st-century Judea.'
    ],
    safety: 'NEVER press bare fingers directly into molten hot glue through thin grass — use the flat handle of a butter knife or a spare ice-cream stick to tamp bundles!',
    glue: 'Hot glue (row beads)',
    dryTime: '5 min',
    add: ['stable_thatch_rows'],
    remove: [],
    paint: [],
    overlay: [
      { from: [5.5, 11.4, 3.6], to: [20.5, 11.4, 3.6], label: '4 overlapping thatch courses (eave -> ridge)' }
    ],
    camera: { pos: [14, 18, -7], target: [13, 12.2, 6.5] },
    materialsUsed: [
      { mat: 'dry_grass', qty: '~120 g dry straw bundles' },
      { mat: 'hot_glue', qty: '4–5 glue sticks' }
    ]
  },
  {
    id: 31,
    phase: 'Stable',
    title: 'Tie Ridge Thatch Roll & Add Protruding Rustic Twigs',
    time: '15 min',
    instructions: [
      'Twist a thick 15 in (38 cm) cylindrical bundle of straw and lash it every 2.5 in with loops of natural jute twine.',
      'Hot-glue this ridge cap along the upper junction (x = 5.6–20.4 in, z = 9.0 in, h = 13.7 in) where the lean-to roof meets the wooden sanctuary clerestory.',
      'Tuck 7–8 thin real tree twigs subtly along the eave corners and gable edges for rustic texture.'
    ],
    tips: [
      'A neat jute-lashed ridge roll seals any gap between the timber roof and rock wall.'
    ],
    safety: 'Shake loose dust out of dry grass and twigs over newspaper before bringing indoors.',
    glue: 'Hot glue',
    dryTime: '5 min',
    add: ['stable_ridge_twigs'],
    remove: [],
    paint: [],
    overlay: [
      { from: [5.6, 14.0, 9.0], to: [20.4, 14.0, 9.0], label: 'Jute-lashed Ridge Bundle (15 in)' }
    ],
    camera: { pos: [14, 17, -6], target: [13, 13.2, 8] },
    materialsUsed: [
      { mat: 'dry_grass', qty: 'Ridge roll bundle' },
      { mat: 'jute_rope', qty: '1 m lashing' },
      { mat: 'twigs', qty: '7–8 dry twigs' }
    ]
  },

  // ======================== PROPS (32-36) ========================
  {
    id: 32,
    phase: 'Props',
    title: 'Build Wooden V-Trough Manger with Hay Bed',
    time: '20 min',
    instructions: [
      'Cut 4 ice-cream sticks to ~2.8 in (7.1 cm) and glue two X-frames standing 2.2 in (5.6 cm) tall, spaced 3.6 in apart.',
      'Glue 8 stained 4.5 in (11.4 cm) ice-cream sticks horizontally across the upper V-notch (4 sticks per side) to form a 4.5 L × 2.0 W in wooden trough.',
      'Fill the cradle generously with soft golden hay and set centered inside the stable at (x = 13 in, z = 8 in).'
    ],
    tips: [
      'Dry-fit your Baby Jesus idol inside the manger right now to make sure the cradle width holds him snugly.'
    ],
    safety: 'Sand any sharp clipped ends on the X-legs so it sits flat.',
    glue: 'Fevicol SH + Hot glue',
    dryTime: '15 min',
    add: ['prop_manger'],
    remove: [],
    paint: [],
    overlay: [
      { from: [10.75, 2.3, 8], to: [15.25, 2.3, 8], label: 'Manger: 4.5 L × 2.0 W × 2.2 H in' }
    ],
    camera: { pos: [13, 6.5, -1.5], target: [13, 1.5, 8] },
    materialsUsed: [
      { mat: 'ics_sticks', qty: '16 stained sticks' },
      { mat: 'dry_grass', qty: 'Soft hay cradle fill' }
    ]
  },
  {
    id: 33,
    phase: 'Props',
    title: 'Assemble Classic X-Braced Sheep Pen (Front Left)',
    time: '35 min',
    instructions: [
      'Cut 9 ice-cream sticks to 3.0 in (7.6 cm) for fence posts enclosing x = 0.75–6.0 in, z = 1.0–6.0 in, leaving a 1.5 in (3.8 cm) open gate gap on the right side (z = 2.75–4.25 in) facing the stable.',
      'Connect neighboring posts with 2 horizontal rails per bay (at h = 0.75 in and 2.35 in) — 16 rails across 8 bays.',
      'Glue 16 diagonal X-braces across every bay — honoring the signature fence craft from last year’s crib!'
    ],
    tips: [
      'Pre-build each fence panel flat on wax paper, then join the corners upright.'
    ],
    safety: 'Keep posts well inside x = 0.75 in and z = 1.0 in so nothing overhangs the table edge.',
    glue: 'Fevicol SH or Hot glue',
    dryTime: '15 min',
    add: ['prop_pen'],
    remove: [],
    paint: [],
    overlay: [
      { from: [0.75, 2.8, 1.0], to: [6.0, 2.8, 1.0], label: 'Pen 5.25 × 5.0 in' },
      { from: [6.2, 1.5, 2.75], to: [6.2, 1.5, 4.25], label: '1.5 in Gate Gap' }
    ],
    camera: { pos: [5, 8, -7], target: [3.4, 1.5, 3.5] },
    materialsUsed: [{ mat: 'ics_sticks', qty: '41 sticks (posts, rails, X-braces)' }]
  },
  {
    id: 34,
    phase: 'Props',
    title: 'Build Stone-Clad Bethlehem Well & Timber Windlass',
    time: '35 min',
    instructions: [
      'Cut a heavy cardboard tube (foil/cling-film roll core) Ø2.5 in × 2.4 in tall (6.3 × 6.1 cm). Paint inside black/blue and glue a dark glossy water disc at h = 1.6 in.',
      'Clad the outside with 3 staggered courses of small flat pebbles or scrap stone-painted wooden blocks.',
      'Glue two 4.5 in uprights, a 3.5 in crossbar, miniature pitched thatch roof, wrapped jute rope, and a painted bottle-cap bucket. Place at (x = 2.5 in, z = 12 in).'
    ],
    tips: [
      'A tiny drop of clear Fevicol or nail polish over the water disc creates an authentic wet water sheen.'
    ],
    safety: 'Cut rigid cardboard tubes carefully with a junior hacksaw rather than forcing a craft blade.',
    glue: 'Hot glue + Fevicol MR',
    dryTime: '20 min',
    add: ['prop_well'],
    remove: [],
    paint: [],
    overlay: [
      { from: [1.2, 6.9, 12], to: [3.8, 6.9, 12], label: 'Well Ø2.5 in, 6.8 in total height at (2.5", 12")' }
    ],
    camera: { pos: [5, 9, 1], target: [2.5, 3, 12] },
    materialsUsed: [
      { mat: 'cardboard_tube', qty: '1 tube (Ø2.5 × 2.4 in)' },
      { mat: 'sq6_sticks', qty: '3 × 4.5 in pieces' },
      { mat: 'pebbles', qty: '~30 flat cladding stones' },
      { mat: 'jute_rope', qty: '0.5 m' }
    ]
  },
  {
    id: 35,
    phase: 'Props',
    title: 'Craft 2 Date Palm Trees on Terrace Level 2',
    time: '35 min',
    instructions: [
      'Take two ~11.5 in square stick cores (or slightly heat-bent/spliced pieces) and glue sturdy base tabs so Palm #1 stands upright on Terrace L2 (h = 2.0 in) beside the Inn at (27.4 in, 14.0 in) and Palm #2 stands on Courtyard L1 (h = 1.0 in) at (24.4 in, 14.4 in).',
      'Wrap jute rope tightly from bottom to top in a bumpy spiral (securing every 1.5 in with hot glue) to create characteristic scaled palm trunks.',
      'Cut 7 green cardstock fronds (4.2 in long) per tree, snip angled leaf fringes along both edges, curl them downward over a pencil, and hot-glue them into a lush crown.'
    ],
    tips: [
      'Touch the leaf tips lightly with yellow ochre dry-brush so the fronds look sun-baked rather than neon paper.'
    ],
    safety: 'Keep top frond tips under h = 16 in (well below the 24 in envelope).',
    glue: 'Hot glue',
    dryTime: '10 min',
    add: ['prop_palms'],
    remove: [],
    paint: [],
    overlay: [
      { from: [27.4, 2.0, 14.0], to: [27.4, 12.8, 14.0], label: 'Palm #1 (on L2 beside Inn)' },
      { from: [24.4, 1.0, 14.4], to: [24.4, 10.8, 14.4], label: 'Palm #2 (on L1)' }
    ],
    camera: { pos: [26, 15, -3], target: [26, 8, 14] },
    materialsUsed: [
      { mat: 'sq6_sticks', qty: '2 × 11.5 in cores' },
      { mat: 'jute_rope', qty: '4 m trunk wrap' },
      { mat: 'green_cardstock', qty: '2 sheets (14 fronds)' }
    ]
  },
  {
    id: 36,
    phase: 'Props',
    title: 'Add Ladder, Hanging Lantern, Crates, Firewood & Trough',
    time: '30 min',
    instructions: [
      'Build a 10.6 in (26.9 cm) wooden ladder from stained ice-cream sticks (2 side rails + 7 rungs) and lean it at the stable’s right front eave (x = 20.2–21.2 in).',
      'Construct a tiny hexagonal lantern from ice-cream stick frame rings + translucent butter-paper shade (1.8 in tall) and hang it with jute twine from the front header at x = 16.0 in.',
      'Build two miniature crates + a tiny sheep water trough from scrap sticks, tie 6 twigs into a firewood bundle, and group them neatly near the right post and pen gate.'
    ],
    tips: [
      'Leave the bottom cap of the lantern removable or open underneath so you can slip the LED tealight inside in Step 38!'
    ],
    safety: 'Keep hanging lantern cord away from where taller kings pass underneath.',
    glue: 'Fevicol SH + Hot glue',
    dryTime: '15 min',
    add: ['prop_small'],
    remove: [],
    paint: [],
    overlay: [
      { from: [16, 8.7, 4.15], to: [16, 10.5, 4.15], label: 'Hanging Lantern (x = 16")' },
      { from: [20.2, 0, 2.8], to: [20.2, 10.6, 4.35], label: '10.6 in Hayloft Ladder' }
    ],
    camera: { pos: [19, 10, -5], target: [18, 5, 4.5] },
    materialsUsed: [
      { mat: 'ics_sticks', qty: '14 sticks' },
      { mat: 'butter_paper', qty: 'Lantern shade' },
      { mat: 'twigs', qty: '6 firewood twigs' }
    ]
  },

  // ======================== LIGHTING (37-39) ========================
  {
    id: 37,
    phase: 'Lighting',
    title: 'Route Rear Wire Slot & String A (Sanctuary Warm Glow)',
    time: '25 min',
    instructions: [
      'Switch to Night Preview! Feed copper-wire LED String A (2 m, warm white) neatly behind the rear ice-cream stick shiplap wall (z = 16.95 in) and tack tiny bends just behind the front wooden arch rib (h = 9.7 in) so light washes downward across the timber vault.',
      'Lead the tail cable down the back wall slot and neatly along the base slot channel (z = 17.25 in) toward the back-right power corner.',
      'Plug String A into your 5 V USB adapter to confirm warm ambient glow fills the sanctuary and escapes softly through both lattice side windows.'
    ],
    tips: [
      'Keep hot glue beads strictly on the insulated wire or space tiny drops of masking tape/putty painted stone-colored to conceal wires.'
    ],
    safety: 'Use 5 V USB LEDs only (safe low voltage, zero shock or fire hazard near dry thatch). Never place hot 230 V filament bulbs inside a foam or straw crib!',
    glue: 'Low-temp hot glue dabs (wire tacking)',
    dryTime: '5 min',
    add: ['light_channels_a'],
    remove: [],
    paint: [],
    overlay: [
      { from: [8.2, 3.5, 9.7], to: [17.8, 3.5, 9.7], label: 'String A tucked behind sanctuary arch' }
    ],
    camera: { pos: [13, 9, -8], target: [13, 5.5, 11] },
    night: true,
    materialsUsed: [
      { mat: 'usb_leds', qty: 'String A (1 × 2 m warm white)' },
      { mat: 'masking_tape', qty: 'Wire concealment' }
    ]
  },
  {
    id: 38,
    phase: 'Lighting',
    title: 'Install String B (Under-Eaves) & Lantern LED Tealight',
    time: '20 min',
    instructions: [
      'Tuck copper-wire LED String B behind the upper inside face of the front header beam (z = 4.75 in, h = 10.45 in) and run the remaining length back along the right side tie toward the rear.',
      'Slip a warm-glowing LED tealight (or double-looped LED bead) inside the hanging butter-paper lantern at x = 16.0 in.',
      'Notice how the butter-paper shade diffuses a realistic 1st-century oil-lamp warmth across the stable posts!'
    ],
    tips: [
      'If any copper wire shines under the beam, paint its underside dark brown or wrap with brown floral tape.'
    ],
    safety: 'Never touch bare copper wire near a damaged USB plug; keep LEDs tucked away from sharp metal staples.',
    glue: 'Hot glue tiny dabs behind header',
    dryTime: '5 min',
    add: ['light_b_lantern'],
    remove: [],
    paint: [{ group: 'prop_small', stage: 38 }],
    overlay: [
      { from: [6.6, 10.4, 4.7], to: [19.4, 10.4, 4.7], label: 'String B behind front header' }
    ],
    camera: { pos: [13, 10, -7], target: [14, 8.5, 5] },
    night: true,
    materialsUsed: [
      { mat: 'usb_leds', qty: 'String B (1 × 2 m warm white)' },
      { mat: 'led_tealight', qty: '1 lantern LED tealight' }
    ]
  },
  {
    id: 39,
    phase: 'Lighting',
    title: 'Mount String C (Skyline & Star LEDs) + 5V USB Hub',
    time: '25 min',
    instructions: [
      'Tuck the lower half of String C behind the Bethlehem town boxes (z ≈ 17.05 in) so warm light glows through the butter-paper windows, and slip 1 LED bead from String C inside the Miniature Bethlehem Inn so its butter-paper window glows warmly!',
      'Route the final 3 LEDs up behind the backdrop seam and poke them cleanly through the 3 pinholes in the Star of Bethlehem.',
      'Connect Strings A, B, and C into a compact 4-port 5 V USB hub tucked invisibly behind the right backdrop corner at (33.1 in, 17.65 in), routing one single USB cable neatly off the back-right toward your wall socket.'
    ],
    tips: [
      'Leave enough slack on String A’s plug so you can unplug and lift the modular grotto out easily after Christmas!'
    ],
    safety: 'Use a certified 5 V 2 A phone charger adapter; never pinch the USB cable tightly under the base mat.',
    glue: 'Hot glue + Velcro strip for hub',
    dryTime: '5 min',
    add: ['light_c_hub'],
    remove: [],
    paint: [
      { group: 'backdrop_star', stage: 39 },
      { group: 'terrain_inn', stage: 39 }
    ],
    overlay: [
      { from: [13, 19.6, 17.1], to: [13, 19.6, 17.1], label: '3 Star LEDs' },
      { from: [33.1, 0.7, 17.6], to: [33.1, 0.7, 17.6], label: '5V USB Hub (Rear Right)' }
    ],
    camera: { pos: [21, 14, -14], target: [20, 10, 16] },
    night: true,
    materialsUsed: [
      { mat: 'usb_leds', qty: 'String C (1 × 2 m warm white)' },
      { mat: 'usb_hub', qty: '1 × 4-port USB splitter + 5V 2A adapter' }
    ]
  },

  // ======================== GROUND COVER (40-42) ========================
  {
    id: 40,
    phase: 'Ground Cover',
    title: 'Lay Winding Desert Sand Path & Pebble Edging',
    time: '25 min',
    instructions: [
      'Brush full-strength Fevicol MR in a winding S-curve from the front-right corner (32.2 in, 1.8 in) up toward the stable apron (13 in, 5.4 in), plus a short spur ascending the carved steps onto Terrace L1.',
      'Sprinkle sieved dry river sand generously over the wet glue; press down gently with wax paper, wait 15 minutes, then shake/vacuum excess loose sand.',
      'Border both sides of the path with ~46 tiny river pebbles set in dabs of Fevicol or hot glue.'
    ],
    tips: [
      'Sifting construction sand through a kitchen tea-strainer yields movie-set scale fine desert grit!'
    ],
    safety: 'Keep sand off the wooden stable posts and out of the lantern.',
    glue: 'Fevicol MR (sand bed) + Hot glue (pebbles)',
    dryTime: '30 min',
    add: ['gc_sand_path'],
    remove: [],
    paint: [],
    overlay: [
      { from: [32.2, 0.3, 1.8], to: [19.2, 0.3, 3.8], label: 'Winding King Approach Path' }
    ],
    camera: { pos: [24, 13, -10], target: [23, 0.5, 5] },
    materialsUsed: [
      { mat: 'sand', qty: '~300 g sifted fine sand' },
      { mat: 'pebbles', qty: '~46 edging stones' },
      { mat: 'fevicol_mr', qty: 'Path adhesive coat' }
    ]
  },
  {
    id: 41,
    phase: 'Ground Cover',
    title: 'Apply Moss Patches, Stable Floor Hay & Cliff Pebbles',
    time: '30 min',
    instructions: [
      'Coat the shepherd meadow mound, sheep-pen floor, well surround, and front edges of Terraces L1/L2 with Fevicol MR and press artificial moss / green sawdust clumps firmly in place.',
      'Glue small clusters of river pebbles along the wooden courtyard deck edges, box-steps, and around the well footing.',
      'Scatter ~200 fine snipped dry-hay straws (0.5–1 in long) across the stable floor around the manger.'
    ],
    tips: [
      'Leave clear flat spots on the meadow and stable floor where idol bases need to sit steady.'
    ],
    safety: 'If using dyed sawdust, wash hands before eating or touching eyes.',
    glue: 'Fevicol MR',
    dryTime: '25 min',
    add: ['gc_moss_hay_pebbles'],
    remove: [],
    paint: [],
    overlay: [
      { from: [2.75, 0.9, 9.0], to: [2.75, 0.9, 9.0], label: 'Mossy Meadow' },
      { from: [13, 0.2, 6.5], to: [13, 0.2, 6.5], label: 'Hay Stable Floor' }
    ],
    camera: { pos: [12, 13, -11], target: [12, 1, 7] },
    materialsUsed: [
      { mat: 'moss', qty: '1–2 packs artificial moss / green sawdust' },
      { mat: 'dry_grass', qty: 'Snipped floor hay' },
      { mat: 'pebbles', qty: '~38 cliff stones' }
    ]
  },
  {
    id: 42,
    phase: 'Ground Cover',
    title: 'Weather Timber Framing & Dust Post Footings',
    time: '20 min',
    instructions: [
      'Lightly dry-brush the walnut stable posts, header, rafters, manger, and sheep-pen fence with watered-down Raw Sienna + Grey acrylic so the wood reads as weathered ancient cedar rather than fresh craft sticks.',
      'Stipple tiny dry-earth dust around the bottom ½ inch of the stable posts, well base, and fence corners to tie every wooden structure organically into the ground.'
    ],
    tips: [
      'This single 20-minute weathering pass is the secret that turns a handmade craft project into a museum-grade diorama.'
    ],
    safety: 'Keep dry-brush bristles nearly dry to avoid flooding hay or sand.',
    glue: 'None (weathering paint pass)',
    dryTime: '15 min',
    add: ['gc_weather_dust'],
    remove: [],
    paint: [
      { group: 'base_mdf', stage: 42 },
      { group: 'terrain_l1', stage: 42 },
      { group: 'terrain_l2', stage: 42 },
      { group: 'terrain_steps', stage: 42 },
      { group: 'terrain_inn', stage: 42 },
      { group: 'terrain_hay_awning', stage: 42 },
      { group: 'terrain_meadow', stage: 42 },
      { group: 'sanctuary_base_posts', stage: 42 },
      { group: 'sanctuary_rails_braces', stage: 42 },
      { group: 'sanctuary_plank_walls', stage: 42 },
      { group: 'sanctuary_arch_ribs', stage: 42 },
      { group: 'sanctuary_loft_roof', stage: 42 },
      { group: 'sanctuary_floor_finish', stage: 42 },
      { group: 'stable_posts', stage: 42 },
      { group: 'stable_header', stage: 42 },
      { group: 'stable_ledger', stage: 42 },
      { group: 'stable_side_ties', stage: 42 },
      { group: 'stable_rafters', stage: 42 },
      { group: 'stable_braces', stage: 42 },
      { group: 'stable_deck_lower', stage: 42 },
      { group: 'stable_deck_upper', stage: 42 },
      { group: 'prop_manger', stage: 42 },
      { group: 'prop_pen', stage: 42 }
    ],
    overlay: [],
    camera: { pos: [15, 11, -10], target: [13, 5, 6] },
    materialsUsed: [{ mat: 'acrylic_paints', qty: 'Raw Sienna + White + Black dry dust' }]
  },

  // ======================== IDOLS & FINAL REVEAL (43-48) ========================
  {
    id: 43,
    phase: 'Idols',
    title: 'Place the Holy Family (Jesus, Mary & Joseph)',
    time: '10 min',
    instructions: [
      'Nestle Baby Jesus (4 in / 10.2 cm) gently into the hay bed inside the manger at (13 in, 8 in), facing slightly toward the front-right.',
      'Place kneeling Mary (4.5 in) to the left of the manger at (10.9 in, 7.0 in) angled inward toward Baby Jesus.',
      'Place standing Joseph (6.5 in) to the right of the manger at (15.2 in, 7.5 in) angled toward the Child — comfortably framed inside the 4.6 in center bay under the 10.5 in header.'
    ],
    tips: [
      'Never permanently glue Plaster of Paris idols! Use small reusable Blu-Tack / mounting putty pads under idol bases if needed.'
    ],
    safety: 'Handle Plaster of Paris figures carefully when reaching beneath the stable header.',
    glue: 'Optional reusable Blu-Tack pads (keep idols removable)',
    dryTime: '0 min',
    add: ['idol_holy_family'],
    remove: [],
    paint: [],
    overlay: [
      { from: [10.9, 4.8, 7.0], to: [15.2, 6.7, 7.5], label: 'Holy Family centered in 4.6" bay' }
    ],
    camera: { pos: [13, 8.5, -10], target: [13, 3.2, 7.5] },
    materialsUsed: [{ mat: 'blu_tack', qty: 'Optional removable putty pads' }]
  },
  {
    id: 44,
    phase: 'Idols',
    title: 'Position Ox & Donkey on Sanctuary Plank Floor',
    time: '5 min',
    instructions: [
      'Place the Ox (5.2 in long × 3.5 in tall) on the left barn plank floor at (9.6 in, 11.4 in), gazing gently toward the manger.',
      'Place the Donkey (4.8 in long × 4.4 in tall) on the right barn plank floor at (16.4 in, 11.4 in), also angled toward Baby Jesus.',
      'Check that String A’s warm arch light illuminates both animals naturally from above without casting harsh shadows over Mary or Joseph.'
    ],
    tips: [
      'Setting the ox and donkey inside the wooden sanctuary gives real architectural depth compared to crowding them at the front fence.'
    ],
    safety: 'Avoid bumping the copper arch LED wire when placing taller animal ears inside the sanctuary.',
    glue: 'None (free-standing)',
    dryTime: '0 min',
    add: ['idol_stable_animals'],
    remove: [],
    paint: [],
    overlay: [
      { from: [9.6, 3.6, 11.4], to: [16.4, 4.5, 11.4], label: 'Ox & Donkey inside sanctuary (z = 11.4")' }
    ],
    camera: { pos: [13, 7, -2], target: [13, 3, 11] },
    materialsUsed: []
  },
  {
    id: 45,
    phase: 'Idols',
    title: 'Arrange 3 Shepherds & 4 Sheep Around Meadow & Pen',
    time: '10 min',
    instructions: [
      'Position the 3 Shepherds (~6.2–6.5 in tall) on and beside the mossy meadow mound at (2.2, 8.8), (4.4, 8.5), and (5.9, 7.3), all turning rightward (+X) in wonder toward the stable.',
      'Place 2 Sheep inside the X-braced pen at (2.2, 3.1) and (4.0, 4.3), 1 sheep stepping out through the 1.5 in gate at (5.9, 3.5), and 1 grazing beside the water trough at (4.6, 6.8).'
    ],
    tips: [
      'Angling one sheep walking out through the open gate brings the scene to life immediately.'
    ],
    safety: 'Keep figures well clear of the open front-left table edge.',
    glue: 'Optional Blu-Tack',
    dryTime: '0 min',
    add: ['idol_shepherds_sheep'],
    remove: [],
    paint: [],
    overlay: [
      { from: [2.2, 6.5, 8.8], to: [6.0, 6.5, 7.3], label: '3 Shepherds facing stable' }
    ],
    camera: { pos: [6, 9, -8], target: [4, 3, 6] },
    materialsUsed: []
  },
  {
    id: 46,
    phase: 'Idols',
    title: 'Stage the 3 Wise Men & Camel Along the Sand Path',
    time: '10 min',
    instructions: [
      'Arrange the 3 Wise Men (6.5–6.7 in tall) walking in procession along the pebble-bordered sand path at (21.5, 2.8), (24.2, 3.4), and (27.3, 2.6), facing leftward toward the stable.',
      'Place the Camel (5.8 in long × 5.9 in tall) just behind them at (30.5 in, 6.2 in) on the broad front-right floor before Terrace L1, angling toward the path.',
      'Verify clear sightlines so the Kings do not block the stable interior from your primary front viewing angle.'
    ],
    tips: [
      'Positioning the tallest King or camel slightly further right creates a natural ascending visual triangle leading the eye to the manger.'
    ],
    safety: 'Ensure the camel sits stably flat inside x = 33.5 in.',
    glue: 'Optional Blu-Tack',
    dryTime: '0 min',
    add: ['idol_kings_camel'],
    remove: [],
    paint: [],
    overlay: [
      { from: [21.5, 6.8, 2.8], to: [30.5, 6.0, 6.2], label: 'Magi Procession along Sand Path' }
    ],
    camera: { pos: [28, 10, -10], target: [25, 3, 5] },
    materialsUsed: []
  },
  {
    id: 47,
    phase: 'Idols',
    title: 'Place Kneeling Loft Angel & Suspend Gloria Angel',
    time: '15 min',
    instructions: [
      'Seat the kneeling angel (4.5 in tall) on the flat wooden Angel Loft deck atop the Sanctuary at (13 in, h = 14 in, z = 12 in), reaching h = 18.5 in.',
      'Tie a loop of invisible clear nylon fishing line (0.5 mm) around the flat-backed hanging Gloria angel and suspend it from a tiny hook/pin at the top edge of the left backdrop panel at (x = 4.5 in, h = 14.5–20.5 in, z = 16.8 in) overlooking the shepherds.',
      'Confirm both angels sit comfortably below the 24 in (61 cm) height limit.'
    ],
    tips: [
      'Use a tiny dot of Blu-Tack behind the hanging angel’s back against the backdrop so it never spins sideways in drafts.'
    ],
    safety: 'Double-knot the fishing line securely (square knot + tiny dab of glue) so the Plaster of Paris angel cannot slip.',
    glue: 'Fishing line + Blu-Tack stabilizer',
    dryTime: '0 min',
    add: ['idol_angels'],
    remove: [],
    paint: [],
    overlay: [
      { from: [13, 14, 12], to: [13, 18.5, 12], label: 'Grotto Angel h = 14–18.5"' },
      { from: [4.5, 14.5, 16.8], to: [4.5, 22, 16.8], label: 'Gloria Angel on fishing line (max 20.5")' }
    ],
    camera: { pos: [10, 20, -10], target: [9, 15, 14] },
    materialsUsed: [{ mat: 'fishing_line', qty: '0.5 m clear nylon thread' }]
  },
  {
    id: 48,
    phase: 'Idols',
    title: 'Final Twilight Reveal & Modular Storage Guide',
    time: '10 min',
    instructions: [
      'Dim the room lights, switch on the 5 V USB adapter, and step back to admire your complete Wooden Bethlehem Sanctuary Crib — handcrafted timber arches, shingled Angel Loft, lattice windows, thatched lean-to shelter, and glowing lantern!',
      'Envelope Check: 34.0 in (W) × 18.0 in (D) × 22.0 in (Max H) — fits your table and clears wall frames cleanly.',
      'Post-Christmas Modular Storage: (1) Pack idols in bubble wrap; (2) Unplug String A & lift the all-wood Sanctuary straight up off its two locating pegs; (3) Lift the front Stable frame+roof module off its cleats; (4) Slide the two Sunboard Backdrop panels flat out of the slot rails!'
    ],
    tips: [
      'Use the Exploded View toggle above anytime to inspect how the 4 modular assemblies separate cleanly for year-round storage.'
    ],
    safety: 'Unplug the 5 V USB power supply whenever unattended overnight.',
    glue: 'Complete! Ready for display & modular storage',
    dryTime: '0 min',
    add: ['final_reveal'],
    remove: [],
    paint: [],
    overlay: [
      { from: [0, 0.5, 0], to: [34, 0.5, 0], label: '34 in Total Length' },
      { from: [34, 0.5, 0], to: [34, 0.5, 18], label: '18 in Total Depth' },
      { from: [0, 0, 17.5], to: [0, 22, 17.5], label: '22 in Max Height (< 24 in limit)' }
    ],
    camera: { pos: [17, 15, -24], target: [17, 7, 9] },
    night: true,
    materialsUsed: []
  }
];
