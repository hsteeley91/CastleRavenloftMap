/* Segment 3: Court of the Count (K25–K34). Coordinates are 5-ft squares. */
(function (global) {
  const maps = {
    K25: {
      id: 'K25',
      name: 'Audience Hall',
      segment: 3,
      cols: 10,
      rows: 14,
      floor: 'flagstone',
      regions: [
        { x: 1, y: 1, w: 8, h: 12, floor: 'flagstone' },
      ],
      carpets: [{ x: 4.15, y: 3.1, w: 1.7, h: 7.2 }],
      daises: [{ x: 3.15, y: 10.55, w: 3.7, h: 2.15 }],
      walls: [
        { x: 0.55, y: 0.55, w: 2.15, h: 0.45 },
        { x: 3.55, y: 0.55, w: 2.9, h: 0.45 },
        { x: 7.3, y: 0.55, w: 2.15, h: 0.45 },
        { x: 0.55, y: 13, w: 8.9, h: 0.45 },
        { x: 0.55, y: 0.55, w: 0.45, h: 5.15 },
        { x: 0.55, y: 8.15, w: 0.45, h: 5.3 },
        { x: 9, y: 0.55, w: 0.45, h: 5.35 },
        { x: 9, y: 7.85, w: 0.45, h: 2.15 },
        { x: 9, y: 11.15, w: 0.45, h: 2.3 },
      ],
      stairs: [
        { x: 1.15, y: 0.7, w: 2.15, h: 1.55, dir: 'down', steps: 6 },
        { x: 6.7, y: 0.7, w: 2.15, h: 1.55, dir: 'down', steps: 6 },
      ],
      latticeWindows: [
        { x: 0.48, y: 5.85, w: 0.34, h: 2.15, broken: true, light: true, lightDx: 28, lightRx: 2.6, lightRy: 1.8 },
      ],
      doors: [
        { x: 9.08, y: 6.15, w: 0.28, h: 0.75, facing: 'east', iron: true },
        { x: 9.08, y: 7.0, w: 0.28, h: 0.75, facing: 'east', iron: true },
        { x: 9.08, y: 10.15, w: 0.28, h: 0.85, facing: 'east' },
      ],
      thrones: [{ x: 5, y: 11.55, facing: 'south', w: 1.35, h: 1.45, high: true }],
      sconces: [
        { x: 1.35, y: 3.3, empty: true },
        { x: 8.65, y: 3.3, empty: true },
        { x: 1.35, y: 8.9, empty: true },
        { x: 8.65, y: 8.9, empty: true },
      ],
      cobwebs: [
        { x: 1.45, y: 2.55, r: 1.15 },
        { x: 8.55, y: 2.55, r: 1.15 },
        { x: 1.5, y: 12.35, r: 1.2 },
        { x: 8.5, y: 12.35, r: 1.2 },
      ],
      silverLights: [{ x: 3.1, y: 6.9, rx: 2.5, ry: 1.7, opacity: 0.85 }],
      secretDoors: [{ x: 4.4, y: 13.05, w: 1.2, h: 0.32 }],
      playerNotes: [
        { x: 5, y: 4.6, text: 'Audience hall' },
        { x: 2.55, y: 6.9, text: 'Broken lattice' },
        { x: 7.15, y: 11.55, text: 'Marble dais' },
      ],
      exits: [
        { x: 2.2, y: 0.85, text: '→ K19' },
        { x: 7.8, y: 0.85, text: '→ K19' },
        { x: 9.35, y: 5.45, text: '→ K26' },
        { x: 9.35, y: 9.55, text: '→ K30' },
      ],
      dmBadges: [
        { x: 5, y: 13.55, text: 'Secret Door → K13 (DC 16 Percep)', wrap: 32 },
        { x: 2.05, y: 9.55, text: 'Tarokka treasure / Strahd on throne', wrap: 16 },
      ],
    },

    K26: {
      id: 'K26',
      name: "Guards' Post",
      segment: 3,
      cols: 6,
      rows: 8,
      floor: 'stone',
      regions: [
        { x: 2, y: 1, w: 2, h: 6, floor: 'flagstone' },
      ],
      walls: [
        { x: 1.55, y: 0.55, w: 2.9, h: 0.45 },
        { x: 1.55, y: 7, w: 2.9, h: 0.45 },
        { x: 1.55, y: 0.55, w: 0.45, h: 2.55 },
        { x: 1.55, y: 4.9, w: 0.45, h: 2.55 },
        { x: 4, y: 0.55, w: 0.45, h: 2.55 },
        { x: 4, y: 4.9, w: 0.45, h: 2.55 },
      ],
      doors: [
        { x: 1.52, y: 3.2, w: 0.28, h: 0.7, facing: 'west', iron: true },
        { x: 1.52, y: 4.05, w: 0.28, h: 0.7, facing: 'west', iron: true },
        { x: 4.08, y: 3.2, w: 0.28, h: 0.7, facing: 'east', iron: true },
        { x: 4.08, y: 4.05, w: 0.28, h: 0.7, facing: 'east', iron: true },
      ],
      skeletons: [
        { x: 3, y: 1.7, hanging: true, armor: true },
        { x: 3, y: 6.35, hanging: true, armor: true },
      ],
      cobwebs: [
        { x: 2.25, y: 1.25, r: 0.7 },
        { x: 3.75, y: 6.75, r: 0.7 },
      ],
      secretDoors: [{ x: 2.4, y: 0.58, w: 1.2, h: 0.32 }],
      playerNotes: [
        { x: 3, y: 4, text: 'Guard post' },
        { x: 3, y: 2.45, text: 'Hung armor' },
      ],
      exits: [
        { x: 0.7, y: 4, text: '→ K25' },
        { x: 5.3, y: 4, text: '→ K27' },
      ],
      dmBadges: [
        { x: 3, y: 0.85, text: 'Secret Door → K33' },
      ],
    },

    K27: {
      id: 'K27',
      name: "King's Hall",
      segment: 3,
      cols: 12,
      rows: 6,
      floor: 'flagstone',
      regions: [
        { x: 1, y: 1.5, w: 10, h: 3, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 1.05, w: 10.9, h: 0.45 },
        { x: 0.55, y: 4.5, w: 10.9, h: 0.45 },
        { x: 0.55, y: 1.05, w: 0.45, h: 1.15 },
        { x: 0.55, y: 3.8, w: 0.45, h: 1.15 },
        { x: 11, y: 1.05, w: 0.45, h: 1.15 },
        { x: 11, y: 3.8, w: 0.45, h: 1.15 },
      ],
      doors: [
        { x: 0.52, y: 2.3, w: 0.28, h: 0.7, facing: 'west', iron: true },
        { x: 0.52, y: 3.1, w: 0.28, h: 0.7, facing: 'west', iron: true },
        { x: 11.08, y: 2.3, w: 0.28, h: 0.7, facing: 'east', iron: true },
        { x: 11.08, y: 3.1, w: 0.28, h: 0.7, facing: 'east', iron: true },
      ],
      cobwebs: [
        { x: 2.2, y: 1.85, r: 1.05 },
        { x: 4.6, y: 4.15, r: 1.1 },
        { x: 7.4, y: 1.85, r: 1.05 },
        { x: 9.8, y: 4.15, r: 1.1 },
      ],
      sconces: [
        { x: 3.2, y: 1.55, empty: true },
        { x: 8.8, y: 1.55, empty: true },
      ],
      secretDoors: [{ x: 5.4, y: 4.55, w: 1.2, h: 0.32 }],
      playerNotes: [
        { x: 6, y: 3, text: 'Vaulted hall' },
      ],
      exits: [
        { x: 0.7, y: 3, text: '→ K26' },
        { x: 11.3, y: 3, text: '→ K28' },
      ],
      dmPulleys: [
        { x: 3.4, y: 2.55, r: 0.22 },
        { x: 6, y: 2.55, r: 0.22 },
        { x: 8.6, y: 2.55, r: 0.22 },
      ],
      dmFigures: [
        { x: 1.55, y: 2.15, kind: 'mannequin' },
      ],
      dmArrows: [
        { x1: 1.7, y1: 2.55, x2: 4.6, y2: 3.35 },
      ],
      dmBadges: [
        { x: 8.7, y: 5.35, text: 'Secret Door → K31' },
        { x: 6, y: 0.7, text: 'Ceiling Pulleys (DC 20 Percep)', wrap: 30 },
        { x: 2.7, y: 5.35, text: 'Strahd Mannequin Trap (Init 5 · AC 15, 10 HP · 10 ft up)', wrap: 22 },
      ],
    },

    K28: {
      id: 'K28',
      name: "King's Balcony",
      segment: 3,
      cols: 8,
      rows: 14,
      floor: 'flagstone',
      regions: [
        { x: 1.2, y: 1, w: 4.3, h: 12, floor: 'flagstone' },
      ],
      drops: [
        { x: 6.15, y: 0.7, w: 1.55, h: 12.6 },
      ],
      walls: [
        { x: 0.7, y: 0.55, w: 5.15, h: 0.45 },
        { x: 0.7, y: 13, w: 5.15, h: 0.45 },
        { x: 0.7, y: 0.55, w: 0.45, h: 2.15 },
        { x: 0.7, y: 4.55, w: 0.45, h: 8.9 },
        { x: 5.5, y: 0.55, w: 0.35, h: 12.9 },
      ],
      doors: [
        { x: 0.68, y: 2.85, w: 0.28, h: 0.7, facing: 'west', iron: true },
        { x: 0.68, y: 3.65, w: 0.28, h: 0.7, facing: 'west', iron: true },
      ],
      stairs: [
        { x: 1.25, y: 1.15, w: 1.7, h: 1.45, dir: 'down', steps: 6 },
      ],
      balustrades: [
        { x: 5.55, y: 1.05, w: 0.38, h: 11.9 },
      ],
      thrones: [
        { x: 3.15, y: 6.55, facing: 'east', w: 1.35, h: 1.2, high: true },
        { x: 3.15, y: 8.15, facing: 'east', w: 1.35, h: 1.2, high: true },
      ],
      cobwebs: [
        { x: 1.7, y: 12.35, r: 1.05 },
        { x: 4.9, y: 1.7, r: 0.95 },
        { x: 4.95, y: 12.3, r: 1 },
      ],
      playerNotes: [
        { x: 3.2, y: 4.7, text: 'Balcony' },
        { x: 6.9, y: 7.2, text: 'Chapel drop' },
        { x: 2.1, y: 2.85, text: 'Stair down' },
      ],
      exits: [
        { x: 0.85, y: 4.55, text: '→ K27' },
        { x: 2.1, y: 0.85, text: '→ K29' },
      ],
      dmFigures: [
        { x: 3.55, y: 6.55, kind: 'zombie' },
        { x: 3.55, y: 8.15, kind: 'zombie' },
      ],
      dmBadges: [
        { x: 3.2, y: 10.15, text: '2 Strahd Zombies' },
        { x: 6.9, y: 9.6, text: 'K15 50 ft below' },
      ],
    },

    K29: {
      id: 'K29',
      name: 'Creaky Landing',
      segment: 3,
      cols: 7,
      rows: 8,
      floor: 'plank',
      regions: [
        { x: 2, y: 1, w: 3, h: 6, floor: 'plank' },
      ],
      walls: [
        { x: 1.55, y: 0.55, w: 3.9, h: 0.4 },
        { x: 1.55, y: 7.05, w: 3.9, h: 0.4 },
        { x: 1.55, y: 0.55, w: 0.4, h: 6.9 },
        { x: 5.05, y: 0.55, w: 0.4, h: 6.9 },
      ],
      stairs: [
        { x: 2.2, y: 1.15, w: 2.6, h: 1.7, dir: 'north', steps: 6, wood: true },
        { x: 2.2, y: 5.15, w: 2.6, h: 1.7, dir: 'down', steps: 6, wood: true },
      ],
      cobwebs: [
        { x: 2.15, y: 3.9, r: 0.7 },
        { x: 4.85, y: 3.9, r: 0.7 },
      ],
      playerNotes: [
        { x: 3.5, y: 4.55, text: 'Timber landing' },
      ],
      exits: [
        { x: 3.5, y: 0.85, text: '↑ K28' },
        { x: 3.5, y: 7.25, text: '↓ K16' },
      ],
      dmBadges: [
        { x: 3.5, y: 3.15, text: 'Loud Creaks — K28 cannot be surprised', wrap: 24 },
      ],
    },

    K30: {
      id: 'K30',
      name: "King's Accountant",
      segment: 3,
      cols: 8,
      rows: 10,
      floor: 'plank',
      regions: [
        { x: 1, y: 1, w: 6, h: 6, floor: 'plank' },
        { x: 1.15, y: 3.35, w: 1.5, h: 1.3, floor: 'plank' },
        { x: 5.35, y: 3.35, w: 1.5, h: 1.3, floor: 'plank' },
      ],
      walls: [
        { x: 0.55, y: 0.55, w: 6.9, h: 0.45 },
        { x: 0.55, y: 7, w: 6.9, h: 0.45 },
        { x: 0.55, y: 0.55, w: 0.45, h: 2.55 },
        { x: 0.55, y: 4.9, w: 0.45, h: 2.55 },
        { x: 7, y: 0.55, w: 0.45, h: 2.55 },
        { x: 7, y: 4.9, w: 0.45, h: 2.55 },
      ],
      doors: [
        { x: 0.52, y: 3.45, w: 0.28, h: 1.1, facing: 'west' },
        { x: 7.08, y: 3.45, w: 0.28, h: 1.1, facing: 'east' },
      ],
      bookshelves: [
        { x: 1.15, y: 1.1, w: 2.3, h: 0.45 },
        { x: 4.55, y: 1.1, w: 2.3, h: 0.45 },
        { x: 1.1, y: 1.7, w: 0.42, h: 1.5 },
        { x: 1.1, y: 5.15, w: 0.42, h: 1.5 },
        { x: 6.48, y: 1.7, w: 0.42, h: 1.5 },
      ],
      scrollPiles: [
        { x: 1.7, y: 2.35, n: 5 },
        { x: 6.2, y: 2.45, n: 4 },
        { x: 2.1, y: 5.7, n: 5 },
        { x: 5.7, y: 5.85, n: 4 },
        { x: 3.3, y: 1.85, n: 3 },
      ],
      desks: [
        { x: 2.7, y: 3.35, w: 1.7, h: 1.15, black: true, stool: true },
      ],
      chests: [
        { x: 2.0, y: 6.4, w: 0.7, h: 0.48 },
        { x: 2.85, y: 6.4, w: 0.7, h: 0.48 },
        { x: 3.7, y: 6.4, w: 0.7, h: 0.48 },
        { x: 4.55, y: 6.4, w: 0.7, h: 0.48 },
      ],
      ceilingHoles: [{ x: 4.7, y: 3.55, r: 0.22 }],
      ropes: [{ x1: 4.7, y1: 3.55, x2: 4.7, y2: 4.45 }],
      oilLamps: [{ x: 3.95, y: 3.15, r: 1.5 }],
      playerNotes: [
        { x: 4, y: 2.55, text: 'Counting room' },
        { x: 4.7, y: 5.15, text: 'Alarm rope' },
      ],
      exits: [
        { x: 0.7, y: 4, text: '→ K25' },
        { x: 7.3, y: 4, text: '→ K21' },
      ],
      dmFigures: [
        { x: 4.15, y: 4.85, kind: 'npc' },
      ],
      dmBadges: [
        { x: 4, y: 0.85, text: 'Lief Lipsiege (chained · pulls alarm gong → 1d4 table in 1d6 rds)', wrap: 28 },
        { x: 2.15, y: 8.35, text: 'Hollow Book Key (DC 15 Inv · 10 min)', wrap: 16 },
        { x: 5.7, y: 8.35, text: 'Chests: 20k cp, 1k gp, 500 pp + Manual of Bodily Health', wrap: 18 },
      ],
    },

    K31: {
      id: 'K31',
      name: 'Trapworks',
      segment: 3,
      cols: 8,
      rows: 12,
      floor: 'stone',
      regions: [
        { x: 2, y: 1.2, w: 4, h: 2, floor: 'masonry' },
        { x: 2, y: 3.2, w: 4, h: 2, floor: 'shaft' },
      ],
      walls: [
        { x: 1.55, y: 0.75, w: 1.7, h: 0.45 },
        { x: 4.75, y: 0.75, w: 1.7, h: 0.45 },
        { x: 1.55, y: 5.2, w: 4.9, h: 0.45 },
        { x: 1.55, y: 0.75, w: 0.45, h: 4.9 },
        { x: 6, y: 0.75, w: 0.45, h: 4.9 },
        { x: 1.55, y: 3.15, w: 4.9, h: 0.28 },
      ],
      doors: [
        { x: 3.4, y: 0.78, w: 1.2, h: 0.28, facing: 'north' },
      ],
      secretDoors: [{ x: 3.4, y: 0.78, w: 1.2, h: 0.32 }],
      gears: [
        { x: 2.7, y: 2.15, r: 0.48, teeth: 10 },
        { x: 3.55, y: 2.35, r: 0.38, teeth: 8, rot: 0.3 },
        { x: 4.45, y: 2.1, r: 0.5, teeth: 10, rot: 0.15 },
        { x: 5.3, y: 2.4, r: 0.36, teeth: 8, rot: 0.4 },
      ],
      chains: [
        { x1: 2.7, y1: 1.55, x2: 5.3, y2: 1.55, links: 8 },
        { x1: 3.55, y1: 1.55, x2: 3.55, y2: 2.35, links: 4 },
        { x1: 5.3, y1: 1.55, x2: 5.3, y2: 2.4, links: 4 },
      ],
      pulleys: [
        { x: 2.7, y: 1.55, r: 0.22 },
        { x: 5.3, y: 1.55, r: 0.22 },
      ],
      levers: [{ x: 2.15, y: 1.7, w: 0.4, h: 0.7 }],
      elevatorShafts: [
        { x: 2.1, y: 3.4, w: 3.8, h: 1.7 },
      ],
      trapdoors: [{ x: 5.15, y: 3.55, w: 0.7, h: 0.7 }],
      playerNotes: [
        { x: 4, y: 2.85, text: 'K31 gears' },
        { x: 3.05, y: 5.7, text: 'Elevator' },
        { x: 5.05, y: 5.7, text: 'Counterweight' },
      ],
      exits: [
        { x: 4, y: 0.55, text: '→ K27' },
      ],
      dmBadges: [
        { x: 4, y: 6.85, text: 'Lever Up = Trigger (1 rd) / Down = Reset', wrap: 30 },
        { x: 2.0, y: 8.55, text: 'Disable 1 min' },
        { x: 6.0, y: 8.55, text: 'K31b Shaft Access (10×10 ft, +40 ft → K39)', wrap: 16 },
        { x: 4, y: 10.35, text: 'K61 bottom · +90 ft K31 · +130 ft K31b → K39 · +170 ft K47', wrap: 32 },
      ],
    },

    K32: {
      id: 'K32',
      name: 'Maid in Hell',
      segment: 3,
      cols: 8,
      rows: 12,
      floor: 'oak',
      regions: [
        { x: 1.5, y: 1, w: 5, h: 10, floor: 'oak' },
      ],
      panels: [
        { x: 1.5, y: 1, w: 0.28, h: 10 },
        { x: 6.22, y: 1, w: 0.28, h: 10 },
      ],
      walls: [
        { x: 1.05, y: 0.55, w: 5.9, h: 0.45, oak: true },
        { x: 1.05, y: 11, w: 5.9, h: 0.45, oak: true },
        { x: 1.05, y: 0.55, w: 0.45, h: 10.9, oak: true },
        { x: 6.5, y: 0.55, w: 0.45, h: 4.55, oak: true },
        { x: 6.5, y: 6.9, w: 0.45, h: 4.55, oak: true },
      ],
      doors: [
        { x: 6.58, y: 5.35, w: 0.28, h: 1.3, facing: 'east' },
      ],
      canopyBeds: [
        { x: 1.9, y: 1.2, w: 1.15, h: 1.55 },
        { x: 1.9, y: 3.0, w: 1.15, h: 1.55 },
        { x: 1.9, y: 7.35, w: 1.15, h: 1.55 },
        { x: 1.9, y: 9.15, w: 1.15, h: 1.55 },
        { x: 4.95, y: 1.2, w: 1.15, h: 1.55 },
        { x: 4.95, y: 3.0, w: 1.15, h: 1.55 },
        { x: 4.95, y: 7.35, w: 1.15, h: 1.55 },
        { x: 4.95, y: 9.15, w: 1.15, h: 1.55 },
      ],
      vanities: [
        { x: 3.2, y: 1.55, w: 0.7, h: 0.4 },
        { x: 3.2, y: 3.4, w: 0.7, h: 0.4 },
        { x: 3.2, y: 7.7, w: 0.7, h: 0.4 },
        { x: 3.2, y: 9.5, w: 0.7, h: 0.4 },
        { x: 4.15, y: 1.55, w: 0.7, h: 0.4 },
        { x: 4.15, y: 3.4, w: 0.7, h: 0.4 },
        { x: 4.15, y: 7.7, w: 0.7, h: 0.4 },
        { x: 4.15, y: 9.5, w: 0.7, h: 0.4 },
      ],
      oilLamps: [
        { x: 4, y: 2.4, r: 1.8 },
        { x: 4, y: 5.9, r: 2 },
        { x: 4, y: 9.4, r: 1.8 },
      ],
      carpets: [{ x: 3.35, y: 4.7, w: 1.3, h: 2.5 }],
      playerNotes: [
        { x: 4, y: 6.05, text: 'Dormitory' },
      ],
      exits: [
        { x: 7.25, y: 6, text: '→ K33' },
      ],
      dmFigures: [
        { x: 4, y: 5.15, kind: 'npc' },
      ],
      dmBadges: [
        { x: 4, y: 0.85, text: 'Helga Ruvak (Vampire Spawn)' },
        { x: 4, y: 11.45, text: 'Ruby Pendant Necklace (750 gp)' },
      ],
    },

    K33: {
      id: 'K33',
      name: "King's Apartment Stair",
      segment: 3,
      cols: 7,
      rows: 10,
      floor: 'flagstone',
      regions: [
        { x: 2, y: 1, w: 3, h: 8, floor: 'flagstone' },
      ],
      panels: [
        { x: 2, y: 1, w: 3, h: 0.28 },
        { x: 2, y: 8.72, w: 3, h: 0.28 },
      ],
      walls: [
        { x: 1.55, y: 0.55, w: 3.9, h: 0.4, oak: true },
        { x: 1.55, y: 9.05, w: 3.9, h: 0.4, oak: true },
        { x: 1.55, y: 0.55, w: 0.4, h: 3.55, oak: true },
        { x: 1.55, y: 5.9, w: 0.4, h: 3.55, oak: true },
        { x: 5.05, y: 0.55, w: 0.4, h: 8.9, oak: true },
      ],
      doors: [
        { x: 1.52, y: 4.35, w: 0.28, h: 1.3, facing: 'west' },
      ],
      stairs: [
        { x: 2.15, y: 1.15, w: 2.7, h: 1.7, dir: 'north', steps: 7 },
      ],
      oilLamps: [
        { x: 4.7, y: 3.3, unlit: true },
        { x: 4.7, y: 5.3, unlit: true },
        { x: 4.7, y: 7.3, unlit: true },
      ],
      silverLights: [
        { x: 1.85, y: 5, rx: 0.55, ry: 0.7, opacity: 0.7 },
      ],
      secretDoors: [{ x: 2.9, y: 9.08, w: 1.2, h: 0.32 }],
      playerNotes: [
        { x: 3.5, y: 6.3, text: 'Swept hall' },
        { x: 1.15, y: 5, text: 'Warm sliver' },
      ],
      exits: [
        { x: 0.75, y: 5, text: '→ K32' },
        { x: 3.5, y: 0.85, text: '↑ K45' },
      ],
      dmBadges: [
        { x: 3.5, y: 8.35, text: 'South Secret Door → K26' },
        { x: 3.5, y: 3.35, text: 'Up 40 ft → K45' },
      ],
    },

    K34: {
      id: 'K34',
      name: "Servants' Upper Floor",
      segment: 3,
      cols: 8,
      rows: 10,
      floor: 'plank',
      regions: [
        { x: 2, y: 1, w: 4, h: 8, floor: 'plank' },
      ],
      walls: [
        { x: 1.55, y: 0.55, w: 4.9, h: 0.4 },
        { x: 1.55, y: 9.05, w: 4.9, h: 0.4 },
        { x: 1.55, y: 0.55, w: 0.4, h: 8.9 },
        { x: 6.05, y: 0.55, w: 0.4, h: 8.9 },
      ],
      stairs: [
        { x: 2.15, y: 1.1, w: 3.7, h: 1.15, dir: 'down', steps: 7, wood: true },
      ],
      dirtyWindows: [
        { x: 6.1, y: 3.1, w: 0.28, h: 1.2 },
        { x: 6.1, y: 5.5, w: 0.28, h: 1.2 },
        { x: 3.3, y: 0.58, w: 1.3, h: 0.26 },
      ],
      brokenBeds: [
        { x: 2.2, y: 3.3, w: 1.3, h: 0.7, rot: -10 },
        { x: 4.3, y: 4.1, w: 1.25, h: 0.7, rot: 12 },
        { x: 2.4, y: 5.4, w: 1.35, h: 0.7, rot: -6 },
        { x: 4.15, y: 6.3, w: 1.2, h: 0.65, rot: 8 },
      ],
      wardrobes: [
        { x: 3.45, y: 7.05, w: 1.1, h: 1.2, coffin: true },
      ],
      mirrors: [
        { x: 2.35, y: 7.15, w: 0.7, h: 1.05, cracked: true },
        { x: 4.95, y: 7.15, w: 0.7, h: 1.05, cracked: true },
      ],
      cobwebs: [
        { x: 2.2, y: 2.7, r: 0.8 },
        { x: 5.7, y: 2.8, r: 0.75 },
      ],
      secretDoors: [{ x: 2.4, y: 8.95, w: 0.7, h: 0.28 }],
      ladders: [{ x: 2.45, y: 8.15, w: 0.4, h: 0.85, rungs: 4 }],
      playerNotes: [
        { x: 4, y: 4.7, text: 'Upper bunks' },
        { x: 4, y: 2.45, text: 'Stair down' },
      ],
      exits: [
        { x: 4, y: 0.85, text: '↓ K24' },
      ],
      dmBadges: [
        { x: 4, y: 6.7, text: 'Dancing White Dress (wardrobe)' },
        { x: 4, y: 9.7, text: 'Secret Closet behind W mirror → 20 ft ladder to K20', wrap: 32 },
      ],
    },
  };

  global.RAVEN_BATTLE_MAP_SEGMENT3 = {
    id: 3,
    name: 'Court of the Count',
    rooms: ['K25', 'K26', 'K27', 'K28', 'K29', 'K30', 'K31', 'K32', 'K33', 'K34'],
    maps,
  };
})(window);
