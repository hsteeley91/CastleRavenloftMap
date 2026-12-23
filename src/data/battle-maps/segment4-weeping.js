/* Segment 4: Rooms of Weeping (K35–K46). Coordinates are 5-ft squares. */
(function (global) {
  const maps = {
    K35: {
      id: 'K35',
      name: 'Guardian Vermin',
      segment: 4,
      cols: 8,
      rows: 6,
      floor: 'flagstone',
      regions: [
        { x: 1, y: 1.5, w: 6, h: 3, floor: 'flagstone' },
        { x: 2.85, y: 0.7, w: 1.7, h: 0.85, floor: 'stone' },
        { x: 2.85, y: 4.45, w: 1.7, h: 0.85, floor: 'stone' },
      ],
      walls: [
        { x: 0.55, y: 1.05, w: 2.2, h: 0.45 },
        { x: 4.65, y: 1.05, w: 2.15, h: 0.45 },
        { x: 0.55, y: 4.5, w: 2.2, h: 0.45 },
        { x: 4.65, y: 4.5, w: 2.15, h: 0.45 },
        { x: 0.55, y: 1.05, w: 0.45, h: 1.35 },
        { x: 0.55, y: 3.6, w: 0.45, h: 1.35 },
        { x: 6.55, y: 1.05, w: 0.45, h: 1.15 },
        { x: 6.55, y: 3.8, w: 0.45, h: 1.15 },
        { x: 2.85, y: 0.55, w: 0.28, h: 0.55 },
        { x: 4.27, y: 0.55, w: 0.28, h: 0.55 },
        { x: 2.85, y: 4.9, w: 0.28, h: 0.55 },
        { x: 4.27, y: 4.9, w: 0.28, h: 0.55 },
      ],
      alcoves: [
        { x: 2.95, y: 0.72, w: 1.5, h: 0.78 },
        { x: 2.95, y: 4.5, w: 1.5, h: 0.78 },
      ],
      doors: [
        { x: 0.52, y: 2.5, w: 0.28, h: 1.0, facing: 'west', steel: true, glow: true },
      ],
      spirals: [
        { cx: 6.85, cy: 3, rOuter: 1.05, rInner: 0.38, steps: 12 },
      ],
      cobwebs: [
        { x: 1.45, y: 1.85, r: 0.7 },
        { x: 1.5, y: 4.15, r: 0.7 },
        { x: 5.7, y: 1.9, r: 0.65 },
      ],
      mists: [{ x: 3.6, y: 3, rx: 2.2, ry: 1.1, opacity: 0.45 }],
      playerNotes: [
        { x: 3.6, y: 3, text: 'Dark hall' },
        { x: 3.7, y: 1.15, text: 'Alcove' },
        { x: 3.7, y: 4.85, text: 'Alcove' },
      ],
      exits: [
        { x: 0.7, y: 3, text: '→ K36' },
        { x: 7.25, y: 3, text: '→ K21' },
      ],
      dmBadges: [
        { x: 3.7, y: 0.85, text: '2 Rat Swarms' },
        { x: 3.7, y: 5.35, text: '2 Rat Swarms' },
      ],
    },

    K36: {
      id: 'K36',
      name: 'Dining Hall of the Count',
      segment: 4,
      cols: 10,
      rows: 8,
      floor: 'flagstone',
      regions: [
        { x: 1, y: 1, w: 8, h: 6, floor: 'oak' },
      ],
      walls: [
        { x: 0.55, y: 0.55, w: 3.55, h: 0.45 },
        { x: 5.15, y: 0.55, w: 4.3, h: 0.45 },
        { x: 0.55, y: 7, w: 3.15, h: 0.45 },
        { x: 5.55, y: 7, w: 3.9, h: 0.45 },
        { x: 0.55, y: 0.55, w: 0.45, h: 2.55 },
        { x: 0.55, y: 4.7, w: 0.45, h: 2.75 },
        { x: 9, y: 0.55, w: 0.45, h: 2.55 },
        { x: 9, y: 4.7, w: 0.45, h: 2.75 },
      ],
      doors: [
        { x: 4.25, y: 0.52, w: 0.8, h: 0.28, facing: 'north' },
        { x: 0.52, y: 3.25, w: 0.28, h: 1.3, facing: 'west' },
        { x: 9.08, y: 3.25, w: 0.28, h: 1.3, facing: 'east', steel: true },
      ],
      latticeWindows: [
        { x: 3.85, y: 7.05, w: 1.55, h: 0.32, light: true, lightDx: 0, lightRx: 1.8, lightRy: 1.1 },
      ],
      curtains: [
        { x: 3.75, y: 6.72, w: 1.75, h: 0.28, crimson: true },
      ],
      tables: [
        { x: 2.15, y: 3.15, w: 5.5, h: 1.35, oak: true, china: true, seats: 8 },
      ],
      weddingCakes: [{ x: 4.9, y: 3.82 }],
      harps: [{ x: 1.2, y: 5.35, w: 0.75, h: 1.35 }],
      lutes: [{ x: 6.55, y: 6.15 }],
      chandeliers: [{ x: 5, y: 3.85, r: 2.4 }],
      cobwebs: [
        { x: 4.55, y: 3.35, r: 0.85 },
        { x: 5.45, y: 4.25, r: 0.8 },
        { x: 1.45, y: 1.45, r: 0.7 },
      ],
      playerNotes: [
        { x: 5, y: 2.35, text: 'Banquet table' },
        { x: 1.55, y: 6.55, text: 'Harp' },
        { x: 6.55, y: 6.7, text: 'Lute' },
      ],
      exits: [
        { x: 4.65, y: 0.85, text: '→ K37' },
        { x: 0.7, y: 3.9, text: '→ K43' },
        { x: 9.35, y: 3.9, text: '→ K35' },
      ],
      dmBadges: [
        { x: 2.15, y: 2.15, text: 'Groom Figurine (DC 10 Percep)', wrap: 16 },
        { x: 7.85, y: 6.15, text: 'Doss Lute' },
        { x: 1.55, y: 7.45, text: 'Harp DC 15 Perf → Pidlwick Ghost', wrap: 16 },
      ],
    },

    K37: {
      id: 'K37',
      name: 'Study',
      segment: 4,
      cols: 10,
      rows: 8,
      floor: 'flagstone',
      regions: [
        { x: 1, y: 1, w: 8, h: 6, floor: 'oak' },
      ],
      carpets: [{ x: 2.35, y: 2.15, w: 4.5, h: 3.7 }],
      walls: [
        { x: 0.55, y: 0.55, w: 1.55, h: 0.45 },
        { x: 3.15, y: 0.55, w: 3.5, h: 0.45 },
        { x: 7.7, y: 0.55, w: 1.75, h: 0.45 },
        { x: 0.55, y: 7, w: 3.55, h: 0.45 },
        { x: 5.15, y: 7, w: 4.3, h: 0.45 },
        { x: 0.55, y: 0.55, w: 0.45, h: 2.35 },
        { x: 0.55, y: 4.55, w: 0.45, h: 2.9 },
        { x: 9, y: 0.55, w: 0.45, h: 6.9 },
      ],
      doors: [
        { x: 0.52, y: 3.05, w: 0.28, h: 0.7, facing: 'west' },
        { x: 0.52, y: 3.85, w: 0.28, h: 0.7, facing: 'west' },
        { x: 2.25, y: 0.52, w: 0.8, h: 0.28, facing: 'north' },
        { x: 6.8, y: 0.52, w: 0.8, h: 0.28, facing: 'north' },
        { x: 4.25, y: 7.08, w: 0.8, h: 0.28, facing: 'south' },
      ],
      bookshelves: [
        { x: 1.15, y: 1.1, w: 0.42, h: 1.8 },
        { x: 1.15, y: 5.05, w: 0.42, h: 1.7 },
        { x: 1.7, y: 1.1, w: 2.3, h: 0.4 },
        { x: 5.55, y: 1.1, w: 2.15, h: 0.4 },
        { x: 1.7, y: 6.5, w: 2.4, h: 0.4 },
        { x: 5.7, y: 6.5, w: 2.0, h: 0.4 },
      ],
      hearths: [{ x: 8.15, y: 3.35, w: 0.7, h: 1.35 }],
      portraits: [{ x: 8.05, y: 2.85, w: 0.85, h: 0.38 }],
      pokers: [{ x: 7.85, y: 4.85 }],
      desks: [{ x: 3.55, y: 3.35, w: 1.7, h: 1.05 }],
      divans: [
        { x: 2.55, y: 2.25, w: 1.7, h: 0.7 },
        { x: 2.55, y: 5.05, w: 1.7, h: 0.7 },
      ],
      armchairs: [
        { x: 6.15, y: 3.15, w: 0.75, h: 0.75 },
        { x: 6.15, y: 4.25, w: 0.75, h: 0.75 },
      ],
      secretDoors: [{ x: 8.95, y: 3.45, w: 0.32, h: 1.15 }],
      playerNotes: [
        { x: 4.4, y: 4.7, text: 'Study' },
        { x: 7.55, y: 4.05, text: 'Hearth' },
      ],
      exits: [
        { x: 0.7, y: 3.8, text: '→ K42' },
        { x: 2.05, y: 6.55, text: '→ K36' },
      ],
      dmBadges: [
        { x: 7.7, y: 5.15, text: 'Secret Door in Fireplace → K38 (lift poker · 1d10 fire)', wrap: 24 },
        { x: 1.85, y: 7.45, text: 'Tarokka / Strahd spot' },
        { x: 8.15, y: 7.45, text: 'K78 Teleport arrival' },
        { x: 3.15, y: 1.55, text: 'Books 80k gp' },
      ],
    },

    K38: {
      id: 'K38',
      name: 'False Treasury',
      segment: 4,
      cols: 8,
      rows: 8,
      floor: 'stone',
      regions: [
        { x: 2, y: 2, w: 4, h: 4, floor: 'masonry' },
      ],
      walls: [
        { x: 1.55, y: 1.55, w: 4.9, h: 0.45 },
        { x: 1.55, y: 6, w: 4.9, h: 0.45 },
        { x: 1.55, y: 1.55, w: 0.45, h: 4.9 },
        { x: 6, y: 1.55, w: 0.45, h: 4.9 },
      ],
      chests: [{ x: 3.55, y: 3.7, w: 0.9, h: 0.6 }],
      coinScatters: [{ x: 4, y: 4.55, n: 10 }],
      skeletons: [{ x: 2.55, y: 3.15, armor: true }],
      sconces: [
        { x: 5.7, y: 2.7, empty: true },
        { x: 5.7, y: 5.25 },
      ],
      torches: [{ x: 2.85, y: 3.05, r: 1.3 }],
      smokeHazes: [
        { x: 4, y: 4, rx: 2.3, ry: 2.1, opacity: 0.62 },
        { x: 3.2, y: 3.3, rx: 1.5, ry: 1.3, opacity: 0.4 },
      ],
      secretDoors: [
        { x: 1.58, y: 3.4, w: 0.32, h: 1.2 },
        { x: 6.05, y: 3.4, w: 0.32, h: 1.2 },
      ],
      playerNotes: [
        { x: 4, y: 3.15, text: 'Vault' },
        { x: 4, y: 5.35, text: 'Coins' },
      ],
      dmBadges: [
        { x: 4, y: 1.05, text: 'Gas Chest (DC 18 Con or paralyzed 4h)', wrap: 22 },
        { x: 1.2, y: 6.85, text: 'W Secret → K37 (poker lock)', wrap: 14 },
        { x: 6.8, y: 6.85, text: 'E Secret → K39 (torch in empty sconce)', wrap: 14 },
      ],
    },

    K39: {
      id: 'K39',
      name: 'Hall of Webs',
      segment: 4,
      cols: 14,
      rows: 6,
      floor: 'flagstone',
      regions: [
        { x: 1, y: 1.5, w: 12, h: 3, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 1.05, w: 12.9, h: 0.45 },
        { x: 0.55, y: 4.5, w: 12.9, h: 0.45 },
        { x: 0.55, y: 1.05, w: 0.45, h: 3.9 },
        { x: 13, y: 1.05, w: 0.45, h: 1.15 },
        { x: 13, y: 3.8, w: 0.45, h: 1.15 },
      ],
      doors: [
        { x: 13.08, y: 2.25, w: 0.28, h: 0.7, facing: 'east', bronze: true },
        { x: 13.08, y: 3.05, w: 0.28, h: 0.7, facing: 'east', bronze: true },
      ],
      webCurtains: [
        { x: 1.1, y: 1.55, w: 11.6, h: 0.85, strands: 14, opacity: 0.22 },
        { x: 1.1, y: 3.6, w: 11.6, h: 0.85, strands: 14, opacity: 0.22 },
      ],
      cobwebs: [
        { x: 2.4, y: 1.95, r: 1.05 },
        { x: 5.2, y: 4.05, r: 1.1 },
        { x: 8.1, y: 1.95, r: 1.05 },
        { x: 10.8, y: 4.05, r: 1.1 },
      ],
      secretDoors: [
        { x: 0.58, y: 2.4, w: 0.32, h: 1.2 },
        { x: 6.4, y: 4.55, w: 1.2, h: 0.32 },
      ],
      playerNotes: [
        { x: 7, y: 3, text: 'Web hall' },
        { x: 7, y: 2.35, text: 'Narrow path' },
      ],
      exits: [
        { x: 13.35, y: 3, text: '→ K40' },
      ],
      dmBadges: [
        { x: 4.2, y: 0.7, text: 'Giant Spider Webs hazard' },
        { x: 1.35, y: 5.35, text: 'W One-Way Secret ← K38', wrap: 16 },
        { x: 9.6, y: 5.35, text: 'S Secret → K31b (DC 15 after clearing webs)', wrap: 20 },
      ],
    },

    K40: {
      id: 'K40',
      name: 'Belfry',
      segment: 4,
      cols: 10,
      rows: 10,
      floor: 'stone',
      regions: [
        { x: 1, y: 1, w: 8, h: 8, floor: 'masonry' },
      ],
      walls: [
        { x: 0.55, y: 0.55, w: 8.9, h: 0.45 },
        { x: 0.55, y: 9, w: 8.9, h: 0.45 },
        { x: 0.55, y: 0.55, w: 0.45, h: 3.35 },
        { x: 0.55, y: 5.55, w: 0.45, h: 3.9 },
        { x: 9, y: 0.55, w: 0.45, h: 8.9 },
      ],
      doors: [
        { x: 0.52, y: 4.05, w: 0.28, h: 0.7, facing: 'west', bronze: true },
        { x: 0.52, y: 4.85, w: 0.28, h: 0.7, facing: 'west', bronze: true },
      ],
      webCurtains: [
        { x: 1.15, y: 1.15, w: 7.7, h: 2.3, strands: 10, opacity: 0.2 },
        { x: 1.15, y: 6.55, w: 7.7, h: 2.3, strands: 10, opacity: 0.2 },
        { x: 1.15, y: 3.5, w: 2.3, h: 3, strands: 7, opacity: 0.18 },
        { x: 6.55, y: 3.5, w: 2.3, h: 3, strands: 7, opacity: 0.18 },
      ],
      cobwebs: [
        { x: 2.2, y: 2.2, r: 1.3 },
        { x: 7.8, y: 2.2, r: 1.3 },
        { x: 2.2, y: 7.8, r: 1.3 },
        { x: 7.8, y: 7.8, r: 1.3 },
      ],
      bells: [{ x: 5, y: 4.55, r: 1.15 }],
      ropes: [{ x1: 5, y1: 5.15, x2: 5, y2: 6.35 }],
      mists: [{ x: 5, y: 5, rx: 3.2, ry: 3.2, opacity: 0.4 }],
      secretDoors: [{ x: 1.15, y: 1.15, w: 1.15, h: 0.32 }],
      playerNotes: [
        { x: 5, y: 7.15, text: 'Bell rope' },
        { x: 5, y: 3.35, text: 'Great bell' },
      ],
      exits: [
        { x: 0.7, y: 4.8, text: '→ K39' },
      ],
      dmBadges: [
        { x: 5, y: 8.55, text: '5 Giant Spiders (drop if bell rung)', wrap: 22 },
        { x: 2.55, y: 1.55, text: 'NW Secret Door → K41 (behind webs)', wrap: 16 },
      ],
    },

    K41: {
      id: 'K41',
      name: 'Treasury',
      segment: 4,
      cols: 12,
      rows: 12,
      floor: 'stone',
      octagons: [{ cx: 6, cy: 6, r: 4.85, floor: 'flagstone' }],
      octagonWalls: [{ cx: 6, cy: 6, rOuter: 5.25, rInner: 4.85, floor: 'flagstone' }],
      starDomes: [{ cx: 6, cy: 6, r: 4.55, stars: 22 }],
      fortresses: [{ x: 4, y: 4, w: 4, h: 4 }],
      secretDoors: [{ x: 1.15, y: 5.4, w: 0.32, h: 1.2 }],
      trapdoors: [{ x: 5.55, y: 5.55, w: 0.9, h: 0.9 }],
      playerNotes: [
        { x: 6, y: 2.35, text: 'Star vault' },
        { x: 6, y: 9.15, text: 'Iron tower' },
      ],
      dmBadges: [
        { x: 6, y: 3.15, text: "Daern's Instant Fortress (adamantine)", wrap: 28 },
        { x: 2.35, y: 8.55, text: 'Hoard: 50k cp, 10k sp, 10k gp, 1k pp + +2 Silver Dragon Shield', wrap: 16 },
        { x: 9.65, y: 8.55, text: 'Upper: Alchemy Jug, Helm of Brilliance, Rod +1, 4 Potions', wrap: 16 },
        { x: 6, y: 10.55, text: 'Tarokka / Strahd spot' },
      ],
    },

    K42: {
      id: 'K42',
      name: "King's Bedchamber",
      segment: 4,
      cols: 10,
      rows: 10,
      floor: 'oak',
      regions: [
        { x: 2, y: 1.5, w: 6, h: 7, floor: 'oak' },
      ],
      carpets: [{ x: 3.15, y: 4.55, w: 3.7, h: 2.4 }],
      walls: [
        { x: 1.55, y: 1.05, w: 6.9, h: 0.45 },
        { x: 1.55, y: 8.5, w: 2.15, h: 0.45 },
        { x: 5.3, y: 8.5, w: 3.15, h: 0.45 },
        { x: 1.55, y: 1.05, w: 0.45, h: 2.55 },
        { x: 1.55, y: 5.15, w: 0.45, h: 3.8 },
        { x: 8, y: 1.05, w: 0.45, h: 2.55 },
        { x: 8, y: 5.15, w: 0.45, h: 3.8 },
      ],
      doors: [
        { x: 3.85, y: 8.58, w: 0.7, h: 0.28, facing: 'south' },
        { x: 4.65, y: 8.58, w: 0.7, h: 0.28, facing: 'south' },
        { x: 8.08, y: 3.75, w: 0.28, h: 0.7, facing: 'east' },
        { x: 8.08, y: 4.55, w: 0.28, h: 0.7, facing: 'east' },
      ],
      fourPosterBeds: [{ x: 3.35, y: 1.55, w: 3.3, h: 2.35, carvedZ: true }],
      candelabras: [
        { x: 2.55, y: 4.35, r: 1.7 },
        { x: 7.35, y: 4.35, r: 1.7 },
        { x: 5, y: 7.15, r: 1.8 },
      ],
      latticeWindows: [
        { x: 1.48, y: 3.7, w: 0.32, h: 1.35, light: true, lightDx: 22, lightRx: 1.6, lightRy: 1.2 },
      ],
      curtains: [
        { x: 1.85, y: 3.55, w: 0.28, h: 1.65, crimson: true },
      ],
      secretDoors: [{ x: 4.4, y: 1.08, w: 1.2, h: 0.32 }],
      playerNotes: [
        { x: 5, y: 4.15, text: 'Canopy bed' },
        { x: 5, y: 6.15, text: 'Chamber' },
      ],
      exits: [
        { x: 5, y: 9.15, text: '→ K43' },
        { x: 9.15, y: 4.5, text: '→ K37' },
        { x: 1.15, y: 4.4, text: '→ K46' },
      ],
      dmFigures: [
        { x: 6.35, y: 3.15, kind: 'npc' },
      ],
      dmBadges: [
        { x: 7.35, y: 2.55, text: 'Gertruda (charmed)' },
        { x: 5, y: 0.7, text: 'N Secret Door → K45' },
      ],
    },

    K43: {
      id: 'K43',
      name: 'Bath Chamber',
      segment: 4,
      cols: 8,
      rows: 8,
      floor: 'stone',
      regions: [
        { x: 1.5, y: 2, w: 5, h: 4, floor: 'flagstone' },
      ],
      walls: [
        { x: 1.05, y: 1.55, w: 2.15, h: 0.45 },
        { x: 4.8, y: 1.55, w: 2.15, h: 0.45 },
        { x: 1.05, y: 6, w: 0.85, h: 0.45 },
        { x: 2.85, y: 6, w: 1.3, h: 0.45 },
        { x: 5.15, y: 6, w: 1.8, h: 0.45 },
        { x: 1.05, y: 1.55, w: 0.45, h: 4.9 },
        { x: 6.5, y: 1.55, w: 0.45, h: 1.55 },
        { x: 6.5, y: 4.55, w: 0.45, h: 1.9 },
      ],
      doors: [
        { x: 3.35, y: 1.52, w: 0.7, h: 0.28, facing: 'north' },
        { x: 4.15, y: 1.52, w: 0.7, h: 0.28, facing: 'north' },
        { x: 6.58, y: 3.25, w: 0.28, h: 1.15, facing: 'east' },
      ],
      curtains: [
        { x: 1.95, y: 5.85, w: 0.85, h: 0.32 },
        { x: 4.25, y: 5.85, w: 0.85, h: 0.32 },
      ],
      clawTubs: [{ x: 4, y: 4, rx: 1.2, ry: 0.78 }],
      mists: [{ x: 4, y: 4, rx: 1.8, ry: 1.3, opacity: 0.35 }],
      playerNotes: [
        { x: 4, y: 2.55, text: 'Bath' },
        { x: 4, y: 5.35, text: 'Claw tub' },
      ],
      exits: [
        { x: 4, y: 0.85, text: '→ K42' },
        { x: 7.25, y: 3.85, text: '→ K36' },
        { x: 1.15, y: 6.2, text: '→ K44' },
        { x: 6.85, y: 6.2, text: '→ K44' },
      ],
      dmBadges: [
        { x: 4, y: 7.5, text: 'Illusory blood · Varushka spirit (harmless)', wrap: 22 },
      ],
    },

    K44: {
      id: 'K44',
      name: 'Closet',
      segment: 4,
      cols: 8,
      rows: 6,
      floor: 'oak',
      regions: [
        { x: 1.5, y: 2, w: 5, h: 2, floor: 'oak' },
      ],
      walls: [
        { x: 1.05, y: 1.55, w: 0.85, h: 0.4 },
        { x: 2.85, y: 1.55, w: 1.3, h: 0.4 },
        { x: 5.15, y: 1.55, w: 1.8, h: 0.4 },
        { x: 1.05, y: 4, w: 1.15, h: 0.4 },
        { x: 3.35, y: 4, w: 1.3, h: 0.4 },
        { x: 5.8, y: 4, w: 1.15, h: 0.4 },
        { x: 1.05, y: 1.55, w: 0.4, h: 2.85 },
        { x: 6.55, y: 1.55, w: 0.4, h: 2.85 },
      ],
      curtains: [
        { x: 1.95, y: 1.55, w: 0.85, h: 0.28 },
        { x: 4.25, y: 1.55, w: 0.85, h: 0.28 },
        { x: 2.3, y: 4.05, w: 0.95, h: 0.28, crimson: true },
        { x: 4.75, y: 4.05, w: 0.95, h: 0.28, crimson: true },
      ],
      latticeWindows: [
        { x: 2.35, y: 4.15, w: 0.85, h: 0.28 },
        { x: 4.8, y: 4.15, w: 0.85, h: 0.28 },
      ],
      capeRows: [
        { x: 1.6, y: 2.15, w: 4.8, n: 10 },
        { x: 1.6, y: 3.15, w: 4.8, n: 10 },
      ],
      playerNotes: [
        { x: 4, y: 3, text: 'Dressing closet' },
      ],
      exits: [
        { x: 2.35, y: 0.85, text: '→ K43' },
        { x: 4.7, y: 0.85, text: '→ K43' },
      ],
      dmBadges: [
        { x: 4, y: 5.25, text: '28 black capes & 16 fine outfits', wrap: 24 },
      ],
    },

    K45: {
      id: 'K45',
      name: 'Hall of Heroes',
      segment: 4,
      cols: 14,
      rows: 8,
      floor: 'flagstone',
      lightning: true,
      regions: [
        { x: 1, y: 2, w: 12, h: 4, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 1.55, w: 12.9, h: 0.45, ruined: true },
        { x: 0.55, y: 6, w: 12.9, h: 0.45, ruined: true },
        { x: 0.55, y: 1.55, w: 0.45, h: 1.35 },
        { x: 0.55, y: 5.1, w: 0.45, h: 1.35 },
        { x: 13, y: 1.55, w: 0.45, h: 1.35 },
        { x: 13, y: 5.1, w: 0.45, h: 1.35 },
      ],
      stairs: [
        { x: 0.7, y: 3.15, w: 1.15, h: 1.7, dir: 'down', steps: 7 },
      ],
      alcoves: [
        { x: 2.15, y: 1.15, w: 1.15, h: 0.85 },
        { x: 4.15, y: 1.15, w: 1.15, h: 0.85 },
        { x: 6.15, y: 1.15, w: 1.15, h: 0.85 },
        { x: 8.15, y: 1.15, w: 1.15, h: 0.85 },
        { x: 10.15, y: 1.15, w: 1.15, h: 0.85 },
        { x: 2.15, y: 6, w: 1.15, h: 0.85 },
        { x: 4.15, y: 6, w: 1.15, h: 0.85 },
        { x: 6.15, y: 6, w: 1.15, h: 0.85 },
        { x: 8.15, y: 6, w: 1.15, h: 0.85 },
        { x: 10.15, y: 6, w: 1.15, h: 0.85 },
      ],
      statues: [
        { x: 2.7, y: 1.55, kind: 'knight', blade: true },
        { x: 4.7, y: 1.55, kind: 'knight', blade: true },
        { x: 6.7, y: 1.55, kind: 'knight', blade: true },
        { x: 8.7, y: 1.55, kind: 'knight', blade: true },
        { x: 10.7, y: 1.55, kind: 'knight', blade: true },
        { x: 2.7, y: 6.4, kind: 'knight', blade: true },
        { x: 4.7, y: 6.4, kind: 'knight', blade: true },
        { x: 6.7, y: 6.4, kind: 'knight', blade: true },
        { x: 8.7, y: 6.4, kind: 'knight', blade: true },
        { x: 10.7, y: 6.4, kind: 'knight', blade: true },
      ],
      rubblePiles: [
        { x: 3.4, y: 3.3, n: 7, beam: true, rot: -16 },
        { x: 6.8, y: 4.5, n: 8, beam: true, rot: 12 },
        { x: 10.2, y: 3.4, n: 6, beam: true, rot: -8 },
      ],
      secretDoors: [{ x: 6.15, y: 6.05, w: 1.15, h: 0.32 }],
      playerNotes: [
        { x: 7, y: 4, text: 'Ruined gallery' },
        { x: 1.35, y: 4, text: 'Stair down' },
      ],
      exits: [
        { x: 0.7, y: 2.35, text: '↓ K33' },
        { x: 13.3, y: 4, text: '→ K20' },
      ],
      dmBadges: [
        { x: 7, y: 0.7, text: '10 Ancestor Spirits (1 question each · 20% wrong)', wrap: 28 },
        { x: 6.7, y: 7.35, text: 'Secret Door in alcove → K42', wrap: 20 },
      ],
    },

    K46: {
      id: 'K46',
      name: 'Parapets',
      segment: 4,
      cols: 12,
      rows: 8,
      floor: 'cliff',
      wet: true,
      rain: true,
      regions: [
        { x: 1.15, y: 0.7, w: 2.15, h: 6.5, floor: 'cobble' },
        { x: 1.15, y: 5.15, w: 9.7, h: 2.15, floor: 'cobble' },
        { x: 3.4, y: 0.7, w: 7.9, h: 4.35, floor: 'stone' },
      ],
      drops: [
        { x: 0.15, y: 0.35, w: 0.95, h: 7.3 },
        { x: 0.15, y: 7.25, w: 11.5, h: 0.55 },
      ],
      walls: [
        { x: 3.3, y: 0.55, w: 8.15, h: 0.4 },
        { x: 3.3, y: 0.55, w: 0.4, h: 4.55 },
        { x: 3.3, y: 4.7, w: 5.3, h: 0.4 },
      ],
      battlements: [
        { x: 0.95, y: 0.45, w: 0.4, h: 6.85 },
        { x: 0.95, y: 7.05, w: 10.3, h: 0.4 },
      ],
      shutterWindows: [
        { x: 3.35, y: 1.7, w: 0.28, h: 1.15 },
        { x: 3.35, y: 3.35, w: 0.28, h: 1.15 },
      ],
      playerNotes: [
        { x: 2.2, y: 3.3, text: 'Walkway' },
        { x: 4.3, y: 6.15, text: 'Parapet' },
        { x: 6.8, y: 2.7, text: 'Keep wall' },
        { x: 0.55, y: 4, text: 'Drop' },
      ],
      exits: [
        { x: 2.2, y: 0.55, text: 'N wall' },
        { x: 11.15, y: 4.85, text: 'E wall' },
        { x: 3.8, y: 7.55, text: 'S wall' },
        { x: 4.15, y: 2.3, text: '→ K42' },
      ],
      dmFigures: [
        { x: 2.25, y: 5.7, kind: 'figure' },
      ],
      dmBadges: [
        { x: 9.15, y: 6.35, text: "Strahd's Animated Armor (patrols >5 min)", wrap: 16 },
      ],
    },
  };

  global.RAVEN_BATTLE_MAP_SEGMENT4 = {
    id: 4,
    name: 'Rooms of Weeping',
    rooms: ['K35', 'K36', 'K37', 'K38', 'K39', 'K40', 'K41', 'K42', 'K43', 'K44', 'K45', 'K46'],
    maps,
  };
})(window);
