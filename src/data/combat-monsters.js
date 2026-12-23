/* Mechanical combat stats for Castle Ravenloft encounters and room monsters.
   Appendix D numbers are the verified D&D Beyond Curse of Strahd values.
   Remaining creatures use 2014 Monster Manual / Basic Rules mechanical stats.
   Flavor text is omitted on purpose. */
(function (global) {
  function dexMod(dex) {
    return Math.floor((Number(dex) - 10) / 2);
  }

  function monster(entry) {
    const dex = entry.dex;
    return {
      id: entry.id,
      name: entry.name,
      hp: entry.hp,
      ac: entry.ac,
      dex: dex,
      initMod: entry.initMod != null ? entry.initMod : dexMod(dex),
      speed: entry.speed,
      cr: entry.cr,
      type: entry.type || 'enemy',
      tags: entry.tags || [],
      source: entry.source,
      aliases: entry.aliases || [],
    };
  }

  const MONSTERS = [
    monster({
      id: 'strahd', name: 'Strahd von Zarovich', hp: 144, ac: 16, dex: 18, initMod: 4,
      speed: '30 ft.', cr: '15', source: 'Curse of Strahd Appendix D',
      tags: ['Undead', 'Legendary', 'Regeneration'],
      aliases: ['strahd von zarovich'],
    }),
    monster({
      id: 'rahadin', name: 'Rahadin', hp: 135, ac: 18, dex: 22, initMod: 6,
      speed: '35 ft.', cr: '10', source: 'Curse of Strahd Appendix D',
      tags: ['Humanoid', 'Deathly Choir'],
      aliases: ['rahadin'],
    }),
    monster({
      id: 'ezmerelda', name: "Ezmerelda d'Avenir", hp: 82, ac: 17, dex: 19, initMod: 4,
      speed: '30 ft.', cr: '8', type: 'ally', source: 'Curse of Strahd Appendix D',
      tags: ['Humanoid', 'Ally'],
      aliases: ["ezmerelda d'avenir", 'ezmerelda'],
    }),
    monster({
      id: 'vampire-spawn', name: 'Vampire Spawn', hp: 82, ac: 15, dex: 16, initMod: 3,
      speed: '30 ft.', cr: '5', source: 'Monster Manual 2014',
      tags: ['Undead', 'Regeneration', 'Spider Climb'],
      aliases: ['vampire spawn'],
    }),
    monster({
      id: 'strahd-zombie', name: 'Strahd Zombie', hp: 30, ac: 8, dex: 6, initMod: -2,
      speed: '20 ft.', cr: '1', source: 'Curse of Strahd Appendix D',
      tags: ['Undead', 'Loathsome Limbs'],
      aliases: ['strahd zombie'],
    }),
    monster({
      id: 'crawling-strahd-zombie', name: 'Crawling Strahd Zombie', hp: 15, ac: 8, dex: 6, initMod: -2,
      speed: '10 ft.', cr: '1', source: 'Curse of Strahd Ch. 4 random encounter',
      tags: ['Undead', 'Crawling', '15 HP remaining'],
      aliases: ['crawling strahd zombie'],
    }),
    monster({
      id: 'wight', name: 'Wight', hp: 45, ac: 14, dex: 14, initMod: 2,
      speed: '30 ft.', cr: '3', source: 'Monster Manual 2014',
      tags: ['Undead', 'Life Drain', 'Sunlight Sensitivity'],
      aliases: ['wight', 'wights'],
    }),
    monster({
      id: 'gargoyle', name: 'Gargoyle', hp: 52, ac: 15, dex: 11, initMod: 0,
      speed: '30 ft., fly 60 ft.', cr: '2', source: 'Monster Manual 2014',
      tags: ['Elemental', 'False Appearance'],
      aliases: ['gargoyle'],
    }),
    monster({
      id: 'animated-armor', name: 'Animated Armor', hp: 33, ac: 18, dex: 11, initMod: 0,
      speed: '25 ft.', cr: '1', source: 'Monster Manual 2014',
      tags: ['Construct', 'False Appearance', 'Antimagic Susceptibility'],
      aliases: ['animated armor'],
    }),
    monster({
      id: 'strahd-animated-armor', name: "Strahd's Animated Armor", hp: 112, ac: 21, dex: 13, initMod: 1,
      speed: '30 ft.', cr: '6', source: 'Curse of Strahd Appendix D',
      tags: ['Construct', 'False Appearance'],
      aliases: ["strahd's animated armor"],
    }),
    monster({
      id: 'wraith', name: 'Wraith', hp: 67, ac: 13, dex: 16, initMod: 3,
      speed: '0 ft., fly 60 ft. (hover)', cr: '5', source: 'Monster Manual 2014',
      tags: ['Undead', 'Incorporeal', 'Life Drain'],
      aliases: ['wraith'],
    }),
    monster({
      id: 'specter', name: 'Specter', hp: 22, ac: 12, dex: 14, initMod: 2,
      speed: '0 ft., fly 50 ft. (hover)', cr: '1', source: 'Monster Manual 2014',
      tags: ['Undead', 'Incorporeal', 'Life Drain'],
      aliases: ['specter'],
    }),
    monster({
      id: 'shadow', name: 'Shadow', hp: 16, ac: 12, dex: 14, initMod: 2,
      speed: '40 ft.', cr: '1/2', source: 'Monster Manual 2014',
      tags: ['Undead', 'Strength Drain', 'Amorphous'],
      aliases: ['shadow', 'shadows'],
    }),
    monster({
      id: 'ghoul', name: 'Ghoul', hp: 22, ac: 12, dex: 15, initMod: 2,
      speed: '30 ft.', cr: '1', source: 'Monster Manual 2014',
      tags: ['Undead', 'Claw paralysis'],
      aliases: ['ghoul'],
    }),
    monster({
      id: 'ghast', name: 'Ghast', hp: 36, ac: 13, dex: 17, initMod: 3,
      speed: '30 ft.', cr: '2', source: 'Monster Manual 2014',
      tags: ['Undead', 'Stench', 'Claw paralysis'],
      aliases: ['ghast'],
    }),
    monster({
      id: 'barovian-witch', name: 'Barovian Witch', hp: 16, ac: 10, dex: 11, initMod: 0,
      speed: '30 ft.', cr: '1/2', source: 'Curse of Strahd Appendix D',
      tags: ['Humanoid', 'Spellcaster'],
      aliases: ['barovian witch'],
    }),
    monster({
      id: 'swarm-of-bats', name: 'Swarm of Bats', hp: 22, ac: 12, dex: 15, initMod: 2,
      speed: '0 ft., fly 30 ft.', cr: '1/4', source: 'Monster Manual 2014',
      tags: ['Swarm', 'Echolocation'],
      aliases: ['swarm of bats', 'swarms of bats'],
    }),
    monster({
      id: 'hell-hound', name: 'Hell Hound', hp: 45, ac: 15, dex: 12, initMod: 1,
      speed: '50 ft.', cr: '3', source: 'Monster Manual 2014',
      tags: ['Fiend', 'Pack Tactics', 'Fire Breath'],
      aliases: ['hell hound'],
    }),
    monster({
      id: 'iron-golem', name: 'Iron Golem', hp: 210, ac: 20, dex: 9, initMod: -1,
      speed: '30 ft.', cr: '16', source: 'Monster Manual 2014',
      tags: ['Construct', 'Magic Resistance', 'Fire Absorption'],
      aliases: ['iron golem'],
    }),
    monster({
      id: 'crawling-claw', name: 'Crawling Claw', hp: 2, ac: 12, dex: 14, initMod: 2,
      speed: '20 ft., climb 20 ft.', cr: '0', source: 'Monster Manual 2014',
      tags: ['Undead', 'Turn Immunity'],
      aliases: ['crawling claw', 'crawling claws'],
    }),
    monster({
      id: 'skeleton', name: 'Skeleton', hp: 13, ac: 13, dex: 14, initMod: 2,
      speed: '30 ft.', cr: '1/4', source: 'Monster Manual 2014',
      tags: ['Undead', 'Vulnerable to bludgeoning'],
      aliases: ['skeleton', 'skeletons'],
    }),
    monster({
      id: 'giant-spider', name: 'Giant Spider', hp: 26, ac: 14, dex: 16, initMod: 3,
      speed: '30 ft., climb 30 ft.', cr: '1', source: 'Monster Manual 2014',
      tags: ['Beast', 'Web', 'Spider Climb'],
      aliases: ['giant spider'],
    }),
    monster({
      id: 'rug-of-smothering', name: 'Rug of Smothering', hp: 33, ac: 12, dex: 14, initMod: 2,
      speed: '10 ft.', cr: '2', source: 'Monster Manual 2014',
      tags: ['Construct', 'Smother', 'False Appearance'],
      aliases: ['rug of smothering'],
    }),
    monster({
      id: 'broom', name: 'Broom of Animated Attack', hp: 17, ac: 15, dex: 17, initMod: 3,
      speed: '0 ft., fly 50 ft. (hover)', cr: '1/4', source: 'Curse of Strahd Appendix D',
      tags: ['Construct', 'False Appearance'],
      aliases: ['broom of animated attack'],
    }),
    monster({
      id: 'flying-sword', name: 'Flying Sword', hp: 17, ac: 17, dex: 15, initMod: 2,
      speed: '0 ft., fly 50 ft. (hover)', cr: '1/4', source: 'Monster Manual 2014',
      tags: ['Construct', 'False Appearance'],
      aliases: ['flying sword', 'flying swords'],
    }),
    monster({
      id: 'vistani-thug', name: 'Vistani Thug', hp: 32, ac: 11, dex: 11, initMod: 0,
      speed: '30 ft.', cr: '1/2', source: 'Monster Manual 2014 Thug; CoS uses thug stats',
      tags: ['Humanoid', 'Pack Tactics'],
      aliases: ['vistani thug', 'vistani thugs'],
    }),
    monster({
      id: 'barovian-commoner', name: 'Barovian Commoner', hp: 4, ac: 10, dex: 10, initMod: 0,
      speed: '30 ft.', cr: '0', type: 'ally', source: 'Monster Manual 2014 Commoner',
      tags: ['Humanoid', 'Noncombatant'],
      aliases: ['barovian commoner', 'barovian commoners'],
    }),
    monster({
      id: 'black-cat', name: 'Black Cat', hp: 2, ac: 12, dex: 15, initMod: 2,
      speed: '40 ft., climb 30 ft.', cr: '0', type: 'ally', source: 'Monster Manual 2014 Cat',
      tags: ['Beast', 'Non-hostile'],
      aliases: ['black cat'],
    }),
    monster({
      id: 'phantom-warrior', name: 'Phantom Warrior', hp: 45, ac: 16, dex: 11, initMod: 0,
      speed: '30 ft.', cr: '3', source: 'Curse of Strahd Appendix D',
      tags: ['Undead', 'Spectral'],
      aliases: ['phantom warrior'],
    }),
    monster({
      id: 'pidlwick-ii', name: 'Pidlwick II', hp: 10, ac: 14, dex: 14, initMod: 2,
      speed: '30 ft.', cr: '1/4', source: 'Curse of Strahd Appendix D',
      tags: ['Construct'],
      aliases: ['pidlwick ii', 'pidlwick'],
    }),
    monster({
      id: 'guardian-portrait', name: 'Guardian Portrait', hp: 22, ac: 5, dex: 1, initMod: -5,
      speed: '0 ft.', cr: '1', source: 'Curse of Strahd Appendix D',
      tags: ['Construct', 'False Appearance'],
      aliases: ['guardian portrait'],
    }),
    monster({
      id: 'mongrelfolk', name: 'Mongrelfolk (Cyrus Belview)', hp: 26, ac: 11, dex: 9, initMod: -1,
      speed: '20 ft.', cr: '1/4', source: 'Curse of Strahd Appendix D',
      tags: ['Humanoid', 'Mongrelfolk'],
      aliases: ['mongrelfolk', 'cyrus belview', 'cyrus'],
    }),
    monster({
      id: 'red-dragon-wyrmling', name: 'Red Dragon Wyrmling', hp: 75, ac: 17, dex: 10, initMod: 0,
      speed: '30 ft., climb 30 ft., fly 60 ft.', cr: '4', source: 'Monster Manual 2014',
      tags: ['Dragon', 'Fire Breath'],
      aliases: ['red dragon wyrmling'],
    }),
    monster({
      id: 'nightmare', name: 'Nightmare', hp: 68, ac: 13, dex: 15, initMod: 2,
      speed: '60 ft., fly 90 ft.', cr: '3', source: 'Monster Manual 2014',
      tags: ['Fiend', 'Ethereal Stride'],
      aliases: ['nightmare'],
    }),
    monster({
      id: 'beucephalus', name: 'Beucephalus', hp: 104, ac: 13, dex: 15, initMod: 2,
      speed: '60 ft., fly 90 ft.', cr: '3', source: 'Curse of Strahd / Nightmare variant',
      tags: ['Fiend', 'Strahd mount'],
      aliases: ['beucephalus'],
    }),
    monster({
      id: 'heart-of-sorrow', name: 'Heart of Sorrow', hp: 50, ac: 15, dex: 10, initMod: 0,
      speed: '0 ft.', cr: '—', source: 'Curse of Strahd Castle Ravenloft K20',
      tags: ['Object', 'Absorbs damage for Strahd'],
      aliases: ['heart of sorrow'],
    }),
  ];

  const BY_ID = Object.fromEntries(MONSTERS.map((row) => [row.id, row]));

  const ENCOUNTER_MAP = [
    { match: /ezmerelda/i, presetId: 'ezmerelda' },
    { match: /rahadin/i, presetId: 'rahadin' },
    { match: /black cat/i, presetId: 'black-cat' },
    { match: /broom of animated attack/i, presetId: 'broom' },
    { match: /flying swords?/i, presetId: 'flying-sword' },
    { match: /barovian commoners?/i, presetId: 'barovian-commoner' },
    { match: /crawling claws?/i, presetId: 'crawling-claw' },
    { match: /shadows?/i, presetId: 'shadow' },
    { match: /swarms? of bats/i, presetId: 'swarm-of-bats' },
    { match: /crawling strahd zombie/i, presetId: 'crawling-strahd-zombie' },
    { match: /strahd zombie/i, presetId: 'strahd-zombie' },
    { match: /vistani thugs?/i, presetId: 'vistani-thug' },
    { match: /wights?/i, presetId: 'wight' },
    { match: /barovian witch/i, presetId: 'barovian-witch' },
    { match: /vampire spawn/i, presetId: 'vampire-spawn' },
    { match: /strahd von zarovich/i, presetId: 'strahd' },
    { match: /giant spider(?! cocoon)/i, presetId: 'giant-spider' },
  ];

  const NON_COMBAT = /blinsky toy|unseen servant|trinket|giant spider cocoon|no random encounter/i;

  global.RAVEN_COMBAT_MONSTERS = {
    MONSTERS,
    BY_ID,
    ENCOUNTER_MAP,
    NON_COMBAT,
    dexMod,
  };
})(window);
