/* Segment 7: Dungeon & Catacombs (K73–K88). Coordinates are 5-ft squares. */
(function (global) {
  const maps = {
    K73: {
      id: 'K73',
      name: 'Dungeon Hall',
      segment: 7,
      cols: 10,
      rows: 8,
      floor: 'masonry',
      regions: [
        { x: 1, y: 2, w: 8, h: 4, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 1.55, w: 3.35, h: 0.45 },
        { x: 5.15, y: 1.55, w: 4.3, h: 0.45 },
        { x: 0.55, y: 6, w: 3.35, h: 0.45 },
        { x: 5.15, y: 6, w: 4.3, h: 0.45 },
        { x: 0.55, y: 1.55, w: 0.45, h: 1.85 },
        { x: 0.55, y: 4.55, w: 0.45, h: 1.9 },
        { x: 9, y: 1.55, w: 0.45, h: 4.9 },
      ],
      doors: [
        { x: 4.05, y: 1.52, w: 1.0, h: 0.28, facing: 'north', iron: true },
        { x: 4.05, y: 6.08, w: 1.0, h: 0.28, facing: 'south', iron: true },
        { x: 0.48, y: 3.55, w: 0.38, h: 0.9, facing: 'west', iron: true },
      ],
      stairs: [
        { x: 7.55, y: 3.15, w: 1.25, h: 1.7, dir: 'up', steps: 6 },
      ],
      floodedWaters: [
        { x: 1.05, y: 2.05, w: 7.9, h: 3.9, opacity: 0.62 },
      ],
      steppedDrops: [
        { x: 3.85, y: 2.15, w: 1.4, h: 0.5 },
        { x: 3.85, y: 5.35, w: 1.4, h: 0.5 },
      ],
      playerNotes: [
        { x: 5, y: 4, text: 'Flooded hall' },
        { x: 8.15, y: 4, text: 'East stair' },
        { x: 3.15, y: 2.85, text: 'Deep step' },
      ],
      exits: [
        { x: 5.15, y: 0.7, text: '→ K74' },
        { x: 5.55, y: 7.35, text: '→ K75' },
        { x: 8.55, y: 2.35, text: '↑ K21' },
        { x: 0.7, y: 4, text: '→ K76' },
        { x: 8.55, y: 6.55, text: '↓ K80' },
      ],
      secretTrapdoors: [
        { x: 3.55, y: 2.35, w: 0.85, h: 0.85 },
        { x: 5.55, y: 4.85, w: 0.85, h: 0.85 },
      ],
      dmBadges: [
        { x: 1.85, y: 0.7, text: 'Submerged Teleport Trapdoors (5%/10 lb → K74/K75 cell)', wrap: 16 },
        { x: 1.55, y: 7.35, text: 'Safe ledge along walls' },
      ],
    },

    K74: {
      id: 'K74',
      name: 'North Dungeon',
      segment: 7,
      cols: 12,
      rows: 8,
      floor: 'masonry',
      regions: [
        { x: 1.5, y: 3, w: 9, h: 2, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 0.55, w: 10.9, h: 0.45 },
        { x: 0.55, y: 7, w: 4.35, h: 0.45 },
        { x: 6.15, y: 7, w: 5.3, h: 0.45 },
        { x: 0.55, y: 0.55, w: 0.45, h: 6.9 },
        { x: 11, y: 0.55, w: 0.45, h: 6.9 },
      ],
      doors: [
        { x: 5.05, y: 7.08, w: 1.0, h: 0.28, facing: 'south', iron: true },
      ],
      prisonCells: [
        { x: 1.15, y: 1.05, w: 2, h: 2, facing: 'south', label: 'a' },
        { x: 3.35, y: 1.05, w: 2, h: 2, facing: 'south', label: 'b' },
        { x: 5.55, y: 1.05, w: 2, h: 2, facing: 'south', label: 'c' },
        { x: 7.75, y: 1.05, w: 2, h: 2, facing: 'south', label: 'd' },
        { x: 1.15, y: 5, w: 2, h: 2, facing: 'north', label: 'e' },
        { x: 3.35, y: 5, w: 2, h: 2, facing: 'north', label: 'f' },
        { x: 5.55, y: 5, w: 2, h: 2, facing: 'north', label: 'g' },
        { x: 7.75, y: 5, w: 2, h: 2, facing: 'north', label: 'h' },
      ],
      floodedWaters: [
        { x: 1.05, y: 1.05, w: 9.9, h: 5.9, deep: true, opacity: 0.58 },
      ],
      underwaterGlows: [
        { x: 8.75, y: 6, rx: 0.7, ry: 0.45, opacity: 0.42 },
      ],
      playerNotes: [
        { x: 6, y: 4, text: 'Flooded cells' },
        { x: 8.75, y: 6.55, text: 'Faint glow' },
      ],
      exits: [
        { x: 5.55, y: 7.45, text: '→ K73' },
      ],
      secretDoors: [{ x: 1.12, y: 5.35, w: 0.28, h: 1.15 }],
      dmBadges: [
        { x: 2.15, y: 0.45, text: 'Cells a:3k ep · b:300 pp · c:potion · g:Gray Ooze · h:+1 Sentient Shortsword', wrap: 28 },
        { x: 9.15, y: 4, text: 'K74e Secret Door (5 ft up) ← K82 chute', wrap: 14 },
      ],
    },

    K75: {
      id: 'K75',
      name: 'South Dungeon',
      segment: 7,
      cols: 12,
      rows: 8,
      floor: 'masonry',
      regions: [
        { x: 1.5, y: 3, w: 9, h: 2, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 0.55, w: 4.35, h: 0.45 },
        { x: 6.15, y: 0.55, w: 5.3, h: 0.45 },
        { x: 0.55, y: 7, w: 10.9, h: 0.45 },
        { x: 0.55, y: 0.55, w: 0.45, h: 6.9 },
        { x: 11, y: 0.55, w: 0.45, h: 6.9 },
      ],
      doors: [
        { x: 5.05, y: 0.52, w: 1.0, h: 0.28, facing: 'north', iron: true },
      ],
      prisonCells: [
        { x: 1.15, y: 1.05, w: 2, h: 2, facing: 'south', label: 'a' },
        { x: 3.35, y: 1.05, w: 2, h: 2, facing: 'south', label: 'b' },
        { x: 5.55, y: 1.05, w: 2, h: 2, facing: 'south', label: 'c' },
        { x: 7.75, y: 1.05, w: 2, h: 2, facing: 'south', label: 'd' },
        { x: 1.15, y: 5, w: 2, h: 2, facing: 'north', label: 'e' },
        { x: 3.35, y: 5, w: 2, h: 2, facing: 'north', label: 'f' },
        { x: 5.55, y: 5, w: 2, h: 2, facing: 'north', label: 'g' },
        { x: 7.75, y: 5, w: 2, h: 2, facing: 'north', label: 'h' },
      ],
      floodedWaters: [
        { x: 1.05, y: 1.05, w: 9.9, h: 5.9, deep: true, opacity: 0.58 },
      ],
      playerNotes: [
        { x: 6, y: 4, text: 'Flooded cells' },
      ],
      exits: [
        { x: 5.55, y: 0.45, text: '→ K73' },
      ],
      dmFigures: [
        { x: 2.15, y: 2.05, kind: 'npc' },
      ],
      dmBadges: [
        { x: 2.15, y: 7.45, text: 'K75a: Emil Toranescu (werewolf · 72 hp)', wrap: 22 },
        { x: 8.55, y: 7.45, text: 'b:2,100 ep · d:skeleton · f:wizard · g:drowned bard', wrap: 22 },
      ],
    },

    K76: {
      id: 'K76',
      name: 'Torture Chamber',
      segment: 7,
      cols: 12,
      rows: 12,
      floor: 'masonry',
      regions: [
        { x: 1, y: 3, w: 10, h: 8, floor: 'flagstone' },
        { x: 1, y: 1, w: 10, h: 2, floor: 'stone' },
      ],
      walls: [
        { x: 0.55, y: 0.55, w: 4.35, h: 0.45 },
        { x: 6.15, y: 0.55, w: 5.3, h: 0.45 },
        { x: 0.55, y: 11, w: 10.9, h: 0.45 },
        { x: 0.55, y: 0.55, w: 0.45, h: 10.9 },
        { x: 11, y: 0.55, w: 0.45, h: 4.35 },
        { x: 11, y: 6.15, w: 0.45, h: 5.3 },
      ],
      doors: [
        { x: 5.05, y: 0.52, w: 1.0, h: 0.28, facing: 'north' },
        { x: 11.08, y: 5.05, w: 0.28, h: 1.0, facing: 'east' },
      ],
      balconies: [{ x: 1.15, y: 1.15, w: 9.7, h: 1.7 }],
      curtains: [{ x: 1.35, y: 2.55, w: 9.3, h: 0.32, crimson: true }],
      thrones: [
        { x: 4.15, y: 1.85, facing: 'south' },
        { x: 7.85, y: 1.85, facing: 'south' },
      ],
      tortureRacks: [
        { x: 2.15, y: 4.55, w: 1.7, h: 0.7 },
        { x: 8.15, y: 4.55, w: 1.7, h: 0.7 },
      ],
      ironMaidens: [
        { x: 2.25, y: 7.15 },
        { x: 9.15, y: 7.15 },
      ],
      stocks: [
        { x: 4.55, y: 8.55, w: 1.4, h: 0.55 },
        { x: 6.35, y: 8.55, w: 1.4, h: 0.55 },
      ],
      skeletons: [
        { x: 5.15, y: 9.35 },
        { x: 7.05, y: 9.35 },
      ],
      floodedWaters: [
        { x: 1.05, y: 3.05, w: 9.9, h: 7.9, opacity: 0.55 },
      ],
      playerNotes: [
        { x: 6, y: 6.35, text: 'Torture floor' },
        { x: 6, y: 1.55, text: 'Balcony' },
        { x: 2.55, y: 5.55, text: 'Rack' },
      ],
      exits: [
        { x: 5.55, y: 0.45, text: '→ K77' },
        { x: 11.45, y: 5.55, text: '→ K73' },
      ],
      dmFigures: [
        { x: 4.35, y: 6.55, kind: 'zombie' },
        { x: 6, y: 7.15, kind: 'zombie' },
        { x: 7.65, y: 6.55, kind: 'zombie' },
      ],
      dmBadges: [
        { x: 6, y: 10.15, text: '6 Strahd Zombies rise from water (>10 ft in)', wrap: 24 },
        { x: 9.55, y: 11.45, text: 'Balcony 7 ft above water' },
      ],
    },

    K77: {
      id: 'K77',
      name: 'Observation Balcony',
      segment: 7,
      cols: 8,
      rows: 7,
      floor: 'stone',
      regions: [
        { x: 1, y: 2, w: 6, h: 3, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 1.55, w: 2.55, h: 0.45 },
        { x: 4.15, y: 1.55, w: 3.3, h: 0.45 },
        { x: 0.55, y: 5, w: 6.9, h: 0.45 },
        { x: 0.55, y: 1.55, w: 0.45, h: 3.9 },
        { x: 7, y: 1.55, w: 0.45, h: 3.9 },
      ],
      doors: [
        { x: 3.25, y: 1.52, w: 0.8, h: 0.28, facing: 'north' },
      ],
      curtains: [{ x: 1.15, y: 4.55, w: 5.7, h: 0.35, crimson: true }],
      thrones: [
        { x: 2.55, y: 3.35, facing: 'south' },
        { x: 5.45, y: 3.35, facing: 'south' },
      ],
      playerNotes: [
        { x: 4, y: 2.55, text: 'Overlook' },
        { x: 4, y: 4.85, text: 'Red curtain' },
      ],
      exits: [
        { x: 5.55, y: 6.25, text: '→ K76' },
        { x: 3.15, y: 0.7, text: '→ K78' },
      ],
      secretDoors: [{ x: 3.35, y: 1.48, w: 0.7, h: 0.28 }],
      dmBadges: [
        { x: 1.55, y: 6.25, text: 'Hidden door behind curtain', wrap: 12 },
      ],
    },

    K78: {
      id: 'K78',
      name: 'Brazier Room',
      segment: 7,
      cols: 10,
      rows: 10,
      floor: 'masonry',
      regions: [
        { x: 2, y: 2, w: 6, h: 6, floor: 'stone' },
      ],
      walls: [
        { x: 1.55, y: 1.55, w: 2.35, h: 0.45 },
        { x: 5.15, y: 1.55, w: 3.3, h: 0.45 },
        { x: 1.55, y: 8, w: 2.35, h: 0.45 },
        { x: 5.15, y: 8, w: 3.3, h: 0.45 },
        { x: 1.55, y: 1.55, w: 0.45, h: 2.35 },
        { x: 1.55, y: 5.15, w: 0.45, h: 3.3 },
        { x: 8, y: 1.55, w: 0.45, h: 2.35 },
        { x: 8, y: 5.15, w: 0.45, h: 3.3 },
      ],
      doors: [
        { x: 4.05, y: 1.52, w: 1.0, h: 0.28, facing: 'north' },
        { x: 4.05, y: 8.08, w: 1.0, h: 0.28, facing: 'south' },
        { x: 1.52, y: 4.05, w: 0.28, h: 1.0, facing: 'west' },
        { x: 8.08, y: 4.05, w: 0.28, h: 1.0, facing: 'east' },
      ],
      alcoves: [
        { x: 2.15, y: 2.15, w: 1.5, h: 1.7 },
        { x: 6.35, y: 6.15, w: 1.5, h: 1.7 },
      ],
      crystalBraziers: [{ x: 5, y: 5, r: 1.05 }],
      hourglasses: [{ x: 5, y: 3.35 }],
      equestrianGolems: [
        { x: 2.9, y: 3.05, facing: 'east' },
        { x: 7.1, y: 6.95, facing: 'west' },
      ],
      playerNotes: [
        { x: 5, y: 6.35, text: 'Cold brazier' },
        { x: 5, y: 2.55, text: 'Hourglass' },
        { x: 2.9, y: 4.15, text: 'Iron rider' },
      ],
      exits: [
        { x: 5.15, y: 0.7, text: '→ K77' },
        { x: 4.55, y: 9.25, text: '→ K80' },
        { x: 0.7, y: 4.55, text: '→ K79' },
        { x: 9.25, y: 4.55, text: '→ K83' },
      ],
      dmFigures: [
        { x: 2.9, y: 3.05, kind: 'figure' },
        { x: 7.1, y: 6.95, kind: 'figure' },
      ],
      dmBadges: [
        { x: 1.55, y: 0.7, text: '2 Iron Golems (slam/lock doors · poison breath)', wrap: 14 },
        { x: 7.95, y: 9.25, text: 'R:K37 · O:K60 · Y:K86 · G:Vallaki · B:Amber Temple · I:Abbey · V:Tsolenka', wrap: 18 },
      ],
    },

    K79: {
      id: 'K79',
      name: 'Western Stair',
      segment: 7,
      cols: 12,
      rows: 7,
      floor: 'masonry',
      regions: [
        { x: 1, y: 2, w: 10, h: 3, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 1.55, w: 10.9, h: 0.45 },
        { x: 0.55, y: 5, w: 10.9, h: 0.45 },
        { x: 0.55, y: 1.55, w: 0.45, h: 3.9 },
        { x: 11, y: 1.55, w: 0.45, h: 3.9 },
      ],
      stairs: [
        { x: 1.15, y: 2.25, w: 3.5, h: 2.5, dir: 'up', steps: 8 },
        { x: 7.35, y: 2.25, w: 3.5, h: 2.5, dir: 'down', steps: 8 },
      ],
      regionsLanding: true,
      daises: [{ x: 5.05, y: 2.45, w: 1.9, h: 2.1 }],
      cobwebs: [
        { x: 1.55, y: 2.15, r: 0.7 },
        { x: 10.35, y: 4.55, r: 0.65 },
      ],
      playerNotes: [
        { x: 2.9, y: 3.5, text: 'Worn stair' },
        { x: 6, y: 3.5, text: 'Landing' },
        { x: 9.1, y: 3.5, text: 'Down stair' },
      ],
      exits: [
        { x: 1.35, y: 0.7, text: '↑ K72' },
        { x: 11.15, y: 6.25, text: '↓ K78' },
      ],
      secretDoors: [{ x: 0.52, y: 2.55, w: 0.28, h: 1.15 }],
      dmBadges: [
        { x: 5.15, y: 6.25, text: 'Landing Glyph of Warding (DC 15 Inv → Strahd illusion)', wrap: 26 },
        { x: 6.15, y: 0.7, text: 'Top secret door → K72' },
      ],
    },

    K80: {
      id: 'K80',
      name: 'Center Stair',
      segment: 7,
      cols: 8,
      rows: 8,
      floor: 'masonry',
      regions: [
        { x: 2.5, y: 1.5, w: 3, h: 5, floor: 'stone' },
      ],
      walls: [
        { x: 2.05, y: 1.05, w: 3.9, h: 0.45 },
        { x: 2.05, y: 6.5, w: 3.9, h: 0.45 },
        { x: 2.05, y: 1.05, w: 0.45, h: 5.9 },
        { x: 5.5, y: 1.05, w: 0.45, h: 5.9 },
      ],
      stairs: [
        { x: 2.65, y: 1.7, w: 2.7, h: 4.6, dir: 'down', steps: 10 },
      ],
      mists: [
        { x: 4, y: 2.15, rx: 1.5, ry: 1.1, opacity: 0.7 },
        { x: 4, y: 3.55, rx: 1.4, ry: 1.2, opacity: 0.55 },
      ],
      playerNotes: [
        { x: 4, y: 4.55, text: 'Fog stair' },
      ],
      exits: [
        { x: 4, y: 0.55, text: '↑ K81' },
        { x: 4, y: 7.35, text: '↓ K78' },
        { x: 6.85, y: 4, text: '↑ K73' },
      ],
      dmBadges: [],
    },

    K81: {
      id: 'K81',
      name: 'Tunnel',
      segment: 7,
      cols: 14,
      rows: 7,
      floor: 'stone',
      regions: [
        { x: 1, y: 2, w: 12, h: 3, floor: 'masonry' },
      ],
      walls: [
        { x: 0.55, y: 1.55, w: 12.9, h: 0.45 },
        { x: 0.55, y: 5, w: 12.9, h: 0.45 },
        { x: 0.55, y: 1.55, w: 0.45, h: 1.35 },
        { x: 0.55, y: 4.15, w: 0.45, h: 1.3 },
        { x: 13, y: 1.55, w: 0.45, h: 1.35 },
        { x: 13, y: 4.15, w: 0.45, h: 1.3 },
      ],
      doors: [
        { x: 0.48, y: 3.05, w: 0.38, h: 0.9, facing: 'west', iron: true },
        { x: 13.08, y: 3.05, w: 0.38, h: 0.9, facing: 'east', iron: true },
      ],
      floorFogs: [{ x: 1.05, y: 2.05, w: 11.9, h: 2.9, opacity: 0.42 }],
      mists: [
        { x: 4, y: 3.5, rx: 2.6, ry: 1.2, opacity: 0.85 },
        { x: 8, y: 3.5, rx: 2.8, ry: 1.25, opacity: 0.9 },
        { x: 11, y: 3.5, rx: 2.2, ry: 1.1, opacity: 0.8 },
      ],
      playerNotes: [
        { x: 4.15, y: 3.5, text: 'Fog tunnel' },
        { x: 7, y: 5.7, text: '120 ft span' },
      ],
      exits: [
        { x: 0.7, y: 3.5, text: '→ K80' },
        { x: 13.35, y: 3.5, text: '→ K84' },
      ],
      secretTrapdoors: [{ x: 6.55, y: 3.05, w: 0.9, h: 0.9 }],
      dmBadges: [
        { x: 7, y: 0.7, text: 'Midpoint Fog-Hidden Trapdoor (DC 20 Percep · >=100 lb → K82 slide)', wrap: 28 },
        { x: 11.55, y: 6.25, text: 'Crypt 1 east door' },
      ],
    },

    K82: {
      id: 'K82',
      name: 'Marble Slide',
      segment: 7,
      cols: 8,
      rows: 9,
      floor: 'masonry',
      regions: [
        { x: 3, y: 1.5, w: 2, h: 6, floor: 'blackmarble' },
      ],
      walls: [
        { x: 2.55, y: 1.05, w: 2.9, h: 0.45 },
        { x: 2.55, y: 7.5, w: 2.9, h: 0.45 },
        { x: 2.55, y: 1.05, w: 0.45, h: 6.9 },
        { x: 5, y: 1.05, w: 0.45, h: 6.9 },
      ],
      marbleSlides: [
        { x: 3.05, y: 1.55, w: 1.9, h: 5.9 },
      ],
      trapdoors: [{ x: 3.45, y: 1.65, w: 1.1, h: 0.7 }],
      playerNotes: [
        { x: 6.35, y: 4.5, text: 'Black chute' },
        { x: 4, y: 2.15, text: 'Trapdoor' },
      ],
      exits: [
        { x: 4, y: 0.55, text: '↑ K81' },
        { x: 4, y: 8.35, text: '↓ K74e' },
      ],
      secretDoors: [{ x: 3.35, y: 7.15, w: 1.3, h: 0.28 }],
      dmBadges: [
        { x: 1.35, y: 4.5, text: 'No fall dmg · unclimbable without magic · K74e one-way', wrap: 16 },
      ],
    },

    K83: {
      id: 'K83',
      name: 'Spiral Stair',
      segment: 7,
      cols: 8,
      rows: 8,
      floor: 'masonry',
      circles: [{ cx: 4, cy: 4, r: 1.85, floor: 'stone' }],
      rings: [{ cx: 4, cy: 4, rOuter: 2.35, rInner: 1.85 }],
      spirals: [{ cx: 4, cy: 4, rOuter: 1.75, rInner: 0.48, steps: 14 }],
      columns: [{ x: 4, y: 4, r: 0.34 }],
      tapestries: [{ x: 5.55, y: 2.15, w: 1.35, h: 0.28 }],
      playerNotes: [
        { x: 4, y: 6.35, text: 'Spiral shaft' },
        { x: 6.15, y: 2.55, text: 'K83a landing' },
      ],
      exits: [
        { x: 4, y: 7.45, text: '↓ K78' },
        { x: 4, y: 0.7, text: '↑ K37' },
        { x: 6.85, y: 4, text: 'K83a' },
      ],
      dmBadges: [
        { x: 1.35, y: 5.15, text: 'K83a tapestry 750 gp', wrap: 12 },
      ],
    },

    K84: {
      id: 'K84',
      name: 'Catacombs',
      segment: 7,
      cols: 18,
      rows: 22,
      floor: 'masonry',
      regions: [
        { x: 1, y: 1, w: 16, h: 20, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 0.55, w: 7.35, h: 0.45 },
        { x: 9.15, y: 0.55, w: 8.3, h: 0.45 },
        { x: 0.55, y: 21, w: 7.35, h: 0.45 },
        { x: 9.15, y: 21, w: 8.3, h: 0.45 },
        { x: 0.55, y: 0.55, w: 0.45, h: 9.35 },
        { x: 0.55, y: 12.15, w: 0.45, h: 9.3 },
        { x: 17, y: 0.55, w: 0.45, h: 9.35 },
        { x: 17, y: 12.15, w: 0.45, h: 9.3 },
      ],
      portcullises: [
        { x: 8.05, y: 0.42, w: 1.9, h: 0.55, iron: true },
        { x: 8.05, y: 21.05, w: 1.9, h: 0.55, iron: true },
        { x: 17.05, y: 10.05, w: 0.55, h: 1.9, iron: true },
      ],
      doors: [
        { x: 0.48, y: 10.15, w: 0.38, h: 1.5, facing: 'west', iron: true },
      ],
      spirals: [{ cx: 2.55, cy: 2.55, rOuter: 1.15, rInner: 0.38, steps: 12, shaft: true }],
      cryptPillars: [
        { x: 4.5, y: 4.5, w: 2, h: 2, label: '6' },
        { x: 7.5, y: 4.5, w: 2, h: 2, label: '9' },
        { x: 10.5, y: 4.5, w: 2, h: 2, label: '14' },
        { x: 13.5, y: 4.5, w: 2, h: 2, label: '15' },
        { x: 4.5, y: 8.5, w: 2, h: 2, label: '21' },
        { x: 7.5, y: 8.5, w: 2, h: 2 },
        { x: 10.5, y: 8.5, w: 2, h: 2 },
        { x: 13.5, y: 8.5, w: 2, h: 2, label: '29' },
        { x: 4.5, y: 12.5, w: 2, h: 2, label: '32' },
        { x: 7.5, y: 12.5, w: 2, h: 2 },
        { x: 10.5, y: 12.5, w: 2, h: 2 },
        { x: 13.5, y: 12.5, w: 2, h: 2, label: '39' },
        { x: 4.5, y: 16.5, w: 2, h: 2 },
        { x: 7.5, y: 16.5, w: 2, h: 2 },
        { x: 10.5, y: 16.5, w: 2, h: 2 },
        { x: 13.5, y: 16.5, w: 2, h: 2 },
      ],
      cryptSlabs: [
        { x: 1.35, y: 10.35, w: 1.5, h: 0.7 },
      ],
      floorFogs: [{ x: 1.05, y: 1.05, w: 15.9, h: 19.9, opacity: 0.12 }],
      batShadows: [
        { x: 9, y: 3.15, rx: 4.2, ry: 1.6, opacity: 0.32 },
        { x: 9, y: 18.55, rx: 4.4, ry: 1.5, opacity: 0.3 },
      ],
      mists: [
        { x: 9, y: 11, rx: 5.5, ry: 4.5, opacity: 0.18 },
      ],
      playerNotes: [
        { x: 9, y: 11, text: 'Crypt walks' },
        { x: 2.55, y: 4.15, text: 'K18a shaft' },
        { x: 2.55, y: 13.35, text: 'Crypt 1' },
      ],
      exits: [
        { x: 0.7, y: 11, text: '→ K81' },
        { x: 9, y: 0.45, text: '→ K85' },
        { x: 9, y: 21.55, text: '→ K86' },
        { x: 17.35, y: 11, text: '→ K87' },
        { x: 2.55, y: 0.7, text: '↑ K18a' },
        { x: 15.55, y: 0.7, text: '→ K79' },
        { x: 15.55, y: 21.35, text: '→ K80' },
        { x: 2.15, y: 21.35, text: '→ K83' },
      ],
      dmBadges: [
        { x: 2.15, y: 6.55, text: '1:K81' },
        { x: 5.5, y: 3.15, text: '6:St. Markovia' },
        { x: 8.5, y: 7.55, text: '9:Pidlwick' },
        { x: 11.5, y: 3.15, text: '14:Wight Vault' },
        { x: 15.55, y: 3.15, text: '15:Khazan' },
        { x: 5.5, y: 11.15, text: '21:Patrina' },
        { x: 15.55, y: 7.15, text: '29:Luck Blade' },
        { x: 5.5, y: 15.15, text: '32:K86 Teleport' },
        { x: 15.55, y: 15.15, text: '39:Beucephalus' },
        { x: 9, y: 19.15, text: 'Teleport Traps (Crypts 37-38 → Crypt 14)', wrap: 22 },
        { x: 9, y: 5.15, text: 'Bat Swarms (2d4/10-ft sq)', wrap: 16 },
      ],
    },

    K85: {
      id: 'K85',
      name: "Sergei's Tomb",
      segment: 7,
      cols: 10,
      rows: 11,
      floor: 'whitemarble',
      regions: [
        { x: 1.5, y: 2, w: 7, h: 7, floor: 'whitemarble' },
      ],
      walls: [
        { x: 1.05, y: 1.05, w: 7.9, h: 0.45 },
        { x: 1.05, y: 9.5, w: 2.85, h: 0.45 },
        { x: 5.15, y: 9.5, w: 3.8, h: 0.45 },
        { x: 1.05, y: 1.05, w: 0.45, h: 8.9 },
        { x: 8.5, y: 1.05, w: 0.45, h: 8.9 },
      ],
      portcullises: [
        { x: 4.05, y: 9.55, w: 1.9, h: 0.55, iron: true },
      ],
      levers: [{ x: 6.55, y: 9.15 }],
      stairs: [
        { x: 3.55, y: 8.15, w: 2.9, h: 1.15, dir: 'down', steps: 4 },
      ],
      alcoves: [
        { x: 1.55, y: 2.15, w: 1.7, h: 1.7 },
        { x: 4.15, y: 2.15, w: 1.7, h: 1.7 },
        { x: 6.75, y: 2.15, w: 1.7, h: 1.7 },
      ],
      statues: [
        { x: 2.4, y: 3, kind: 'knight' },
        { x: 5, y: 3, kind: 'armor' },
        { x: 7.6, y: 3, kind: 'knight' },
      ],
      sarcophagi: [
        { x: 3.55, y: 5.35, w: 2.9, h: 1.15, white: true },
      ],
      playerNotes: [
        { x: 5, y: 6.85, text: 'White tomb' },
        { x: 5, y: 4.35, text: 'Alabaster bier' },
        { x: 5, y: 2.55, text: 'Statues' },
      ],
      exits: [
        { x: 5, y: 10.35, text: '→ K84' },
      ],
      dmBadges: [
        { x: 1.85, y: 8.55, text: 'Portcullis DC 25 Str / lever', wrap: 14 },
        { x: 7.35, y: 7.55, text: '+2 Plate Armor on body' },
        { x: 5, y: 0.55, text: 'Tarokka / Strahd weeping spot', wrap: 18 },
      ],
    },

    K86: {
      id: 'K86',
      name: "Strahd's Tomb",
      segment: 7,
      cols: 11,
      rows: 12,
      floor: 'blackmarble',
      regions: [
        { x: 1.5, y: 3, w: 8, h: 6, floor: 'dirt' },
        { x: 1.5, y: 1.5, w: 8, h: 1.5, floor: 'blackmarble' },
      ],
      walls: [
        { x: 1.05, y: 1.05, w: 3.15, h: 0.45 },
        { x: 6.15, y: 1.05, w: 3.8, h: 0.45 },
        { x: 1.05, y: 10.5, w: 8.9, h: 0.45 },
        { x: 1.05, y: 1.05, w: 0.45, h: 9.9 },
        { x: 9.5, y: 1.05, w: 0.45, h: 9.9 },
      ],
      portcullises: [
        { x: 4.35, y: 0.95, w: 1.9, h: 0.55, iron: true },
      ],
      levers: [{ x: 7.15, y: 1.25 }],
      stairs: [
        { x: 4.05, y: 2.15, w: 2.9, h: 1.15, dir: 'down', steps: 4 },
      ],
      alcoves: [
        { x: 1.55, y: 8.55, w: 2.1, h: 1.7 },
        { x: 4.45, y: 8.55, w: 2.1, h: 1.7 },
        { x: 7.35, y: 8.55, w: 2.1, h: 1.7 },
      ],
      sarcophagi: [
        { x: 3.85, y: 5.15, w: 3.3, h: 1.25, black: true },
      ],
      playerNotes: [
        { x: 4.35, y: 4.35, text: 'Dirt floor' },
        { x: 5.5, y: 6.55, text: 'Black coffin' },
        { x: 5.5, y: 9.55, text: 'South alcoves' },
      ],
      exits: [
        { x: 5.5, y: 0.45, text: '→ K84' },
        { x: 2.55, y: 11.35, text: '↔ Crypt 32' },
        { x: 8.45, y: 11.35, text: '↔ Crypt 32' },
      ],
      dmFigures: [
        { x: 8.55, y: 4.55, kind: 'figure' },
        { x: 8.55, y: 5.35, kind: 'figure' },
        { x: 8.55, y: 6.15, kind: 'figure' },
      ],
      dmBadges: [
        { x: 5.5, y: 7.55, text: "Strahd's Coffin (Tarokka ambush)", wrap: 18 },
        { x: 8.55, y: 3.35, text: '3 Vampire Brides buried E wall (Ludmilla, Anastrasya, Volenta)', wrap: 16 },
        { x: 2.15, y: 0.45, text: 'W/E Alcoves ↔ Crypt 32 · Yellow Stone arrival', wrap: 16 },
      ],
    },

    K87: {
      id: 'K87',
      name: 'Guardians',
      segment: 7,
      cols: 10,
      rows: 8,
      floor: 'masonry',
      regions: [
        { x: 1, y: 1.5, w: 8, h: 5, floor: 'flagstone' },
      ],
      walls: [
        { x: 0.55, y: 1.05, w: 8.9, h: 0.45 },
        { x: 0.55, y: 6.5, w: 8.9, h: 0.45 },
        { x: 0.55, y: 1.05, w: 0.45, h: 2.15 },
        { x: 0.55, y: 4.55, w: 0.45, h: 2.4 },
        { x: 9, y: 1.05, w: 0.45, h: 2.15 },
        { x: 9, y: 4.55, w: 0.45, h: 2.4 },
      ],
      stairs: [
        { x: 1.15, y: 2.55, w: 2.3, h: 2.9, dir: 'up', steps: 7 },
        { x: 6.55, y: 2.55, w: 2.3, h: 2.9, dir: 'down', steps: 7 },
      ],
      bronzeGuardians: [
        { x: 4.15, y: 2.55 },
        { x: 5.85, y: 5.45 },
      ],
      lightCurtains: [
        { x: 4.85, y: 2.15, w: 0.3, h: 3.7 },
      ],
      playerNotes: [
        { x: 2.3, y: 4, text: 'West stair' },
        { x: 7.7, y: 4, text: 'East stair' },
        { x: 5, y: 4, text: 'Blue curtain' },
      ],
      exits: [
        { x: 0.7, y: 4, text: '↑ K84' },
        { x: 9.35, y: 4, text: '↓ K88' },
      ],
      dmBadges: [
        { x: 5, y: 7.25, text: 'Blue Curtain: W→E Lawful Good only (others teleported back) · Small squeezes behind statue', wrap: 28 },
      ],
    },

    K88: {
      id: 'K88',
      name: "King & Queen's Tomb",
      segment: 7,
      cols: 10,
      rows: 10,
      floor: 'mosaic',
      regions: [
        { x: 1.5, y: 1.5, w: 7, h: 7, floor: 'whitemarble' },
      ],
      walls: [
        { x: 1.05, y: 1.05, w: 7.9, h: 0.45 },
        { x: 1.05, y: 8.5, w: 7.9, h: 0.45 },
        { x: 1.05, y: 1.05, w: 0.45, h: 3.15 },
        { x: 1.05, y: 5.55, w: 0.45, h: 3.4 },
        { x: 8.5, y: 1.05, w: 0.45, h: 7.9 },
      ],
      doors: [
        { x: 0.98, y: 4.35, w: 0.28, h: 1.1, facing: 'west' },
      ],
      stainedGlass: [
        { x: 8.55, y: 2.15, w: 0.32, h: 1.7 },
        { x: 8.55, y: 6.15, w: 0.32, h: 1.7 },
      ],
      sarcophagi: [
        { x: 3.15, y: 2.55, w: 3.7, h: 1.15, white: true },
        { x: 3.15, y: 6.15, w: 3.7, h: 1.15, white: true },
      ],
      silverLights: [
        { x: 7.55, y: 4.9, rx: 1.5, ry: 2.1 },
      ],
      playerNotes: [
        { x: 5, y: 3.15, text: 'King Barov' },
        { x: 5, y: 6.75, text: 'Queen Ravenovia' },
        { x: 8.15, y: 5, text: 'Stained glass' },
      ],
      exits: [
        { x: 0.7, y: 4.9, text: '← K87' },
      ],
      dmBadges: [
        { x: 5, y: 8.15, text: "Tarokka atop Ravenovia's coffin · Strahd enraged spot", wrap: 22 },
        { x: 8.15, y: 0.55, text: 'Windows smashable (900-ft drop)', wrap: 16 },
      ],
    },
  };

  global.RAVEN_BATTLE_MAP_SEGMENT7 = {
    id: 7,
    name: 'Dungeon & Catacombs',
    rooms: ['K73', 'K74', 'K75', 'K76', 'K77', 'K78', 'K79', 'K80', 'K81', 'K82', 'K83', 'K84', 'K85', 'K86', 'K87', 'K88'],
    maps,
  };
})(window);
