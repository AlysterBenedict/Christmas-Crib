export const PHASES = [
  { id: 'Prep', label: 'Prep & Cutting', color: '#60a5fa', steps: [1, 3] },
  { id: 'Base', label: 'Base Board', color: '#a78bfa', steps: [4, 7] },
  { id: 'Terrain', label: 'Thermocol Terrain', color: '#34d399', steps: [8, 11] },
  { id: 'Grotto', label: 'Limestone Grotto', color: '#fbbf24', steps: [12, 17] },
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
      'Unpack all materials listed on the Materials Dashboard: 12 mm MDF board (34 × 18 in / 86.4 × 45.7 cm), 6 mm × 12 in square craft sticks, 300+ ice-cream sticks, 1-inch thermocol sheets, sunboard, mount board, adhesives, paints, and 5 V USB LED strings.',
      'Set up a flat workbench next to your 34 × 18 in display table with a cutting mat, steel ruler, junior hacksaw, sharp snap-off craft knife, sandpaper (120 & 220 grit), and hot glue gun.',
      'Group your Nativity idols nearby and verify your tallest standing figure is ~6.5 in (16.5 cm) so doorway clearances stay generous.'
    ],
    tips: [
      'Spread old newspaper on the floor/table before cutting thermocol or sanding wood.',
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
      { mat: 'ics_sticks', qty: '250–300 ice-cream sticks' },
      { mat: 'thermocol', qty: '6 sheets (1 in thick)' }
    ]
  },
  {
    id: 2,
    phase: 'Prep',
    title: 'Cut Square Craft Sticks Per Cut List',
    time: '35 min',
    instructions: [
      'Measure with a steel ruler and pencil-mark all 6 mm square craft sticks according to the Cut List: 8 × 10.5 in (26.7 cm) posts, 4 × 8.0 in (20.3 cm) & 4 × 6.0 in (15.2 cm) beam splices, 6 × 6.5 in (16.5 cm) rafters, 4 × 4.5 in (11.4 cm) ties/well, 6 × 3.0 in (7.6 cm) knee braces, 2 × 11.5 in (29.2 cm) palm cores, 4 × 12 in & 2 × 10 in slot rails, and 2 × 1.5 in pegs.',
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
      'Brush the walnut wash onto all cut square stick bundles (except the 2 locating pegs), plus ~90 ice-cream sticks (72 for the roof deck, 16 for the manger, and ~14 for ladder/crates/trough).',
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
    title: 'Place & Seal 12 mm MDF Base Board',
    time: '20 min',
    instructions: [
      'Clear the workbench and place the 34 × 18 in (86.4 × 45.7 cm), 12 mm (0.47 in) thick MDF base board squarely onto your display table.',
      'Sand all 4 cut edges lightly with 120-grit sandpaper to knock off sharp splinters.',
      'Seal the top and edges with a thin coat of diluted Fevicol MR (1:1 with water) so later water-based paints will not swell the MDF.'
    ],
    tips: [
      'Check that the board sits flat without rocking; stick thin felt or rubber pads under corners if your table is polished.'
    ],
    safety: 'Wear a simple dust mask or wipe dust with a damp cloth after sanding MDF.',
    glue: 'Diluted Fevicol MR (sealer coat)',
    dryTime: '30 min',
    add: ['base_mdf'],
    remove: ['wb_kit', 'wb_cut_bundles', 'wb_stained_ics'],
    paint: [],
    overlay: [
      { from: [0, 0.2, 0], to: [34, 0.2, 0], label: '34.0 in (86.4 cm)' },
      { from: [34, 0.2, 0], to: [34, 0.2, 18], label: '18.0 in (45.7 cm)' }
    ],
    camera: { pos: [17, 22, -24], target: [17, 0, 9] },
    materialsUsed: [
      { mat: 'mdf_board', qty: '1 board (34 × 18 × 0.47 in)' },
      { mat: 'fevicol_mr', qty: '2 tbsp diluted' }
    ]
  },
  {
    id: 5,
    phase: 'Base',
    title: 'Mark Full 2-Inch Layout Grid & Zone Footprints',
    time: '25 min',
    instructions: [
      'Measure from the front-left corner (0, 0) and draw a light 2-inch (5.1 cm) reference grid across the board with pencil or chalk.',
      'Outline the exact footprints: Backdrop slot along z = 17.5 in (44.5 cm); Grotto footprint x = 5–21 in, z = 9–17 in; Stable front posts along z = 4.5 in (x = 6.5, 11.2, 15.8, 19.5 in); Terrace L1 x = 21–34 in, z = 9–18 in; Terrace L2 x = 26–34 in, z = 13–18 in; Sheep Pen x = 0.75–6 in, z = 1–6 in; Well center at (2.5, 12 in).',
      'Mark the two grotto locating-peg centers clearly at (9 in, 13 in) and (17 in, 13 in).'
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
      { from: [5, 0.2, 9], to: [21, 0.2, 9], label: 'Grotto 16 in (40.6 cm)' },
      { from: [6, 0.2, 4.5], to: [20, 0.2, 4.5], label: 'Stable 14 in (35.6 cm)' },
      { from: [0, 0.2, 17.5], to: [34, 0.2, 17.5], label: 'Backdrop slot z = 17.5"' }
    ],
    camera: { pos: [17, 26, -12], target: [17, 0, 9] },
    materialsUsed: [{ mat: 'mdf_board', qty: 'Marked board' }]
  },
  {
    id: 6,
    phase: 'Base',
    title: 'Paint Base Board Earth Brown',
    time: '25 min',
    instructions: [
      'Coat the entire top surface and all 4 visible edges of the MDF board with warm earth-brown acrylic (Burnt Umber mixed with a touch of Yellow Ochre).',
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
    title: 'Glue Backdrop Slot Rails & Grotto Locating Pegs',
    time: '20 min',
    instructions: [
      'Glue the front backdrop slot rail (12 + 12 + 10 in = 34 in / 86.4 cm) along z = 17.25 in using Fevicol SH (wood-to-MDF).',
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
      { mat: 'fevicol_sh', qty: 'Wood-to-MDF joints' }
    ]
  },

  // ======================== TERRAIN (8-11) ========================
  {
    id: 8,
    phase: 'Terrain',
    title: 'Cut & Glue Terrace Level 1 Thermocol Slab',
    time: '15 min',
    instructions: [
      'Cut a 13 × 8.2 in (33 × 20.8 cm) rectangle from 1-inch thermocol sheet (leaving z = 17.2–18 in clear at the back so the backdrop slot stays unobstructed!).',
      'Position it on the right rear corner covering x = 21–34 in, z = 9–17.2 in.',
      'Bond firmly to the painted MDF board using Fevicol MR or low-temperature hot glue.'
    ],
    tips: [
      'Use a brand-new sharp snap-off blade held at a shallow angle for clean thermocol cuts with minimal crumbs.'
    ],
    safety: 'NEVER use solvent-based adhesives (like Fevibond or superglue) on thermocol — they melt the foam instantly.',
    glue: 'Fevicol MR or Low-temp Hot Glue',
    dryTime: '15 min',
    add: ['terrain_l1'],
    remove: [],
    paint: [],
    overlay: [
      { from: [21, 1.1, 9], to: [34, 1.1, 9], label: 'Terrace L1: 13 in (33 cm) wide × 1 in high' }
    ],
    camera: { pos: [28, 12, -8], target: [27.5, 1, 13] },
    materialsUsed: [
      { mat: 'thermocol', qty: '1 slab (13 × 8.2 × 1 in)' },
      { mat: 'fevicol_mr', qty: 'Base bonding' }
    ]
  },
  {
    id: 9,
    phase: 'Terrain',
    title: 'Add Terrace Level 2 Upper Palm Plateau',
    time: '12 min',
    instructions: [
      'Cut an 8 × 4.2 in (20.3 × 10.7 cm) slab from 1-inch thermocol.',
      'Stack and bond it on the back-right corner atop Level 1, covering x = 26–34 in, z = 13–17.2 in, raising total height here to 2.0 in (5.1 cm).',
      'Use bamboo toothpicks pushed vertically through both slabs like dowels for extra shear strength.'
    ],
    tips: [
      'Keep the back edge clean at z = 17.2 in so the sunboard sky panels drop smoothly into the slot.'
    ],
    safety: 'Avoid pushing toothpicks all the way down into fingers underneath.',
    glue: 'Fevicol MR + toothpicks',
    dryTime: '15 min',
    add: ['terrain_l2'],
    remove: [],
    paint: [],
    overlay: [
      { from: [26, 2.1, 13], to: [34, 2.1, 13], label: 'Terrace L2: 8 × 4.2 in, +2 in (5.1 cm) high' }
    ],
    camera: { pos: [29, 11, -6], target: [29, 1.5, 14] },
    materialsUsed: [{ mat: 'thermocol', qty: '1 slab (8 × 4.2 × 1 in)' }]
  },
  {
    id: 10,
    phase: 'Terrain',
    title: 'Carve Stepped Limestone Cliffs & Two Path Steps',
    time: '25 min',
    instructions: [
      'With your craft knife held angled, shave irregular rock facets along the front (z = 9 in) and left (x = 21 in) edges of Terrace L1 and the front cliff of Terrace L2 (z = 13 in).',
      'Carve two small thermocol steps (0.45 in and 0.85 in high, ~2.2 in wide) tucked against the front-left corner of L1 around x = 21.2–23.6 in, z = 7.6–9.2 in.',
      'Lightly score horizontal strata lines into the cliff faces so they match Judean limestone.'
    ],
    tips: [
      'Keep a small vacuum or dustpan nearby — static thermocol beads stick everywhere unless brushed gently into a bag.'
    ],
    safety: 'Always slice away from your supporting hand when sculpting foam facets.',
    glue: 'Fevicol MR (for the 2 rock steps)',
    dryTime: '15 min',
    add: ['terrain_l1_carved', 'terrain_l2_carved', 'terrain_steps'],
    remove: ['terrain_l1', 'terrain_l2'],
    paint: [],
    overlay: [
      { from: [21.2, 0.9, 8.3], to: [23.6, 0.9, 8.3], label: '2 rock steps to L1' }
    ],
    camera: { pos: [26, 9, -6], target: [26, 1, 11] },
    materialsUsed: [{ mat: 'thermocol', qty: 'Offcuts for 2 steps' }]
  },
  {
    id: 11,
    phase: 'Terrain',
    title: 'Shape Shepherd Meadow Mound (Left Front)',
    time: '15 min',
    instructions: [
      'Cut a 4.5 × 4 in (11.4 × 10.2 cm) oval piece of 1-inch thermocol.',
      'Bevel and round the top gently down to a soft 0.75 in (1.9 cm) hillock, keeping a fairly flat crown so a shepherd idol stands steadily.',
      'Glue it at x = 0.5–5.0 in, z = 7.0–11.0 in just behind the future sheep pen and right beside the well.'
    ],
    tips: [
      'Test a standing 6.5 in shepherd idol on the rounded mound to be sure its base doesn’t wobble.'
    ],
    safety: 'Check knife blade lock before bevel-shaving curved edges.',
    glue: 'Fevicol MR',
    dryTime: '15 min',
    add: ['terrain_meadow'],
    remove: [],
    paint: [],
    overlay: [
      { from: [0.5, 0.8, 9], to: [5.0, 0.8, 9], label: 'Meadow mound 4.5 × 4 × 0.75 in' }
    ],
    camera: { pos: [4, 9, -5], target: [3, 0.5, 9] },
    materialsUsed: [{ mat: 'thermocol', qty: '1 oval (4.5 × 4 × 0.75 in)' }]
  },

  // ======================== GROTTO (12-17) ========================
  {
    id: 12,
    phase: 'Grotto',
    title: 'Stack 10 U-Shaped Thermocol Grotto Layers (h = 0–10 in)',
    time: '35 min',
    instructions: [
      'Cut 10 identical U-shaped rectangles from 1-inch thermocol: outer size 16 × 8 in (40.6 × 20.3 cm), with a central front-opening cavity 11 in wide × 6 in deep (27.9 × 15.2 cm). Step the top 3 layers inward slightly (~0.8 in per layer) at the shoulders to begin forming the cave arch.',
      'Important modular step: lay wax paper or cling film over the MDF base around the locating pegs (9, 13) and (17, 13) so the grotto does NOT glue permanently to the MDF!',
      'Press Layer 1 gently onto the locating pegs to imprint sockets underneath, then stack and glue Layers 1 through 10 together with Fevicol MR + toothpicks.'
    ],
    tips: [
      'Save the 11 × 6 in U-cutout blocks — you can slice them up for rocks or cap layers!',
      'Using locating pegs lets the entire grotto lift off intact for compact post-Christmas storage.'
    ],
    safety: 'Never glue Layer 1 directly to the MDF board if you want the crib to remain modular.',
    glue: 'Fevicol MR between foam layers + bamboo skewers',
    dryTime: '25 min',
    add: ['grotto_u_layers'],
    remove: [],
    paint: [],
    overlay: [
      { from: [5, 0, 9], to: [21, 0, 9], label: 'Grotto width 16 in (40.6 cm)' },
      { from: [7.5, 5, 9], to: [18.5, 5, 9], label: 'Cave mouth 11 in (27.9 cm)' },
      { from: [5, 0, 9], to: [5, 10, 9], label: '10 layers = 10 in (25.4 cm)' }
    ],
    camera: { pos: [13, 16, -20], target: [13, 5.5, 12] },
    materialsUsed: [{ mat: 'thermocol', qty: '10 U-layers (16 × 8 × 1 in)' }]
  },
  {
    id: 13,
    phase: 'Grotto',
    title: 'Stack 4 Solid Dome Cap Layers (h = 10–14 in)',
    time: '20 min',
    instructions: [
      'Cut 4 solid thermocol roof-cap slabs from your U-cutouts and fresh sheet, stepping down in size: 15.2 × 7.8 in, 13.6 × 7.2 in, 11.2 × 6.4 in, and top cap 7.4 × 5.0 in.',
      'Glue them sequentially atop Layer 10 so the total grotto height reaches 14.0 in (35.6 cm), leaving a flat 5 × 4 in crown ledge centered around (13 in, 12 in) for the kneeling angel.',
      'Ensure the front face around z = 9 in, h = 13 in stays upright enough to support the stable ledger beam later.'
    ],
    tips: [
      'Drive 3–4 long bamboo skewers vertically from the top cap down through several U-layers so the dome locks solid.'
    ],
    safety: 'Check total height with a ruler — keep top <= 14 in so the kneeling angel (4.5 in) stays well below the 24 in envelope.',
    glue: 'Fevicol MR + vertical bamboo skewers',
    dryTime: '20 min',
    add: ['grotto_cap_layers'],
    remove: [],
    paint: [],
    overlay: [
      { from: [21.2, 0, 12], to: [21.2, 14, 12], label: 'Total Grotto Height 14.0 in (35.6 cm)' },
      { from: [10, 14.2, 12], to: [16, 14.2, 12], label: 'Flat Angel Ledge (h=14")' }
    ],
    camera: { pos: [13, 18, -10], target: [13, 8, 13] },
    materialsUsed: [{ mat: 'thermocol', qty: '4 solid cap layers (from cutouts + sheet)' }]
  },
  {
    id: 14,
    phase: 'Grotto',
    title: 'Sculpt Cave Archway, Rock Facets & Rear Wire Channel',
    time: '45 min',
    instructions: [
      'Carve away the stepped corners inside the cave opening into a smooth natural limestone arch 11 in wide × 10 in high (27.9 × 25.4 cm), and hollow rough rocky pockets inside the vault.',
      'Shape the outer flanks and dome slopes into craggy rock ledges, preserving the flat top angel ledge at (13 in, h = 14 in, z = 12 in) and a firm contact strip at (z = 9 in, h = 13 in) for the stable ledger beam.',
      'Using an old screwdriver heated gently over a candle flame, melt a clean ½-inch deep vertical wire channel down the back wall of the grotto (centered around x = 13 in, z = 16.8 in) for hiding LED wires.'
    ],
    tips: [
      'Glue small wedge-shaped thermocol offcuts around the arch mouth shoulders to build dramatic overhanging rock boulders.'
    ],
    safety: 'Melt wire channels ONLY in a well-ventilated area (open window/balcony) — melting EPS foam gives off fumes.',
    glue: 'Fevicol MR for shoulder rock boulders',
    dryTime: '20 min',
    add: ['grotto_carved'],
    remove: ['grotto_u_layers', 'grotto_cap_layers'],
    paint: [],
    overlay: [
      { from: [7.5, 0.2, 9], to: [18.5, 0.2, 9], label: 'Arched Mouth 11 in W × 10 in H' },
      { from: [13, 0.2, 17], to: [13, 12.5, 17], label: 'Melted Rear Wire Channel' }
    ],
    camera: { pos: [13, 12, -11], target: [13, 6.5, 12] },
    materialsUsed: [{ mat: 'thermocol', qty: 'Offcut boulders' }]
  },
  {
    id: 15,
    phase: 'Grotto',
    title: 'Apply Papier-Mâché & Wall Putty Stone Skin',
    time: '50 min (plus overnight dry)',
    instructions: [
      'Tear newspaper into 1–2 inch strips and apply 2 overlapping coats over the carved grotto, terrace cliffs, rock steps, and meadow mound using Fevicol MR diluted 1:1 with water. Let dry ~2 hours.',
      'Mix acrylic wall putty (with a pinch of Plaster of Paris for quick grip) to a thick peanut-butter paste. Stipple a 1–2 mm skin over all papier-mâché rock surfaces using a putty knife or stiff bristle brush.',
      'While still tacky, drag a fork or stick horizontally to etch natural stratified limestone cracks and crevices.'
    ],
    tips: [
      'The papier-mâché + putty shell makes the thermocol rock hard as plaster, eliminates foam bead texture, and protects it from paints!'
    ],
    safety: 'Rinse putty tools in a bucket of water (never pour thick putty/POP slurry down household sink drains).',
    glue: 'Fevicol MR (papier-mâché) + Wall Putty/POP skin',
    dryTime: '4–8 hours (overnight best)',
    add: [],
    remove: [],
    paint: [
      { group: 'grotto_carved', stage: 15 },
      { group: 'terrain_l1_carved', stage: 15 },
      { group: 'terrain_l2_carved', stage: 15 },
      { group: 'terrain_steps', stage: 15 },
      { group: 'terrain_meadow', stage: 15 }
    ],
    overlay: [
      { from: [13, 14, 12], to: [13, 14, 12], label: 'Putty textured shell (2 mm)' }
    ],
    camera: { pos: [15, 13, -12], target: [15, 6, 12] },
    materialsUsed: [
      { mat: 'newspaper', qty: '3–4 sheets torn strips' },
      { mat: 'wall_putty', qty: '~400 g + 100 g POP' },
      { mat: 'fevicol_mr', qty: '100 g diluted' }
    ]
  },
  {
    id: 16,
    phase: 'Grotto',
    title: 'Paint Limestone Base Coat & Dark Crevice Wash',
    time: '35 min',
    instructions: [
      'Seal and base-coat the dried grotto, terrace cliffs, and steps with a warm rocky stone mix: Yellow Ochre + Burnt Umber + touch of White + touch of Black (warm dark taupey-limestone).',
      'Once dry (20 min), flood crevices and inner cave walls with a watery dark wash (Black + Burnt Umber, 1:5 with water) and dab excess off raised ridges with a damp cloth.'
    ],
    tips: [
      'Paint the interior cave ceiling slightly darker than the outside rock so the warm LEDs create dramatic chiaroscuro depth later.'
    ],
    safety: 'Even though putty seals the thermocol, still NEVER use aerosol spray cans — always use water-based acrylics.',
    glue: 'None (acrylic base + wash)',
    dryTime: '30 min',
    add: [],
    remove: [],
    paint: [
      { group: 'grotto_carved', stage: 16 },
      { group: 'terrain_l1_carved', stage: 16 },
      { group: 'terrain_l2_carved', stage: 16 },
      { group: 'terrain_steps', stage: 16 }
    ],
    overlay: [],
    camera: { pos: [14, 12, -12], target: [14, 6, 12] },
    materialsUsed: [
      { mat: 'acrylic_paints', qty: 'Yellow Ochre, Burnt Umber, Black, White' }
    ]
  },
  {
    id: 17,
    phase: 'Grotto',
    title: 'Dry-Brush Cream Highlights on Grotto & Terraces',
    time: '25 min',
    instructions: [
      'Mix a pale warm limestone cream (White + Yellow Ochre + hint of Raw Sienna). Load a dry, stiff old brush, then wipe 90% of the paint off onto paper towel.',
      'Lightly flick the almost-dry brush horizontally across rock ridges, cave mouth edges, terrace cliffs, and stone steps so raised textures pop vividly.',
      'Paint the shepherd meadow mound earth brown so it is ready for moss in Step 41.'
    ],
    tips: [
      'Two super-light dry-brush passes look infinitely more realistic than one heavy streaky pass.'
    ],
    safety: 'Keep dry-brushed paint off the MDF base if possible, or touch up edges later.',
    glue: 'None (dry-brush finish)',
    dryTime: '20 min',
    add: [],
    remove: [],
    paint: [
      { group: 'grotto_carved', stage: 17 },
      { group: 'terrain_l1_carved', stage: 17 },
      { group: 'terrain_l2_carved', stage: 17 },
      { group: 'terrain_steps', stage: 17 },
      { group: 'terrain_meadow', stage: 17 }
    ],
    overlay: [],
    camera: { pos: [17, 13, -13], target: [17, 6, 12] },
    materialsUsed: [{ mat: 'acrylic_paints', qty: 'White + Raw Sienna highlights' }]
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
    title: 'Add Mount-Board Judean Hills Relief Layer',
    time: '25 min',
    instructions: [
      'Cut two undulating hill silhouettes from black/dark mount board spanning 33.6 in across and rising 4.2 to 7.9 in high.',
      'Paint them smoky twilight purple-brown (#3b2c40) so they recede naturally into the distance.',
      'Glue 0.4 in (1 cm) thick small thermocol or sunboard spacer blocks behind the hills and mount them 0.4 in forward of the sky panels (at z ≈ 17.1 in).'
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
      { mat: 'mount_board', qty: '1 sheet' },
      { mat: 'hot_glue', qty: '2 sticks' }
    ]
  },
  {
    id: 21,
    phase: 'Backdrop',
    title: 'Build Forced-Perspective Bethlehem Town Skyline',
    time: '35 min',
    instructions: [
      'From mount board or cardstock, fold/assemble 7 tiny flat-roofed box houses (1.2–1.9 in wide, 3.0–4.8 in tall, 0.45 in deep) with thin parapet roof rims.',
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
      { mat: 'mount_board', qty: '1 sheet' },
      { mat: 'butter_paper', qty: 'Window backing scraps' }
    ]
  },
  {
    id: 22,
    phase: 'Backdrop',
    title: 'Craft & Mount the Star of Bethlehem',
    time: '20 min',
    instructions: [
      'Cut a dramatic 4-point star from heavy mount board or double cardstock: 4 in (10.2 cm) horizontal span with an elongated 3.6 in lower comet ray pointing straight down toward the grotto.',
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
      { mat: 'mount_board', qty: 'Scraps + gold acrylic/foil' }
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
    safety: 'If choosing the modular lift-off stable option, rest posts on tiny pin holes or a removable sill rather than permanently flooding the MDF with Fevicol.',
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
      'Seat it horizontally across the upper front rock face of the grotto at h = 13.0 in, z = 9.0 in (x = 6.0–20.0 in). Notch or hot-glue two small wooden support cleats into the rock face underneath.',
      'Glue the two 4.5 in (11.4 cm) side tie beams horizontally at h = 10.6 in from the outer front posts (x = 6.5 and 19.5 in) back to the grotto wall (z = 9.0 in).'
    ],
    tips: [
      'Resting the ledger on rock cleats (rather than gluing permanently into the cave) lets the entire stable frame lift off from the grotto for storage!'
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
      'Hot-glue this ridge cap along the upper junction (x = 5.6–20.4 in, z = 9.0 in, h = 13.7 in) where roof meets limestone grotto.',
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
      'Clad the outside with 3 staggered courses of small flat pebbles or carved putty/thermocol stones painted like limestone.',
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
      'Take two ~11.5 in square stick cores (or slightly heat-bent/spliced pieces) and glue sturdy base tabs so they stand upright on Terrace L2 (h = 2.0 in) at (30.2 in, 13.8 in) and (27.2 in, 14.2 in), well clear of the sky panels.',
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
      { from: [32, 2.0, 15.5], to: [32, 13.5, 15.5], label: 'Palm #1 (~11.5" above L2)' },
      { from: [28.5, 2.0, 16], to: [28.5, 12.2, 16], label: 'Palm #2' }
    ],
    camera: { pos: [26, 15, -3], target: [30, 8, 15.5] },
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
    title: 'Route Rear Wire Channels & String A (Grotto Warm Glow)',
    time: '25 min',
    instructions: [
      'Switch to Night Preview! Feed copper-wire LED String A (2 m, warm white) up through the vertical melted groove at the back of the grotto and tack tiny bends along the inner cave ceiling arch (hidden behind the front rock lip).',
      'Lead the tail cable down the back channel and neatly along the base slot channel (z = 17.25 in) toward the back-right power corner.',
      'Plug String A into your 5 V USB adapter to confirm warm ambient glow washes downward inside the grotto without bare bulbs glaring at viewers.'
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
      { from: [8.2, 3.5, 9.7], to: [17.8, 3.5, 9.7], label: 'String A tucked inside cave arch' }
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
      'Tuck the lower half of String C behind the Bethlehem town boxes (z ≈ 17.05 in) so warm light glows through the butter-paper windows and washes the distant Judean hills.',
      'Route the final 3 LEDs up behind the backdrop seam and poke them cleanly through the 3 pinholes in the Star of Bethlehem.',
      'Connect Strings A, B, and C into a compact 4-port 5 V USB hub tucked invisibly behind the right backdrop corner at (33.1 in, 17.65 in), routing one single USB cable neatly off the back-right toward your wall socket.'
    ],
    tips: [
      'Leave enough slack on String A’s plug so you can unplug and lift the modular grotto out easily after Christmas!'
    ],
    safety: 'Use a certified 5 V 2 A phone charger adapter; never pinch the USB cable tightly under the MDF board.',
    glue: 'Hot glue + Velcro strip for hub',
    dryTime: '5 min',
    add: ['light_c_hub'],
    remove: [],
    paint: [{ group: 'backdrop_star', stage: 39 }],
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
      'Glue small clusters of river pebbles into the junctions where limestone cliffs meet the earth base and around the well footing.',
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
    title: 'Position Ox & Donkey Inside the Cave Vault',
    time: '5 min',
    instructions: [
      'Place the Ox (5.2 in long × 3.5 in tall) on the left cave floor at (9.6 in, 11.4 in), gazing gently toward the manger.',
      'Place the Donkey (4.8 in long × 4.4 in tall) on the right cave floor at (16.4 in, 11.4 in), also angled toward Baby Jesus.',
      'Check that String A’s warm ceiling light illuminates both animals naturally from above without casting harsh shadows over Mary or Joseph.'
    ],
    tips: [
      'Setting the ox and donkey inside the cave gives real depth compared to crowding them at the front fence.'
    ],
    safety: 'Avoid bumping the copper ceiling LED wire when placing taller animal ears inside the cave.',
    glue: 'None (free-standing)',
    dryTime: '0 min',
    add: ['idol_stable_animals'],
    remove: [],
    paint: [],
    overlay: [
      { from: [9.6, 3.6, 11.4], to: [16.4, 4.5, 11.4], label: 'Ox & Donkey inside cave (z = 11.4")' }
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
    title: 'Place Kneeling Grotto Angel & Suspend Gloria Angel',
    time: '15 min',
    instructions: [
      'Seat the kneeling angel (4.5 in tall) on the flat limestone crown atop the grotto at (13 in, h = 14 in, z = 12 in), reaching h = 18.5 in.',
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
      'Dim the room lights, switch on the 5 V USB adapter, and step back to admire your complete Bethlehem Grotto-Stable Crib — warm limestone, thatched shelter, starry skyline, and glowing lantern!',
      'Envelope Check: 34.0 in (W) × 18.0 in (D) × 22.0 in (Max H) — fits your table and clears wall frames cleanly.',
      'Post-Christmas Modular Storage: (1) Pack idols in bubble wrap; (2) Unplug String A & lift the sculpted Grotto straight up off its two locating pegs; (3) Lift the Stable frame+roof module off its rock cleats; (4) Slide the two Sunboard Backdrop panels flat out of the slot rails!'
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
