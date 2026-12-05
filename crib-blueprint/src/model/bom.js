import { STOCK, fmt } from './units.js';

/**
 * First-Fit-Decreasing 1D bin packing for square craft sticks (12 in stock, 0.06 in saw kerf).
 */
export function packSquareSticks(cuts, stockLen = STOCK.sq6.len, kerf = STOCK.sq6.kerf) {
  const pieces = [];
  for (const c of cuts) {
    for (let i = 0; i < c.qty; i++) {
      pieces.push(c.length);
    }
  }
  pieces.sort((a, b) => b - a);

  const bins = []; // remaining usable length per stick
  for (const len of pieces) {
    let placed = false;
    for (let i = 0; i < bins.length; i++) {
      const rem = bins[i];
      if (rem >= len - 1e-6) {
        bins[i] = Math.max(0, rem - len - kerf);
        placed = true;
        break;
      }
    }
    if (!placed) {
      bins.push(Math.max(0, stockLen - len - kerf));
    }
  }

  return {
    totalPieces: pieces.length,
    totalLinearInches: Number(pieces.reduce((s, v) => s + v, 0).toFixed(2)),
    exactSticksNeeded: bins.length,
    sticksWithSpare: Math.ceil(bins.length * 1.15),
    bins
  };
}

export function computeBOM(parts, steps) {
  const sq6Cuts = [];
  const icsCuts = [];
  const cutTable = [];

  for (const p of parts) {
    if (!p.cut) continue;
    const entry = {
      partId: p.id,
      label: p.label,
      step: p.step,
      stock: p.cut.stock,
      length: p.cut.length,
      qty: p.cut.qty,
      use: p.cut.use,
      lengthText: fmt(p.cut.length)
    };
    cutTable.push(entry);
    if (p.cut.stock === 'sq6') sq6Cuts.push(entry);
    else if (p.cut.stock === 'ics') icsCuts.push(entry);
  }

  // Merge identical (stock, length, step, use) rows cleanly for the cut-list display
  const mergedCutsMap = new Map();
  for (const row of cutTable) {
    const k = `${row.stock}_${row.length}_${row.step}_${row.use}`;
    if (mergedCutsMap.has(k)) {
      mergedCutsMap.get(k).qty += row.qty;
    } else {
      mergedCutsMap.set(k, { ...row });
    }
  }
  const mergedCutList = Array.from(mergedCutsMap.values()).sort((a, b) => {
    if (a.stock !== b.stock) return a.stock.localeCompare(b.stock);
    return a.step - b.step || b.length - a.length;
  });

  const sq6Packing = packSquareSticks(sq6Cuts);
  const exactIcsCount = icsCuts.reduce((sum, c) => sum + c.qty, 0);
  const icsWithSpare = Math.ceil(exactIcsCount * 1.15);
  const icsToBuy = Math.ceil(icsWithSpare / 50) * 50;
  const icsPacks50 = icsToBuy / 50;

  // Map material IDs -> array of step IDs where used
  const matStepMap = new Map();
  for (const st of steps) {
    for (const m of st.materialsUsed || []) {
      if (!matStepMap.has(m.mat)) matStepMap.set(m.mat, new Set());
      matStepMap.get(m.mat).add(st.id);
    }
  }

  const catalog = [
    // Structure & Timber
    {
      id: 'mdf_board',
      category: 'Structure & Timber',
      name: '12 mm MDF Base Board',
      spec: '34 × 18 × 0.47 in (86.4 × 45.7 × 1.2 cm), pre-cut',
      qty: 1,
      unit: 'board',
      minPrice: 350,
      maxPrice: 450,
      shop: 'Plywood / Timber Shop',
      notes: 'Ask the plywood shop to machine-cut exact 34 × 18 in edges.'
    },
    {
      id: 'sq6_sticks',
      category: 'Structure & Timber',
      name: 'Square Pine / Balsa Craft Sticks (6 mm)',
      spec: `0.25 × 0.25 × 12 in (${sq6Packing.exactSticksNeeded} packed + 15% spare)`,
      qty: sq6Packing.sticksWithSpare,
      unit: 'sticks',
      minPrice: sq6Packing.sticksWithSpare * 8,
      maxPrice: sq6Packing.sticksWithSpare * 12,
      shop: 'Craft Shop',
      notes: `Computed from ${sq6Packing.totalPieces} cuts (${sq6Packing.totalLinearInches} in total) using bin packing.`
    },
    {
      id: 'ics_sticks',
      category: 'Structure & Timber',
      name: 'Standard Ice-Cream Sticks',
      spec: `4.5 × 0.4 × 0.08 in (${exactIcsCount} exact + 15% spare = ${icsWithSpare})`,
      qty: icsToBuy,
      unit: `sticks (${icsPacks50} × 50-packs)`,
      minPrice: icsPacks50 * 40,
      maxPrice: icsPacks50 * 50,
      shop: 'Craft / Stationery Shop',
      notes: 'Buy an extra 50-pack if you want spare paint stirrers and tamping paddles.'
    },
    {
      id: 'twigs',
      category: 'Structure & Timber',
      name: 'Natural Dry Tree Twigs',
      spec: '3–6 mm diameter dry branches',
      qty: 15,
      unit: 'twigs',
      minPrice: 0,
      maxPrice: 0,
      shop: 'Free / Garden',
      notes: 'Sun-dry and brush clean before gluing to eaves and firewood bundle.'
    },

    // Rock, Foam & Terrain
    {
      id: 'thermocol',
      category: 'Rock, Foam & Terrain',
      name: 'Thermocol (EPS) Sheets — 1 inch thick',
      spec: 'Standard 1 m × 0.5 m × 25 mm (1 in) high-density sheets',
      qty: 6,
      unit: 'sheets',
      minPrice: 360,
      maxPrice: 540,
      shop: 'Stationery / Packaging Shop',
      notes: 'Used for 14 grotto layers, Terraces L1/L2, steps & meadow mound.'
    },
    {
      id: 'wall_putty',
      category: 'Rock, Foam & Terrain',
      name: 'White Acrylic Wall Putty',
      spec: 'Birla White / Asian Paints 1 kg pouch',
      qty: 1,
      unit: 'kg pack',
      minPrice: 80,
      maxPrice: 95,
      shop: 'Hardware / Paint Shop',
      notes: 'Creates hard stone crust over papier-mâché.'
    },
    {
      id: 'pop',
      category: 'Rock, Foam & Terrain',
      name: 'Plaster of Paris (POP)',
      spec: '1 kg bag (used ~150 g mixed into putty for rock grit)',
      qty: 1,
      unit: 'kg pack',
      minPrice: 45,
      maxPrice: 60,
      shop: 'Hardware / Craft Shop',
      notes: 'Speeds up putty skin set and sharpens carved limestone edges.'
    },
    {
      id: 'newspaper',
      category: 'Rock, Foam & Terrain',
      name: 'Old Newspaper (Papier-Mâché)',
      spec: '4–5 full double sheets torn into 1–2 in strips',
      qty: 5,
      unit: 'sheets',
      minPrice: 0,
      maxPrice: 0,
      shop: 'Free / Home',
      notes: 'Protects thermocol from paint solvents and binds foam layers.'
    },
    {
      id: 'cardboard_tube',
      category: 'Rock, Foam & Terrain',
      name: 'Rigid Cardboard Tube Core',
      spec: 'Ø2.5 in × 2.5 in cut section (foil/cling roll)',
      qty: 1,
      unit: 'tube',
      minPrice: 0,
      maxPrice: 20,
      shop: 'Free / Home Kitchen',
      notes: 'Inner structural drum for the Bethlehem stone well.'
    },

    // Backdrop & Foliage
    {
      id: 'sunboard',
      category: 'Backdrop & Foliage',
      name: '5 mm Sunboard (Foam Core) Sheets',
      spec: '20 × 30 in sheets (cut to twin 17 × 22 in sky panels)',
      qty: 2,
      unit: 'sheets',
      minPrice: 160,
      maxPrice: 240,
      shop: 'Stationery / Signage Shop',
      notes: 'Stiff, lightweight and modular for slot insertion.'
    },
    {
      id: 'mount_board',
      category: 'Backdrop & Foliage',
      name: 'Black / Dark Mount Board',
      spec: '20 × 30 in sheets (hills, Bethlehem skyline, Star)',
      qty: 2,
      unit: 'sheets',
      minPrice: 70,
      maxPrice: 90,
      shop: 'Stationery / Craft Shop',
      notes: 'Easy to fold crisp flat-roofed Bethlehem house boxes.'
    },
    {
      id: 'green_cardstock',
      category: 'Backdrop & Foliage',
      name: 'Deep Green Thick Pastel / Cardstock',
      spec: 'A4 / A3 thick craft paper (180–240 gsm)',
      qty: 2,
      unit: 'sheets',
      minPrice: 20,
      maxPrice: 30,
      shop: 'Stationery Shop',
      notes: 'Cut and fringed into 14 drooping palm tree fronds.'
    },
    {
      id: 'butter_paper',
      category: 'Backdrop & Foliage',
      name: 'Translucent Butter / Tracing Paper',
      spec: 'A4 sheets (lantern shade & town skyline windows)',
      qty: 2,
      unit: 'sheets',
      minPrice: 15,
      maxPrice: 25,
      shop: 'Stationery Shop',
      notes: 'Diffuses warm LED glow just like oiled parchment.'
    },

    // Paints & Surface Finish
    {
      id: 'acrylic_paints',
      category: 'Paints & Surface Finish',
      name: 'Acrylic Craft Paint Set (9 × 15 ml)',
      spec: 'Burnt Umber, Raw Sienna, Yellow Ochre, White, Black, Indigo, Prussian Blue, Sap Green, Gold',
      qty: 9,
      unit: 'bottles (15 ml)',
      minPrice: 320,
      maxPrice: 400,
      shop: 'Craft / Stationery Shop',
      notes: 'Fevicryl / Camel acrylic colours (water-based, thermocol safe).'
    },
    {
      id: 'brushes',
      category: 'Paints & Surface Finish',
      name: 'Synthetic Brush Pack + Stiff Dry-Brush',
      spec: 'Flat 1 in, Flat #6, Round #2, plus old stiff bristle brush',
      qty: 1,
      unit: 'set (4–5 brushes)',
      minPrice: 120,
      maxPrice: 180,
      shop: 'Craft / Stationery Shop',
      notes: 'Keep one flat brush strictly dry for limestone highlights.'
    },

    // Adhesives & Hardware
    {
      id: 'glue_gun',
      category: 'Adhesives & Hardware',
      name: 'Electric Hot Glue Gun (20–40 W)',
      spec: 'Standard 7 mm or 11 mm trigger gun',
      qty: 1,
      unit: 'tool',
      minPrice: 220,
      maxPrice: 280,
      shop: 'Craft / Hardware Shop',
      notes: 'Skip buying if you already own a working hot glue gun.'
    },
    {
      id: 'hot_glue',
      category: 'Adhesives & Hardware',
      name: 'Hot Melt Glue Sticks',
      spec: '7 mm or 11 mm clear glue sticks matching your gun',
      qty: 30,
      unit: 'sticks',
      minPrice: 120,
      maxPrice: 180,
      shop: 'Craft / Hardware Shop',
      notes: 'Used for thatch rows, tacking joints, wire channels & rocks.'
    },
    {
      id: 'fevicol_mr',
      category: 'Adhesives & Hardware',
      name: 'Fevicol MR (White Craft PVA)',
      spec: '200 g squeeze bottle',
      qty: 1,
      unit: 'bottle (200 g)',
      minPrice: 85,
      maxPrice: 100,
      shop: 'Stationery / Craft Shop',
      notes: '100% safe for thermocol, papier-mâché, sand & moss.'
    },
    {
      id: 'fevicol_sh',
      category: 'Adhesives & Hardware',
      name: 'Fevicol SH (Synthetic Wood Resin)',
      spec: '250 g tub/bottle',
      qty: 1,
      unit: 'pack (250 g)',
      minPrice: 110,
      maxPrice: 135,
      shop: 'Hardware / Plywood Shop',
      notes: 'Superior permanent structural bond for laminated timber beams & MDF.'
    },
    {
      id: 'masking_tape',
      category: 'Adhesives & Hardware',
      name: 'Paper Masking Tape (1 in)',
      spec: '18–25 mm × 20 m roll',
      qty: 1,
      unit: 'roll',
      minPrice: 30,
      maxPrice: 45,
      shop: 'Hardware / Stationery',
      notes: 'For temporary clamping, layout flags & backdrop seam.'
    },
    {
      id: 'fishing_line',
      category: 'Adhesives & Hardware',
      name: 'Clear Nylon Fishing Line (0.5 mm)',
      spec: '10 m spool',
      qty: 1,
      unit: 'spool',
      minPrice: 25,
      maxPrice: 40,
      shop: 'Hardware / Fishing Shop',
      notes: 'Suspends the Gloria Angel invisibly from backdrop top.'
    },
    {
      id: 'blu_tack',
      category: 'Adhesives & Hardware',
      name: 'Reusable Mounting Putty (Blu-Tack)',
      spec: '50 g strip pack',
      qty: 1,
      unit: 'pack',
      minPrice: 50,
      maxPrice: 70,
      shop: 'Stationery Shop',
      notes: 'Holds idols & USB hub securely yet remains 100% removable.'
    },
    {
      id: 'sandpaper',
      category: 'Adhesives & Hardware',
      name: 'Sandpaper Sheets (120 & 220 Grit)',
      spec: '1 sheet coarse (120), 1 sheet fine (220)',
      qty: 2,
      unit: 'sheets',
      minPrice: 20,
      maxPrice: 30,
      shop: 'Hardware Shop',
      notes: 'Smooths MDF edges and squared stick cuts.'
    },
    {
      id: 'bamboo_skewers',
      category: 'Adhesives & Hardware',
      name: 'Bamboo Skewers / Toothpicks',
      spec: 'Pack of 50 wooden skewers (3 mm)',
      qty: 1,
      unit: 'pack',
      minPrice: 25,
      maxPrice: 35,
      shop: 'Grocery / Craft Shop',
      notes: 'Internal pins locking stacked thermocol dome layers.'
    },

    // Natural & Scenic Decor
    {
      id: 'jute_rope',
      category: 'Natural & Scenic Decor',
      name: 'Natural Jute Twine / Rope (2–3 mm)',
      spec: '10 m spool',
      qty: 1,
      unit: 'spool (10 m)',
      minPrice: 50,
      maxPrice: 70,
      shop: 'Craft / Hardware Shop',
      notes: 'Palm trunks, ridge lashing, well windlass & lantern cord.'
    },
    {
      id: 'moss',
      category: 'Natural & Scenic Decor',
      name: 'Artificial Diorama Moss / Green Sawdust',
      spec: '100 g mixed olive-green flock/moss bag',
      qty: 1,
      unit: 'pack (100 g)',
      minPrice: 70,
      maxPrice: 100,
      shop: 'Craft / Aquarium Shop',
      notes: 'Meadow mound, pen pasture & limestone terrace pockets.'
    },
    {
      id: 'pebbles',
      category: 'Natural & Scenic Decor',
      name: 'Small Natural River Pebbles (5–15 mm)',
      spec: '500 g bag unpolished natural tones',
      qty: 1,
      unit: 'bag (500 g)',
      minPrice: 40,
      maxPrice: 60,
      shop: 'Aquarium / Nursery / Craft',
      notes: 'Well stone cladding, sand path border & cliff bases.'
    },
    {
      id: 'dry_grass',
      category: 'Natural & Scenic Decor',
      name: 'Clean Dry Grass / Golden Hay',
      spec: '~200 g dry golden straw',
      qty: 1,
      unit: 'bundle (~200 g)',
      minPrice: 0,
      maxPrice: 20,
      shop: 'Free / Garden / Pet Shop',
      notes: '4-course roof thatch, ridge bundle, manger bed & stable floor.'
    },
    {
      id: 'sand',
      category: 'Natural & Scenic Decor',
      name: 'Fine Sieved River / Construction Sand',
      spec: '500 g dry sand sifted through tea strainer',
      qty: 1,
      unit: 'jar (500 g)',
      minPrice: 0,
      maxPrice: 0,
      shop: 'Free / Local Hardware',
      notes: 'Rinse and sun-dry thoroughly before gluing along path.'
    },

    // 5V USB Lighting
    {
      id: 'usb_leds',
      category: '5V USB Lighting',
      name: 'Warm-White Copper-Wire USB LED Strings',
      spec: '3 × 2 m (20 LED each), 5 V USB plug, warm 2700K',
      qty: 3,
      unit: 'strings (2 m each)',
      minPrice: 300,
      maxPrice: 420,
      shop: 'Electrical / Craft / Online',
      notes: 'String A: Grotto arch; String B: Eaves; String C: Skyline + Star.'
    },
    {
      id: 'led_tealight',
      category: '5V USB Lighting',
      name: 'Warm-White LED Tealight Candle',
      spec: 'Miniature flickering or steady warm LED',
      qty: 1,
      unit: 'piece',
      minPrice: 30,
      maxPrice: 50,
      shop: 'Craft / Gift Shop',
      notes: 'Slips inside the hanging butter-paper lantern.'
    },
    {
      id: 'usb_hub',
      category: '5V USB Lighting',
      name: '4-Port USB Splitter + 5V 2A Wall Adapter',
      spec: 'Passive 4-port USB-A hub + standard 5V phone charger',
      qty: 1,
      unit: 'set',
      minPrice: 320,
      maxPrice: 420,
      shop: 'Mobile / Electrical Shop',
      notes: 'Powers all 3 copper LED strings safely from one right-side socket.'
    }
  ];

  // Attach step links
  for (const item of catalog) {
    const stepSet = matStepMap.get(item.id) || new Set();
    // Also include cut-list steps for sq6/ics
    if (item.id === 'sq6_sticks') {
      sq6Cuts.forEach((c) => stepSet.add(c.step));
    }
    if (item.id === 'ics_sticks') {
      icsCuts.forEach((c) => stepSet.add(c.step));
    }
    item.steps = Array.from(stepSet).sort((a, b) => a - b);
  }

  const tools = [
    { name: 'Hot Glue Gun + Ceramic Rest Tile', desc: 'Fast structural tacking, thatch rows, wire channels & stone beads.' },
    { name: 'Snap-Off Utility Craft Knife + Extra Blades', desc: 'Clean thermocol carving, sunboard & mount-board cutting.' },
    { name: 'Steel Ruler (12 in & 24 in) + Cutting Mat', desc: 'Accurate layout grid & straight-edge knife scoring.' },
    { name: 'Junior Hacksaw', desc: 'Square, splinter-free cuts on 6 mm sticks & cardboard well drum.' },
    { name: 'Old Flat Screwdriver + Candle', desc: 'Heated tip melts neat hidden wire channels in back of thermocol grotto.' },
    { name: 'Scissors (Craft + Heavy)', desc: 'Trimming thatch bundles, butter paper, cardstock palm fronds & twine.' },
    { name: 'Clothespins / Binder Clips (6–8)', desc: 'Clamping laminated doubled posts and 14 in spliced beams while Fevicol SH dries.' },
    { name: 'Putty Knife / Old Spoon + Mixing Bowl', desc: 'Mixing and stippling wall putty + POP stone skin.' },
    { name: 'Kitchen Tea Strainer', desc: 'Sifting fine desert sand to true miniature scale.' }
  ];

  const totalMin = catalog.reduce((s, x) => s + x.minPrice, 0);
  const totalMax = catalog.reduce((s, x) => s + x.maxPrice, 0);

  return {
    catalog,
    cutList: mergedCutList,
    sq6Packing,
    exactIcsCount,
    icsWithSpare,
    icsToBuy,
    totalMin,
    totalMax,
    tools,
    totalGlueSticks: catalog.find((x) => x.id === 'hot_glue')?.qty || 30,
    priceDisclaimer: 'Estimated Indian craft/hardware shop prices (Dec 2026); varies by city and items already at home.'
  };
}
