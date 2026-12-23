/* Segment 6: Larders of Ill Omen (K61–K72). Coordinates are 5-ft squares. */
(function (global) {
  const maps = {
    K61: {
      id: 'K61',
      name: 'Elevator Trap',
      segment: 6,
      cols: 8,
      rows: 10,
      floor: 'masonry',
      regions: [
        { x: 3, y: 2, w: 2, h: 6, floor: 'flagstone' },
        { x: 3, y: 4, w: 2, h: 2, floor: 'stone' },
      ],
      walls: [
        { x: 2.55, y: 1.55, w: 2.9, h: 0.45 },
        { x: 2.55, y: 8, w: 0.7, h: 0.45 },
        { x: 4.75, y: 8, w: 0.7, h: 0.45 },
        { x: 2.55, y: 1.55, w: 0.45, h: 6.9 },
        { x: 5, y: 1.55, w: 0.45, h: 6.9 },
      ],
      doors: [
        { x: 3.35, y: 1.52, w: 1.3, h: 0.28, facing: 'north' },
      ],
      spirals: [
        { cx: 4, cy: 8.55, rOuter: 1.05, rInner: 0.36, steps: 12 },
      ],
      cobwebs: [
        { x: 3.25, y: 8.15, r: 0.7 },
        { x: 4.75, y: 8.85, r: 0.65 },
      ],
      floorSeams: [
        { x: 3.05, y: 4.05, w: 1.9, h: 1.9 },
      ],
      mists: [{ x: 4, y: 5, rx: 1.4, ry: 2.4, opacity: 0.28 }],
      playerNotes: [
        { x: 4, y: 3.15, text: 'Dusty hall' },
        { x: 4, y: 5, text: 'Floor seams' },
        { x: 4, y: 8.55, text: 'Webbed stair' },
      ],
      exits: [
        { x: 4, y: 0.85, text: '→ K62' },
        { x: 4, y: 9.45, text: '↓ Stair' },
      ],
      secretTrapdoors: [{ x: 3.55, y: 4.55, w: 0.9, h: 0.9 }],
      dmBadges: [
        { x: 1.25, y: 1.05, text: 'Elevator Trap (>=400 lb or K31 lever)', wrap: 16 },
        { x: 6.75, y: 1.05, text: 'Sleep Gas (DC 15 Con)', wrap: 14 },
        { x: 1.25, y: 9.15, text: 'Rises 170 ft → K47 (DC 15 Dex or 8d10)', wrap: 16 },
        { x: 6.75, y: 9.15, text: 'Ceiling Secret Hatch (DC 10 Percep)', wrap: 14 },
      ],
    },

    K62: {
      id: 'K62',
      name: "Servants' Hall",
      segment: 6,
      cols: 10,
      rows: 8,
      floor: 'flagstone',
      regions: [
        { x: 1, y: 1.5, w: 8, h: 5, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 1.05, w: 3.15, h: 0.45 },
        { x: 5.15, y: 1.05, w: 1.55, h: 0.45 },
        { x: 7.85, y: 1.05, w: 1.6, h: 0.45 },
        { x: 0.55, y: 6.5, w: 3.35, h: 0.45 },
        { x: 5.15, y: 6.5, w: 4.3, h: 0.45 },
        { x: 0.55, y: 1.05, w: 0.45, h: 2.15 },
        { x: 0.55, y: 4.55, w: 0.45, h: 2.4 },
        { x: 9, y: 1.05, w: 0.45, h: 2.15 },
        { x: 9, y: 4.55, w: 0.45, h: 2.4 },
      ],
      doors: [
        { x: 0.48, y: 3.3, w: 0.38, h: 0.75, facing: 'west', steel: true },
        { x: 0.48, y: 4.1, w: 0.38, h: 0.75, facing: 'west', steel: true },
        { x: 4.05, y: 6.52, w: 1.0, h: 0.28, facing: 'south' },
        { x: 6.85, y: 1.02, w: 0.9, h: 0.28, facing: 'north' },
      ],
      portcullises: [
        { x: 8.85, y: 3.15, w: 0.7, h: 1.7, iron: true },
      ],
      stairs: [
        { x: 7.55, y: 1.2, w: 1.25, h: 1.15, dir: 'up', steps: 5 },
      ],
      lanterns: [{ x: 4.85, y: 4.15 }],
      floorFogs: [{ x: 1.05, y: 1.55, w: 7.9, h: 4.9, opacity: 0.28 }],
      mists: [
        { x: 3.1, y: 4.7, rx: 2.6, ry: 1.45, opacity: 0.95 },
        { x: 6.7, y: 4.85, rx: 2.4, ry: 1.35, opacity: 0.9 },
        { x: 5, y: 3.35, rx: 3.1, ry: 1.25, opacity: 0.8 },
        { x: 5, y: 5.35, rx: 3.2, ry: 1.15, opacity: 0.85 },
      ],
      playerNotes: [
        { x: 5, y: 5.7, text: 'Fog hall' },
        { x: 8.15, y: 2.55, text: 'Stair up' },
        { x: 3.55, y: 4.15, text: 'Lantern' },
      ],
      exits: [
        { x: 0.7, y: 4.05, text: '→ K67' },
        { x: 9.35, y: 4.05, text: '→ K63' },
        { x: 4.55, y: 7.25, text: '→ K61' },
        { x: 8.55, y: 0.55, text: '↑ K23' },
        { x: 6.55, y: 0.55, text: '→ K65' },
      ],
      dmFigures: [{ x: 5.15, y: 3.85, kind: 'npc' }],
      dmBadges: [
        { x: 2.15, y: 0.55, text: 'Cyrus Belview (mongrelfolk · K60 key + hag eye)', wrap: 18 },
        { x: 8.15, y: 7.4, text: 'Portcullis DC 20 Str' },
        { x: 1.25, y: 6.35, text: 'Lures party into K61 trap', wrap: 16 },
      ],
    },

    K63: {
      id: 'K63',
      name: 'Wine Cellar',
      segment: 6,
      cols: 10,
      rows: 8,
      floor: 'stone',
      wet: true,
      regions: [
        { x: 1, y: 1, w: 8, h: 6, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 0.55, w: 8.9, h: 0.45 },
        { x: 0.55, y: 7, w: 8.9, h: 0.45 },
        { x: 0.55, y: 0.55, w: 0.45, h: 2.55 },
        { x: 0.55, y: 4.55, w: 0.45, h: 2.9 },
        { x: 9, y: 0.55, w: 0.45, h: 6.9 },
      ],
      portcullises: [
        { x: 0.42, y: 3.15, w: 0.55, h: 1.5, iron: true },
      ],
      casks: [
        { x: 1.55, y: 1.15, w: 1.35, h: 0.72 },
        { x: 3.55, y: 1.15, w: 1.35, h: 0.72 },
        { x: 5.55, y: 1.15, w: 1.35, h: 0.72 },
        { x: 7.7, y: 1.15, w: 0.95, h: 0.78, vertical: true },
        { x: 7.7, y: 2.05, w: 0.95, h: 0.78, vertical: true },
        { x: 7.7, y: 2.95, w: 0.95, h: 0.78, vertical: true },
        { x: 7.7, y: 3.85, w: 0.95, h: 0.78, vertical: true },
        { x: 7.7, y: 4.75, w: 0.95, h: 0.78, vertical: true },
        { x: 7.7, y: 5.65, w: 0.95, h: 0.78, vertical: true },
        { x: 1.55, y: 6.15, w: 1.35, h: 0.72 },
        { x: 3.55, y: 6.15, w: 1.35, h: 0.72 },
        { x: 5.55, y: 6.15, w: 1.35, h: 0.72 },
      ],
      puddles: [
        { x: 3.2, y: 3.4, rx: 0.85, ry: 0.42 },
        { x: 5.4, y: 4.5, rx: 0.7, ry: 0.38 },
        { x: 2.4, y: 5.1, rx: 0.55, ry: 0.3 },
      ],
      cracks: [
        { x1: 0.7, y1: 6.15, x2: 1.15, y2: 6.55 },
      ],
      playerNotes: [
        { x: 4.4, y: 3.7, text: 'Wine casks' },
        { x: 1.35, y: 6.55, text: 'Hairline crack' },
      ],
      exits: [
        { x: 0.7, y: 3.9, text: '→ K62' },
        { x: 1.15, y: 7.45, text: '→ K18' },
      ],
      dmBadges: [
        { x: 3.15, y: 0.35, text: 'N Casks: Tarokka spot' },
        { x: 8.45, y: 7.5, text: 'E #6 Cask: Yellow Mold (DC 13 Percep)', wrap: 13 },
        { x: 2.25, y: 7.5, text: 'S Mid Cask: Black Pudding' },
      ],
    },

    K64: {
      id: 'K64',
      name: "Guards' Stair",
      segment: 6,
      cols: 8,
      rows: 8,
      floor: 'masonry',
      circles: [{ cx: 4, cy: 4, r: 1.55, floor: 'stone' }],
      rings: [{ cx: 4, cy: 4, rOuter: 2.05, rInner: 1.55 }],
      spirals: [{ cx: 4, cy: 4, rOuter: 1.5, rInner: 0.42, steps: 14 }],
      columns: [{ x: 4, y: 4, r: 0.32 }],
      playerNotes: [
        { x: 4, y: 6.35, text: 'Cold stair' },
      ],
      exits: [
        { x: 4, y: 0.85, text: '↑ K13 / K46' },
        { x: 4, y: 7.25, text: '↓ K68' },
      ],
      dmBadges: [],
    },

    K65: {
      id: 'K65',
      name: 'Kitchen',
      segment: 6,
      cols: 10,
      rows: 8,
      floor: 'flagstone',
      regions: [
        { x: 2, y: 1.5, w: 6, h: 5, floor: 'stone' },
      ],
      walls: [
        { x: 1.55, y: 1.05, w: 6.9, h: 0.45 },
        { x: 1.55, y: 6.5, w: 6.9, h: 0.45 },
        { x: 1.55, y: 1.05, w: 0.45, h: 2.15 },
        { x: 1.55, y: 4.55, w: 0.45, h: 2.4 },
        { x: 8, y: 1.05, w: 0.45, h: 2.15 },
        { x: 8, y: 4.55, w: 0.45, h: 2.4 },
      ],
      doors: [
        { x: 1.52, y: 3.35, w: 0.28, h: 1.15, facing: 'west' },
        { x: 8.08, y: 3.35, w: 0.28, h: 1.15, facing: 'east' },
      ],
      cauldrons: [{ x: 5, y: 4, r: 1.05, fire: true }],
      toolPegs: [
        { x: 2.15, y: 1.2, w: 2.4, n: 5 },
        { x: 5.4, y: 1.2, w: 2.4, n: 5 },
      ],
      smokeHazes: [{ x: 5, y: 3.15, rx: 1.8, ry: 1.2, opacity: 0.7 }],
      playerNotes: [
        { x: 5, y: 5.55, text: 'Cauldron' },
        { x: 3.3, y: 2.15, text: 'Tool pegs' },
      ],
      exits: [
        { x: 0.85, y: 3.95, text: '→ K62' },
        { x: 9.15, y: 3.95, text: '→ K66' },
      ],
      dmFigures: [
        { x: 4.35, y: 4.15, kind: 'zombie' },
        { x: 5, y: 3.55, kind: 'zombie' },
        { x: 5.65, y: 4.15, kind: 'zombie' },
      ],
      dmBadges: [
        { x: 5, y: 7.25, text: '3 Zombies rise from pot if inspected', wrap: 22 },
      ],
    },

    K66: {
      id: 'K66',
      name: "Butler's Quarters",
      segment: 6,
      cols: 8,
      rows: 8,
      floor: 'plank',
      regions: [
        { x: 2, y: 2, w: 4, h: 4, floor: 'plank' },
      ],
      walls: [
        { x: 1.55, y: 1.55, w: 1.55, h: 0.45 },
        { x: 4.15, y: 1.55, w: 2.3, h: 0.45 },
        { x: 1.55, y: 6, w: 4.9, h: 0.45 },
        { x: 1.55, y: 1.55, w: 0.45, h: 4.9 },
        { x: 6, y: 1.55, w: 0.45, h: 1.85 },
        { x: 6, y: 4.55, w: 0.45, h: 1.9 },
      ],
      doors: [
        { x: 3.25, y: 1.52, w: 0.85, h: 0.28, facing: 'north' },
        { x: 6.08, y: 3.55, w: 0.28, h: 0.9, facing: 'east' },
      ],
      tapestries: [{ x: 2.15, y: 2.15, w: 1.7, h: 0.28 }],
      saggingBeds: [{ x: 2.15, y: 2.5, w: 1.7, h: 0.95 }],
      curtains: [
        { x: 4.55, y: 2.15, w: 1.15, h: 0.32, crimson: true },
      ],
      lanterns: [
        { x: 5.35, y: 3.15 },
        { x: 2.35, y: 5.35 },
      ],
      junkPiles: [
        { x: 4.55, y: 4.85, n: 8 },
        { x: 3.35, y: 5.35, n: 6 },
      ],
      playerNotes: [
        { x: 3, y: 3.55, text: 'Sagging bed' },
        { x: 4.7, y: 5.55, text: 'Junk heap' },
      ],
      exits: [
        { x: 3.7, y: 0.85, text: '→ K65' },
        { x: 7.15, y: 4, text: '→ K67' },
      ],
      dmBadges: [
        { x: 4, y: 7.15, text: "Cyrus Belview's lair (no treasure)", wrap: 22 },
      ],
    },

    K67: {
      id: 'K67',
      name: 'Hall of Bones',
      segment: 6,
      cols: 12,
      rows: 9,
      floor: 'bone',
      regions: [
        { x: 1, y: 1, w: 10, h: 7, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 0.55, w: 4.35, h: 0.45, bone: true },
        { x: 6.15, y: 0.55, w: 5.3, h: 0.45, bone: true },
        { x: 0.55, y: 8, w: 4.35, h: 0.45, bone: true },
        { x: 6.15, y: 8, w: 5.3, h: 0.45, bone: true },
        { x: 0.55, y: 0.55, w: 0.45, h: 7.9, bone: true },
        { x: 11, y: 0.55, w: 0.45, h: 2.85, bone: true },
        { x: 11, y: 5.15, w: 0.45, h: 3.3, bone: true },
      ],
      doors: [
        { x: 5.05, y: 0.52, w: 1.0, h: 0.28, facing: 'north' },
        { x: 5.05, y: 8.08, w: 1.0, h: 0.28, facing: 'south' },
        { x: 11.08, y: 3.55, w: 0.28, h: 0.7, facing: 'east', steel: true },
        { x: 11.08, y: 4.3, w: 0.28, h: 0.7, facing: 'east', steel: true },
      ],
      boneMounds: [
        { x: 1.7, y: 1.7, r: 0.85 },
        { x: 10.3, y: 1.7, r: 0.85 },
        { x: 1.7, y: 7.3, r: 0.85 },
        { x: 10.3, y: 7.3, r: 0.85 },
      ],
      boneTables: [
        { x: 3.35, y: 3.85, w: 5.3, h: 1.3, seats: 10, bowl: true },
      ],
      dragonSkulls: [
        { x: 10.15, y: 4.25, s: 1.15 },
      ],
      chandeliers: [{ x: 6, y: 4.5, r: 2.2 }],
      puddles: [
        { x: 4.2, y: 2.7, rx: 0.7, ry: 0.32, opacity: 0.28 },
        { x: 7.6, y: 6.3, rx: 0.65, ry: 0.3, opacity: 0.26 },
      ],
      rubblePiles: [
        { x: 2.55, y: 4.55, n: 5, beam: true, rot: -14 },
        { x: 9.35, y: 4.55, n: 5, beam: true, rot: 12 },
      ],
      playerNotes: [
        { x: 6, y: 3.15, text: 'Bone table' },
        { x: 9.55, y: 3.15, text: 'Dragon skull' },
        { x: 1.7, y: 2.85, text: 'Bone mound' },
      ],
      exits: [
        { x: 5.55, y: 0.85, text: '→ K66' },
        { x: 4.55, y: 8.55, text: '→ K68' },
        { x: 11.45, y: 4.25, text: '→ K62' },
      ],
      dmBadges: [
        { x: 6, y: 7.45, text: 'Desecrated Ground' },
        { x: 10.25, y: 8.55, text: "Argynvost's Skull (250 lb)" },
        { x: 2.55, y: 5.55, text: 'Tarokka / Strahd spot at bone table', wrap: 16 },
      ],
    },

    K68: {
      id: 'K68',
      name: "Guards' Run",
      segment: 6,
      cols: 8,
      rows: 9,
      floor: 'flagstone',
      wet: true,
      regions: [
        { x: 3, y: 1.5, w: 2, h: 6, floor: 'flagstone' },
      ],
      walls: [
        { x: 2.55, y: 1.05, w: 0.7, h: 0.45 },
        { x: 4.75, y: 1.05, w: 0.7, h: 0.45 },
        { x: 2.55, y: 7.5, w: 2.9, h: 0.45 },
        { x: 2.55, y: 1.05, w: 0.45, h: 2.35 },
        { x: 2.55, y: 4.85, w: 0.45, h: 3.1 },
        { x: 5, y: 1.05, w: 0.45, h: 6.9 },
      ],
      doors: [
        { x: 3.35, y: 1.02, w: 1.3, h: 0.28, facing: 'north' },
      ],
      stairs: [
        { x: 3.25, y: 6.55, w: 1.5, h: 0.85, dir: 'up', steps: 4 },
      ],
      frosts: [
        { x: 2.55, y: 4.15, rx: 1.3, ry: 1.1, opacity: 0.28 },
      ],
      playerNotes: [
        { x: 4, y: 3.3, text: 'Damp hall' },
        { x: 2.15, y: 4.15, text: 'Frost arch' },
        { x: 4, y: 6.35, text: 'Stair foot' },
      ],
      exits: [
        { x: 4, y: 0.7, text: '→ K67' },
        { x: 1.35, y: 4.15, text: '→ K69' },
        { x: 4, y: 8.25, text: '↑ K64' },
      ],
      dmBadges: [],
    },

    K69: {
      id: 'K69',
      name: "Guards' Quarters",
      segment: 6,
      cols: 12,
      rows: 8,
      floor: 'flagstone',
      lichen: true,
      regions: [
        { x: 1, y: 3, w: 10, h: 2, floor: 'flagstone' },
        { x: 1.2, y: 1, w: 2, h: 2, floor: 'stone' },
        { x: 3.4, y: 1, w: 2, h: 2, floor: 'stone' },
        { x: 5.6, y: 1, w: 2, h: 2, floor: 'stone' },
        { x: 7.8, y: 1, w: 2, h: 2, floor: 'stone' },
        { x: 1.2, y: 5, w: 2, h: 2, floor: 'stone' },
        { x: 3.4, y: 5, w: 2, h: 2, floor: 'stone' },
        { x: 5.6, y: 5, w: 2, h: 2, floor: 'stone' },
        { x: 7.8, y: 5, w: 2, h: 2, floor: 'stone' },
      ],
      walls: [
        { x: 0.55, y: 0.55, w: 10.9, h: 0.45 },
        { x: 0.55, y: 7, w: 10.9, h: 0.45 },
        { x: 0.55, y: 0.55, w: 0.45, h: 6.9 },
        { x: 11, y: 0.55, w: 0.45, h: 2.35 },
        { x: 11, y: 5.1, w: 0.45, h: 2.35 },
      ],
      alcoves: [
        { x: 1.25, y: 1.05, w: 1.9, h: 1.9 },
        { x: 3.45, y: 1.05, w: 1.9, h: 1.9 },
        { x: 5.65, y: 1.05, w: 1.9, h: 1.9 },
        { x: 7.85, y: 1.05, w: 1.9, h: 1.9 },
        { x: 1.25, y: 5.05, w: 1.9, h: 1.9 },
        { x: 3.45, y: 5.05, w: 1.9, h: 1.9 },
        { x: 5.65, y: 5.05, w: 1.9, h: 1.9 },
        { x: 7.85, y: 5.05, w: 1.9, h: 1.9 },
      ],
      brokenBeds: [
        { x: 1.45, y: 1.35, w: 1.15, h: 0.55, rot: -6 },
        { x: 3.65, y: 1.4, w: 1.15, h: 0.55, rot: 8 },
        { x: 5.85, y: 1.35, w: 1.15, h: 0.55, rot: -4 },
        { x: 8.05, y: 1.4, w: 1.15, h: 0.55, rot: 6 },
        { x: 1.45, y: 5.85, w: 1.15, h: 0.55, rot: 5 },
        { x: 3.65, y: 5.8, w: 1.15, h: 0.55, rot: -7 },
        { x: 5.85, y: 5.85, w: 1.15, h: 0.55, rot: 4 },
        { x: 8.05, y: 5.8, w: 1.15, h: 0.55, rot: -5 },
      ],
      skeletons: [
        { x: 2.55, y: 2.15 },
        { x: 4.75, y: 2.2 },
        { x: 6.95, y: 2.15 },
        { x: 9.15, y: 2.2 },
        { x: 2.55, y: 6.15 },
        { x: 4.75, y: 6.1 },
        { x: 6.95, y: 6.15 },
        { x: 9.15, y: 6.1 },
      ],
      playerNotes: [
        { x: 6, y: 4, text: 'Guard passage' },
        { x: 2.2, y: 2.55, text: 'Alcove' },
        { x: 2.2, y: 5.45, text: 'Alcove' },
      ],
      exits: [
        { x: 11.35, y: 4, text: '→ K68' },
      ],
      dmFigures: [
        { x: 6, y: 4, kind: 'figure' },
      ],
      dmBadges: [
        { x: 6, y: 0.85, text: '10 Skeletons ambush at midpoint' },
      ],
    },

    K70: {
      id: 'K70',
      name: 'Kingsmen Hall',
      segment: 6,
      cols: 10,
      rows: 10,
      floor: 'flagstone',
      regions: [
        { x: 2, y: 2, w: 6, h: 6, floor: 'stone' },
      ],
      walls: [
        { x: 1.55, y: 1.55, w: 2.35, h: 0.45, ruined: true },
        { x: 5.15, y: 1.55, w: 3.3, h: 0.45, ruined: true },
        { x: 1.55, y: 8, w: 2.35, h: 0.45, ruined: true },
        { x: 5.15, y: 8, w: 3.3, h: 0.45, ruined: true },
        { x: 1.55, y: 1.55, w: 0.45, h: 6.9, ruined: true },
        { x: 8, y: 1.55, w: 0.45, h: 2.35, ruined: true },
        { x: 8, y: 5.55, w: 0.45, h: 2.9, ruined: true },
      ],
      doors: [
        { x: 4.05, y: 1.52, w: 1.0, h: 0.28, facing: 'north', broken: true },
        { x: 4.05, y: 8.08, w: 1.0, h: 0.28, facing: 'south', broken: true },
      ],
      rubblePiles: [
        { x: 2.55, y: 2.55, n: 7, beam: true, rot: -18 },
        { x: 7.35, y: 2.65, n: 6, beam: true, rot: 14 },
        { x: 2.65, y: 7.25, n: 7, beam: true, rot: 10 },
        { x: 7.25, y: 7.15, n: 6, beam: true, rot: -12 },
      ],
      statues: [
        { x: 3.15, y: 4.15, kind: 'armor' },
        { x: 6.85, y: 5.85, kind: 'armor', blood: true },
      ],
      skeletons: [
        { x: 4.15, y: 6.35 },
        { x: 5.85, y: 3.55 },
      ],
      wallBlades: [
        { x: 1.85, y: 3.35, len: 0.55, rot: 0.2 },
        { x: 1.85, y: 5.55, len: 0.5, rot: -0.15 },
        { x: 8.15, y: 6.55, len: 0.55, rot: 3.0 },
        { x: 4.55, y: 1.85, len: 0.45, rot: 1.4 },
      ],
      junkPiles: [
        { x: 5, y: 5, n: 8 },
      ],
      playerNotes: [
        { x: 5, y: 4.35, text: 'Ruined hall' },
        { x: 8.55, y: 4.7, text: 'Dark arch' },
      ],
      exits: [
        { x: 4.55, y: 0.85, text: 'N door' },
        { x: 4.55, y: 9.15, text: '→ K73' },
        { x: 9.15, y: 4.7, text: '→ K71' },
      ],
      dmBadges: [
        { x: 5, y: 9.35, text: "Site of Strahd's guard slaughter (weapons DC 10 Str · valueless)", wrap: 28 },
      ],
    },

    K71: {
      id: 'K71',
      name: 'Kingsmen Quarters',
      segment: 6,
      cols: 10,
      rows: 10,
      floor: 'flagstone',
      regions: [
        { x: 2, y: 4, w: 4, h: 2, floor: 'flagstone' },
        { x: 2, y: 2, w: 2, h: 2, floor: 'stone' },
        { x: 4, y: 2, w: 2, h: 2, floor: 'stone' },
        { x: 2, y: 6, w: 2, h: 2, floor: 'stone' },
        { x: 4, y: 6, w: 2, h: 2, floor: 'stone' },
      ],
      walls: [
        { x: 1.55, y: 1.55, w: 6.9, h: 0.45 },
        { x: 1.55, y: 8, w: 6.9, h: 0.45 },
        { x: 1.55, y: 1.55, w: 0.45, h: 2.35 },
        { x: 1.55, y: 6.1, w: 0.45, h: 2.35 },
        { x: 8, y: 1.55, w: 0.45, h: 6.9 },
      ],
      alcoves: [
        { x: 2.05, y: 2.05, w: 1.9, h: 1.9 },
        { x: 4.05, y: 2.05, w: 1.9, h: 1.9 },
        { x: 2.05, y: 6.05, w: 1.9, h: 1.9 },
        { x: 4.05, y: 6.05, w: 1.9, h: 1.9 },
      ],
      brokenBeds: [
        { x: 2.25, y: 2.35, w: 1.15, h: 0.55, rot: -5 },
        { x: 4.25, y: 2.4, w: 1.15, h: 0.55, rot: 7 },
        { x: 2.25, y: 6.85, w: 1.15, h: 0.55, rot: 4 },
        { x: 4.25, y: 6.8, w: 1.15, h: 0.55, rot: -6 },
      ],
      stairs: [
        { x: 6.25, y: 3.35, w: 1.45, h: 3.3, dir: 'up', steps: 8 },
      ],
      playerNotes: [
        { x: 4, y: 5, text: 'Dark passage' },
        { x: 3, y: 3.15, text: 'Alcove' },
        { x: 7, y: 5, text: 'K20a stair' },
      ],
      exits: [
        { x: 0.85, y: 5, text: '→ K70' },
        { x: 7.55, y: 2.35, text: '↑ K20' },
      ],
      dmBadges: [
        { x: 5, y: 9.15, text: 'SE Alcove: Loose Flagstone (DC 10 Percep · 150 ep)', wrap: 26 },
      ],
    },

    K72: {
      id: 'K72',
      name: "Chamberlain's Office",
      segment: 6,
      cols: 10,
      rows: 9,
      floor: 'oak',
      regions: [
        { x: 2, y: 2, w: 6, h: 5, floor: 'oak' },
      ],
      panels: [
        { x: 2, y: 2, w: 0.22, h: 5 },
        { x: 7.78, y: 2, w: 0.22, h: 5 },
        { x: 2, y: 2, w: 6, h: 0.22 },
        { x: 2, y: 6.78, w: 6, h: 0.22 },
      ],
      walls: [
        { x: 1.55, y: 1.55, w: 6.9, h: 0.45, oak: true },
        { x: 1.55, y: 7, w: 2.55, h: 0.45, oak: true },
        { x: 5.15, y: 7, w: 3.3, h: 0.45, oak: true },
        { x: 1.55, y: 1.55, w: 0.45, h: 5.9, oak: true },
        { x: 8, y: 1.55, w: 0.45, h: 5.9, oak: true },
      ],
      doors: [
        { x: 4.25, y: 7.08, w: 0.85, h: 0.28, facing: 'south' },
      ],
      weaponRacks: [
        { x: 2.25, y: 2.15, w: 2.3, h: 0.28, n: 4, kind: 'lance' },
        { x: 5.35, y: 2.15, w: 2.2, h: 0.28, n: 4, kind: 'sword' },
        { x: 2.25, y: 6.35, w: 2.2, h: 0.28, n: 3, kind: 'shield' },
        { x: 5.45, y: 6.35, w: 2.1, h: 0.28, n: 3, kind: 'shield' },
      ],
      oakDesks: [
        { x: 3.55, y: 3.7, w: 2.9, h: 1.35, chair: true },
      ],
      sconces: [
        { x: 2.35, y: 4.35, r: 1.3 },
        { x: 7.65, y: 4.35, r: 1.3 },
      ],
      playerNotes: [
        { x: 5, y: 5.35, text: 'Oak desk' },
        { x: 3.4, y: 2.85, text: 'Weapon wall' },
      ],
      exits: [
        { x: 4.7, y: 8.15, text: '→ K73' },
      ],
      secretDoors: [{ x: 1.52, y: 2.15, w: 0.32, h: 1.15 }],
      dmFigures: [
        { x: 6.55, y: 4.55, kind: 'npc' },
        { x: 7.15, y: 5.35, kind: 'figure' },
      ],
      dmBadges: [
        { x: 7.35, y: 3.15, text: 'Rahadin + Shadow Demon (ambushes from behind)', wrap: 16 },
        { x: 2.15, y: 0.7, text: 'NW Secret Door → K79 stair down', wrap: 16 },
      ],
    },
  };

  global.RAVEN_BATTLE_MAP_SEGMENT6 = {
    id: 6,
    name: 'Larders of Ill Omen',
    rooms: ['K61', 'K62', 'K63', 'K64', 'K65', 'K66', 'K67', 'K68', 'K69', 'K70', 'K71', 'K72'],
    maps,
  };
})(window);
