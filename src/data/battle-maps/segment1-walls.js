/* Segment 1: Walls & Grounds (K1–K6). Coordinates are 5-ft squares. */
(function (global) {
  const maps = {
    K1: {
      id: 'K1',
      name: 'Front Courtyard',
      segment: 1,
      cols: 34,
      rows: 34,
      floor: 'flagstone',
      wet: true,
      rain: true,
      walls: [
        { x: 0, y: 0, w: 2, h: 15, crenel: true },
        { x: 0, y: 19, w: 2, h: 15, crenel: true },
        { x: 0, y: 0, w: 15, h: 2, crenel: true },
        { x: 19, y: 0, w: 12, h: 2, crenel: true },
        { x: 0, y: 32, w: 15, h: 2, crenel: true },
        { x: 19, y: 32, w: 12, h: 2, crenel: true },
        { x: 31, y: 0, w: 3, h: 15 },
        { x: 31, y: 19, w: 3, h: 15 },
        { x: 2, y: 9, w: 6, h: 1 },
        { x: 2, y: 14, w: 6, h: 1 },
        { x: 2, y: 9, w: 1, h: 6 },
        { x: 7, y: 9, w: 1, h: 2.2 },
        { x: 7, y: 12.8, w: 1, h: 2.2 },
        { x: 2, y: 19, w: 6, h: 1 },
        { x: 2, y: 24, w: 6, h: 1 },
        { x: 2, y: 19, w: 1, h: 6 },
        { x: 7, y: 19, w: 1, h: 2.2 },
        { x: 7, y: 22.8, w: 1, h: 2.2 },
      ],
      regions: [
        { x: 3, y: 10, w: 4, h: 4, floor: 'stone' },
        { x: 3, y: 20, w: 4, h: 4, floor: 'stone' },
        { x: 15, y: 0, w: 4, h: 2, floor: 'cobble' },
        { x: 15, y: 32, w: 4, h: 2, floor: 'cobble' },
        { x: 31, y: 15, w: 3, h: 4, floor: 'stone' },
      ],
      tunnels: [
        { x: 0, y: 15, w: 3.2, h: 4 },
      ],
      doors: [
        { x: 7, y: 11.2, w: 0.28, h: 1.6, facing: 'east', iron: true, swing: true },
        { x: 7, y: 21.2, w: 0.28, h: 1.6, facing: 'east', iron: true, swing: true },
        { x: 30.7, y: 15.2, w: 0.35, h: 1.7, facing: 'west', iron: true, swing: true },
        { x: 30.7, y: 17.1, w: 0.35, h: 1.7, facing: 'west', iron: true, swing: true },
      ],
      winches: [
        { x: 5, y: 12 },
        { x: 5, y: 22 },
      ],
      torches: [
        { x: 30.4, y: 14.4, r: 2.6 },
        { x: 30.4, y: 19.6, r: 2.6 },
      ],
      mists: [
        { x: 4, y: 4, rx: 4.2, ry: 2.2 },
        { x: 28, y: 5, rx: 3.4, ry: 2 },
        { x: 6, y: 30, rx: 4, ry: 2.1 },
        { x: 26, y: 29, rx: 3.6, ry: 2.2 },
        { x: 17, y: 17, rx: 5, ry: 2.4, opacity: 0.45 },
      ],
      playerNotes: [
        { x: 1.6, y: 17, text: 'Drawbridge' },
        { x: 32.4, y: 17, text: 'Keep doors' },
      ],
      exits: [
        { x: 17, y: 1.1, text: '→ K2' },
        { x: 17, y: 33.1, text: '→ K2' },
        { x: 32.5, y: 17, text: '→ K7' },
        { x: 1.2, y: 17, text: 'Drawbridge' },
      ],
      dmBadges: [
        { x: 5, y: 10.4, text: 'DC 14 Dispel' },
        { x: 5, y: 23.8, text: 'DC 14 Dispel' },
        { x: 32.4, y: 13.2, text: 'K25 window 50 ft' },
      ],
    },

    K2: {
      id: 'K2',
      name: 'Center Court Gate',
      segment: 1,
      cols: 12,
      rows: 10,
      floor: 'cobble',
      wet: true,
      walls: [
        { x: 0, y: 4, w: 4, h: 2 },
        { x: 8, y: 4, w: 4, h: 2 },
        { x: 0, y: 0, w: 1, h: 10, crenel: true },
        { x: 11, y: 0, w: 1, h: 10 },
      ],
      regions: [
        { x: 4, y: 4, w: 4, h: 2, floor: 'stone' },
        { x: 1, y: 0, w: 10, h: 4, floor: 'cobble' },
        { x: 1, y: 6, w: 10, h: 4, floor: 'cobble' },
      ],
      portcullises: [
        { x: 4, y: 4.15, w: 4, h: 1.7 },
      ],
      mists: [
        { x: 6, y: 1.4, rx: 3.2, ry: 1.2 },
        { x: 6, y: 8.6, rx: 3.2, ry: 1.2 },
      ],
      playerNotes: [
        { x: 6, y: 5, text: 'Portcullis' },
      ],
      exits: [
        { x: 6, y: 0.8, text: '→ K1' },
        { x: 3.2, y: 9.2, text: '→ K3' },
        { x: 8.8, y: 9.2, text: '→ K5' },
      ],
      dmBadges: [
        { x: 6, y: 3.4, text: 'DC 15 Str' },
      ],
    },

    K3: {
      id: 'K3',
      name: "Servants' Courtyard",
      segment: 1,
      cols: 20,
      rows: 18,
      floor: 'cobble',
      wet: true,
      walls: [
        { x: 0, y: 0, w: 20, h: 1.4, crenel: true },
        { x: 18.6, y: 0, w: 1.4, h: 18, crenel: true },
        { x: 0, y: 1.4, w: 1.5, h: 8 },
        { x: 0, y: 10, w: 9, h: 8 },
        { x: 12, y: 1.4, w: 6.6, h: 0.4 },
        { x: 12, y: 1.4, w: 0.4, h: 4.2 },
        { x: 18.2, y: 1.4, w: 0.4, h: 4.2 },
        { x: 12, y: 5.2, w: 2.2, h: 0.4 },
        { x: 16.4, y: 5.2, w: 2.2, h: 0.4 },
      ],
      regions: [
        { x: 12.4, y: 1.8, w: 5.8, h: 3.4, floor: 'stone' },
        { x: 1.5, y: 1.4, w: 17, h: 8.6, floor: 'cobble' },
        { x: 9, y: 10, w: 9.6, h: 6.6, floor: 'cobble' },
      ],
      doors: [
        { x: 14.2, y: 5.15, w: 2.2, h: 0.28, facing: 'south', swing: true },
        { x: 1.15, y: 6.2, w: 0.28, h: 1.5, facing: 'east', iron: true, swing: true },
      ],
      crates: [
        { x: 4.2, y: 3.1, s: 0.9 },
        { x: 5.2, y: 3.4, s: 0.7 },
        { x: 10.4, y: 12.2, s: 0.85 },
      ],
      grates: [
        { x: 8.2, y: 7.4, w: 0.8, h: 0.8 },
        { x: 14.6, y: 11.5, w: 0.8, h: 0.8 },
      ],
      lanterns: [
        { x: 7.4, y: 5.2 },
        { x: 12.2, y: 13.4 },
      ],
      mists: [
        { x: 16, y: 3, rx: 2.4, ry: 1.4 },
        { x: 10, y: 16, rx: 3, ry: 1.3 },
      ],
      playerNotes: [
        { x: 15.2, y: 3.4, text: 'Carriage house' },
      ],
      exits: [
        { x: 14.8, y: 6.4, text: '→ K4' },
        { x: 1.8, y: 7, text: '→ K23' },
        { x: 12.4, y: 17.1, text: '→ K2' },
        { x: 9.6, y: 14.6, text: '→ K5' },
      ],
      dmBadges: [
        { x: 3.4, y: 6.8, text: 'DC 10 Str' },
      ],
    },

    K4: {
      id: 'K4',
      name: 'Carriage House',
      segment: 1,
      cols: 10,
      rows: 8,
      floor: 'cobble',
      walls: [
        { x: 1, y: 0.4, w: 8, h: 0.5 },
        { x: 1, y: 0.4, w: 0.5, h: 4.6 },
        { x: 8.5, y: 0.4, w: 0.5, h: 4.6 },
        { x: 1, y: 4.6, w: 2.4, h: 0.45 },
        { x: 6.6, y: 4.6, w: 2.4, h: 0.45 },
      ],
      regions: [
        { x: 1.5, y: 0.9, w: 7, h: 3.7, floor: 'stone' },
        { x: 0, y: 5.1, w: 10, h: 2.9, floor: 'flagstone' },
      ],
      doors: [
        { x: 3.4, y: 4.55, w: 1.5, h: 0.28, facing: 'south', swing: true },
        { x: 5.1, y: 4.55, w: 1.5, h: 0.28, facing: 'south', swing: true },
      ],
      carriages: [
        { x: 4.2, y: 1.15, w: 1.6, h: 3 },
      ],
      hooks: [
        { x: 2, y: 1.05, w: 2.2 },
      ],
      lanterns: [
        { x: 2.2, y: 3.8 },
        { x: 7.8, y: 3.8 },
      ],
      torches: [
        { x: 5, y: 6.4, r: 1.8 },
      ],
      playerNotes: [
        { x: 5, y: 2.2, text: 'Black carriage' },
      ],
      exits: [
        { x: 5, y: 7.2, text: '→ K3' },
      ],
      dmBadges: [],
    },

    K5: {
      id: 'K5',
      name: 'Chapel Garden',
      segment: 1,
      cols: 16,
      rows: 12,
      floor: 'earth',
      walls: [
        { x: 0, y: 0, w: 1.6, h: 12 },
        { x: 1.6, y: 0, w: 12.6, h: 0.7 },
        { x: 1.6, y: 11.3, w: 12.6, h: 0.7 },
        { x: 14.2, y: 0, w: 1.8, h: 4.4 },
        { x: 14.2, y: 7.6, w: 1.8, h: 4.4 },
      ],
      regions: [
        { x: 1.6, y: 5, w: 12.6, h: 2, floor: 'flagstone' },
        { x: 1.6, y: 0.7, w: 12.6, h: 4.3, floor: 'earth' },
        { x: 1.6, y: 7, w: 12.6, h: 4.3, floor: 'earth' },
      ],
      buttresses: [
        { x: 1.6, y: 1.4, w: 1.1, h: 1.6 },
        { x: 1.6, y: 4.6, w: 1.1, h: 1.6 },
        { x: 1.6, y: 8.2, w: 1.1, h: 1.6 },
      ],
      windows: [
        { x: 0.25, y: 2.2, w: 0.35, h: 1.8 },
        { x: 0.25, y: 7.4, w: 0.35, h: 1.8 },
      ],
      flowerbeds: [
        { x: 3.2, y: 1.4, w: 4.4, h: 2.8, blooms: 8 },
        { x: 8.4, y: 1.6, w: 4.6, h: 2.6, blooms: 7 },
        { x: 3.4, y: 7.8, w: 4.6, h: 2.6, blooms: 8 },
        { x: 8.8, y: 8, w: 4.2, h: 2.5, blooms: 6 },
      ],
      ironGates: [
        { x: 14.3, y: 4.5, w: 1.5, h: 3 },
      ],
      mists: [
        { x: 8, y: 6, rx: 4, ry: 1.3, opacity: 0.5 },
      ],
      playerNotes: [
        { x: 8, y: 6, text: 'Garden walk' },
      ],
      exits: [
        { x: 2.4, y: 6, text: '→ K2' },
        { x: 3.2, y: 0.9, text: '→ K3' },
        { x: 15.1, y: 6, text: '→ K6' },
      ],
      dmBadges: [
        { x: 13.2, y: 4.2, text: 'Gates squeal' },
      ],
    },

    K6: {
      id: 'K6',
      name: 'Overlook',
      segment: 1,
      cols: 18,
      rows: 12,
      floor: 'flagstone',
      walls: [
        { x: 0, y: 0, w: 1.2, h: 4.2 },
        { x: 0, y: 7.8, w: 1.2, h: 4.2 },
        { x: 1.4, y: 2.2, w: 7.2, h: 0.7, ruined: true },
        { x: 1.4, y: 9.1, w: 7.2, h: 0.7, ruined: true },
      ],
      regions: [
        { x: 1.2, y: 4, w: 8, h: 4, floor: 'flagstone' },
        { x: 9.2, y: 3, w: 8, h: 6, floor: 'stone' },
      ],
      ironGates: [
        { x: 0.15, y: 4.4, w: 1, h: 3.2 },
      ],
      parapets: [
        { x: 9.2, y: 3, w: 8, h: 0.35 },
        { x: 9.2, y: 8.65, w: 8, h: 0.35 },
        { x: 16.85, y: 3, w: 0.35, h: 6 },
      ],
      gargoyles: [
        { x: 10.2, y: 3.15 },
        { x: 13.2, y: 3.15 },
        { x: 16.2, y: 3.15 },
        { x: 10.2, y: 8.85 },
        { x: 13.2, y: 8.85 },
        { x: 16.2, y: 8.85 },
        { x: 17.05, y: 4.6 },
        { x: 17.05, y: 7.4 },
      ],
      cliffs: [
        { x: 17.2, y: 0, w: 0.8, h: 12, contours: 6 },
        { x: 9.2, y: 0, w: 8.8, h: 3, contours: 4 },
        { x: 9.2, y: 9, w: 8.8, h: 3, contours: 4 },
      ],
      mists: [
        { x: 16.4, y: 1.4, rx: 2.4, ry: 1.5 },
        { x: 16.6, y: 10.4, rx: 2.6, ry: 1.6 },
        { x: 17.2, y: 6, rx: 1.8, ry: 3.2, opacity: 0.8 },
      ],
      playerNotes: [
        { x: 12.6, y: 6, text: 'Overlook' },
      ],
      exits: [
        { x: 1.4, y: 6, text: '→ K5' },
      ],
      dmBadges: [
        { x: 15.6, y: 4.35, text: '1,000 ft drop' },
        { x: 13.4, y: 10.6, text: 'PP 15 → K88' },
      ],
    },
  };

  global.RAVEN_BATTLE_MAP_SEGMENT1 = {
    id: 1,
    name: 'Walls & Grounds',
    rooms: ['K1', 'K2', 'K3', 'K4', 'K5', 'K6'],
    maps,
  };
})(window);
