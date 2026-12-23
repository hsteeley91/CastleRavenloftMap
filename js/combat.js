/* Combat Mode state, Castle Ravenloft 5e presets, initiative, and player-safe payloads. */
(function (global) {
  const CONDITIONS = [
    'Blinded', 'Charmed', 'Deafened', 'Frightened', 'Grappled', 'Incapacitated',
    'Invisible', 'Paralyzed', 'Petrified', 'Poisoned', 'Prone', 'Restrained',
    'Stunned', 'Unconscious', 'Exhausted', 'Concentrating',
  ];

  const MONSTER_DATA = global.RAVEN_COMBAT_MONSTERS || { MONSTERS: [], BY_ID: {}, ENCOUNTER_MAP: [], NON_COMBAT: /$^/ };
  const PRESETS = MONSTER_DATA.MONSTERS;
  const PRESET_BY_ID = MONSTER_DATA.BY_ID;
  const ENCOUNTER_ALIASES = MONSTER_DATA.ENCOUNTER_MAP;
  const NON_COMBAT = MONSTER_DATA.NON_COMBAT;

  function uid() {
    return 'cbt-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  function clampInt(value, fallback) {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.trunc(n);
  }

  function emptyCombat() {
    return {
      panelOpen: false,
      active: false,
      round: 1,
      turnIndex: 0,
      currentId: null,
      combatants: [],
    };
  }

  function normalizeCombatant(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const maxHp = Math.max(1, clampInt(src.maxHp, 10));
    const hp = Math.max(0, Math.min(maxHp + 999, clampInt(src.hp, maxHp)));
    const type = src.type === 'pc' || src.type === 'ally' ? src.type : 'enemy';
    const conditions = Array.isArray(src.conditions)
      ? src.conditions.filter((c) => CONDITIONS.indexOf(c) !== -1)
      : [];
    const initiative = src.initiative === '' || src.initiative == null
      ? null
      : clampInt(src.initiative, null);
    return {
      id: String(src.id || uid()),
      name: String(src.name || 'Combatant').trim() || 'Combatant',
      type,
      hp,
      maxHp,
      tempHp: Math.max(0, clampInt(src.tempHp, 0)),
      ac: Math.max(0, clampInt(src.ac, 10)),
      initMod: clampInt(src.initMod, 0),
      initiative: initiative,
      conditions,
      note: String(src.note || '').slice(0, 80),
      hidden: type === 'enemy' ? !!src.hidden : false,
      presetId: src.presetId || null,
      speed: String(src.speed || ''),
      cr: src.cr == null ? '' : String(src.cr),
      tags: Array.isArray(src.tags) ? src.tags.slice(0, 6) : [],
    };
  }

  function mergeCombat(incoming) {
    const base = emptyCombat();
    if (!incoming || typeof incoming !== 'object') return base;
    base.panelOpen = !!incoming.panelOpen;
    base.active = !!incoming.active;
    base.round = Math.max(1, clampInt(incoming.round, 1));
    base.turnIndex = Math.max(0, clampInt(incoming.turnIndex, 0));
    base.currentId = incoming.currentId || null;
    base.combatants = Array.isArray(incoming.combatants)
      ? incoming.combatants.map(normalizeCombatant)
      : [];
    if (base.currentId && !base.combatants.some((c) => c.id === base.currentId)) {
      base.currentId = base.combatants[0] ? base.combatants[0].id : null;
    }
    if (base.turnIndex >= base.combatants.length) base.turnIndex = 0;
    return base;
  }

  function isDefeated(combatant) {
    if (!combatant || combatant.type === 'pc') return false;
    return combatant.hp <= 0;
  }

  function healthStatus(hp, maxHp) {
    const current = Math.max(0, Number(hp) || 0);
    const max = Math.max(1, Number(maxHp) || 1);
    if (current <= 0) return 'Defeated';
    const pct = (current / max) * 100;
    if (pct > 75) return 'Healthy';
    if (pct >= 51) return 'Wounded';
    return 'Bloodied';
  }

  function compareInitiative(a, b) {
    const ai = a.initiative == null ? -Infinity : a.initiative;
    const bi = b.initiative == null ? -Infinity : b.initiative;
    if (bi !== ai) return bi - ai;
    if (b.initMod !== a.initMod) return b.initMod - a.initMod;
    const byName = String(a.name).localeCompare(String(b.name), 'en', { sensitivity: 'base' });
    if (byName) return byName;
    return String(a.id).localeCompare(String(b.id));
  }

  function sortedCombatants(combat) {
    return (combat.combatants || []).slice().sort(compareInitiative);
  }

  function sortByInitiative(combat) {
    const currentId = combat.currentId;
    combat.combatants = sortedCombatants(combat);
    if (currentId) {
      const idx = combat.combatants.findIndex((c) => c.id === currentId);
      combat.turnIndex = idx >= 0 ? idx : 0;
      combat.currentId = combat.combatants[combat.turnIndex] ? combat.combatants[combat.turnIndex].id : null;
    } else {
      combat.turnIndex = 0;
      combat.currentId = combat.combatants[0] ? combat.combatants[0].id : null;
    }
    return combat;
  }

  function currentCombatant(combat) {
    if (!combat || !combat.combatants.length) return null;
    if (combat.currentId) {
      const found = combat.combatants.find((c) => c.id === combat.currentId);
      if (found) return found;
    }
    return combat.combatants[combat.turnIndex] || combat.combatants[0] || null;
  }

  function findNextIndex(combat, fromIndex, dir) {
    const list = combat.combatants;
    if (!list.length) return 0;
    const step = dir < 0 ? -1 : 1;
    let idx = fromIndex;
    for (let i = 0; i < list.length; i += 1) {
      idx = (idx + step + list.length) % list.length;
      if (!isDefeated(list[idx])) return idx;
    }
    return (fromIndex + step + list.length) % list.length;
  }

  function startCombat(combat) {
    sortByInitiative(combat);
    combat.active = true;
    combat.panelOpen = true;
    combat.round = 1;
    const firstAlive = combat.combatants.findIndex((c) => !isDefeated(c));
    combat.turnIndex = firstAlive >= 0 ? firstAlive : 0;
    combat.currentId = combat.combatants[combat.turnIndex] ? combat.combatants[combat.turnIndex].id : null;
    return combat;
  }

  function nextTurn(combat) {
    if (!combat.active || !combat.combatants.length) return combat;
    const from = combat.combatants.findIndex((c) => c.id === combat.currentId);
    const start = from >= 0 ? from : combat.turnIndex;
    const next = findNextIndex(combat, start, 1);
    if (next <= start) combat.round += 1;
    combat.turnIndex = next;
    combat.currentId = combat.combatants[next].id;
    return combat;
  }

  function prevTurn(combat) {
    if (!combat.active || !combat.combatants.length) return combat;
    const from = combat.combatants.findIndex((c) => c.id === combat.currentId);
    const start = from >= 0 ? from : combat.turnIndex;
    const prev = findNextIndex(combat, start, -1);
    if (prev >= start && combat.round > 1) combat.round -= 1;
    combat.turnIndex = prev;
    combat.currentId = combat.combatants[prev].id;
    return combat;
  }

  function rollInitiative(combat, rollDie) {
    const roller = typeof rollDie === 'function' ? rollDie : function () {
      return 1 + Math.floor(Math.random() * 20);
    };
    combat.combatants.forEach((c) => {
      if (c.initiative != null) return;
      c.initiative = roller(20) + (c.initMod || 0);
    });
    return combat;
  }

  function applyHpDelta(combatant, delta) {
    let amount = clampInt(delta, 0);
    if (!amount) return combatant;
    if (amount < 0) {
      let dmg = -amount;
      const temp = combatant.tempHp || 0;
      if (temp > 0) {
        const absorbed = Math.min(temp, dmg);
        combatant.tempHp = temp - absorbed;
        dmg -= absorbed;
      }
      combatant.hp = Math.max(0, combatant.hp - dmg);
    } else {
      combatant.hp = Math.min(combatant.maxHp, combatant.hp + amount);
    }
    return combatant;
  }

  function existingNames(combat) {
    return (combat.combatants || []).map((c) => c.name);
  }

  function numberedNames(baseName, qty, names) {
    const base = String(baseName || 'Combatant').trim() || 'Combatant';
    const count = Math.max(1, clampInt(qty, 1));
    const taken = new Set(names || []);
    const out = [];
    if (count === 1 && !taken.has(base)) {
      return [base];
    }
    let n = 1;
    while (out.length < count) {
      const candidate = base + ' ' + n;
      if (!taken.has(candidate)) {
        out.push(candidate);
        taken.add(candidate);
      }
      n += 1;
      if (n > 200) break;
    }
    return out;
  }

  function makeCombatant(fields) {
    return normalizeCombatant(Object.assign({ id: uid() }, fields));
  }

  function addCombatants(combat, list) {
    (list || []).forEach((item) => combat.combatants.push(normalizeCombatant(item)));
    return combat;
  }

  function addPreset(combat, presetId, qty) {
    const preset = PRESET_BY_ID[presetId];
    if (!preset) return [];
    const names = numberedNames(preset.name, qty, existingNames(combat));
    const added = names.map((name) => makeCombatant({
      name,
      type: preset.type || 'enemy',
      hp: preset.hp,
      maxHp: preset.hp,
      ac: preset.ac,
      initMod: preset.initMod,
      presetId: preset.id,
      speed: preset.speed,
      cr: preset.cr,
      tags: preset.tags,
    }));
    addCombatants(combat, added);
    return added;
  }

  function addCustom(combat, fields) {
    const qty = Math.max(1, clampInt(fields.qty, 1));
    const maxHp = Math.max(1, clampInt(fields.maxHp, 10));
    const names = numberedNames(fields.name, qty, existingNames(combat));
    const initDirect = fields.initiative === '' || fields.initiative == null
      ? null
      : clampInt(fields.initiative, null);
    const added = names.map((name) => makeCombatant({
      name,
      type: fields.type || 'enemy',
      hp: maxHp,
      maxHp,
      ac: clampInt(fields.ac, 10),
      initMod: clampInt(fields.initMod, 0),
      initiative: initDirect,
    }));
    addCombatants(combat, added);
    return added;
  }

  const PARTY_DEFAULTS = {
    Ismark: { type: 'ally', hp: 58, ac: 17, initMod: 1, cr: '3', speed: '30 ft.', tags: ['Veteran', 'Ally'] },
    Ireena: { type: 'ally', hp: 14, ac: 15, initMod: 1, cr: '1/8', speed: '30 ft.', tags: ['Noble', 'Ally'] },
  };

  function addParty(combat, partyNames) {
    const names = Array.isArray(partyNames) ? partyNames : [];
    const present = new Set(combat.combatants.map((c) => c.name));
    const added = [];
    names.forEach((name) => {
      if (present.has(name)) return;
      const preset = PARTY_DEFAULTS[name] || { type: 'pc', hp: 1, ac: 10, initMod: 0 };
      const member = makeCombatant({
        name,
        type: preset.type,
        hp: preset.hp,
        maxHp: preset.hp,
        ac: preset.ac,
        initMod: preset.initMod,
        cr: preset.cr || '',
        speed: preset.speed || '',
        tags: preset.tags || [],
      });
      combat.combatants.push(member);
      added.push(member);
      present.add(name);
    });
    return added;
  }

  function removeCombatant(combat, id) {
    const idx = combat.combatants.findIndex((c) => c.id === id);
    if (idx < 0) return combat;
    const wasCurrent = combat.currentId === id;
    combat.combatants.splice(idx, 1);
    if (!combat.combatants.length) {
      combat.currentId = null;
      combat.turnIndex = 0;
      return combat;
    }
    if (wasCurrent) {
      const next = findNextIndex(combat, Math.max(0, idx - 1), 1);
      combat.turnIndex = next;
      combat.currentId = combat.combatants[next].id;
    } else if (combat.currentId) {
      combat.turnIndex = Math.max(0, combat.combatants.findIndex((c) => c.id === combat.currentId));
    }
    return combat;
  }

  function clearDefeated(combat) {
    const keepCurrent = combat.currentId;
    combat.combatants = combat.combatants.filter((c) => !isDefeated(c) || c.id === keepCurrent);
    if (keepCurrent && !combat.combatants.some((c) => c.id === keepCurrent)) {
      combat.turnIndex = 0;
      combat.currentId = combat.combatants[0] ? combat.combatants[0].id : null;
    } else if (keepCurrent) {
      combat.turnIndex = Math.max(0, combat.combatants.findIndex((c) => c.id === keepCurrent));
    }
    return combat;
  }

  function parseEncounterCount(text) {
    const match = String(text || '').trim().match(/^(\d+)\s+(.+)$/);
    if (match) return { count: Number(match[1]), label: match[2] };
    return { count: 1, label: String(text || '').trim() };
  }

  function creaturesFromEncounter(result) {
    if (!result || !result.triggered) return { combat: false, reason: 'No encounter to send.', groups: [] };
    const resolved = String(result.resolved || result.formula || '').trim();
    if (!resolved || NON_COMBAT.test(resolved)) {
      return { combat: false, reason: 'This roll is not a combat encounter.', groups: [] };
    }
    const parsed = parseEncounterCount(resolved);
    const alias = ENCOUNTER_ALIASES.find((row) => row.match.test(parsed.label) || row.match.test(resolved));
    if (!alias) {
      return {
        combat: true,
        groups: [{
          name: parsed.label || resolved,
          qty: result.enemyCount || parsed.count || 1,
          type: 'enemy',
          maxHp: 10,
          ac: 10,
          initMod: 0,
        }],
      };
    }
    const preset = PRESET_BY_ID[alias.presetId];
    const qty = result.enemyCount || parsed.count || 1;
    return {
      combat: true,
      groups: [{
        presetId: preset.id,
        name: preset.name,
        qty,
        type: preset.type || 'enemy',
        maxHp: preset.hp,
        ac: preset.ac,
        initMod: preset.initMod,
        speed: preset.speed,
        cr: preset.cr,
        tags: preset.tags,
      }],
    };
  }

  function addEncounter(combat, result, options) {
    const opts = options || {};
    const parsed = creaturesFromEncounter(result);
    if (!parsed.combat) return parsed;
    parsed.groups.forEach((group) => {
      if (group.presetId) addPreset(combat, group.presetId, group.qty);
      else addCustom(combat, group);
    });
    combat.panelOpen = true;
    if (opts.rollInit) {
      rollInitiative(combat, opts.rollDie);
      sortByInitiative(combat);
    }
    if (opts.start) startCombat(combat);
    return parsed;
  }

  function playerCombatPayload(combat) {
    const src = combat && typeof combat === 'object' ? combat : emptyCombat();
    if (!src.active) {
      return { active: false, round: 1, currentId: null, combatants: [] };
    }
    const list = Array.isArray(src.combatants) ? src.combatants.slice() : [];
    list.sort(compareInitiative);
    const visible = list.filter((c) => !(c.type === 'enemy' && c.hidden));
    const currentId = src.currentId || null;
    const currentVisible = visible.some((c) => c.id === currentId);
    return {
      active: true,
      round: Math.max(1, clampInt(src.round, 1)),
      currentId: currentVisible ? currentId : null,
      combatants: visible.map((c) => {
        const type = c.type === 'pc' || c.type === 'ally' ? c.type : 'enemy';
        const conditions = Array.isArray(c.conditions)
          ? c.conditions.filter((cond) => CONDITIONS.indexOf(cond) !== -1)
          : [];
        const initiative = c.initiative === '' || c.initiative == null ? null : clampInt(c.initiative, null);
        const alreadySafe = (type === 'enemy' || type === 'ally') && c.status && c.hp == null;
        const row = {
          id: String(c.id || ''),
          name: String(c.name || 'Combatant'),
          type,
          initiative,
          conditions,
          note: type === 'enemy' ? '' : String(c.note || ''),
          status: type === 'pc' ? '' : (alreadySafe ? c.status : healthStatus(c.hp, c.maxHp)),
        };
        if (type === 'pc') {
          row.note = String(c.note || '');
        }
        return row;
      }),
    };
  }

  function combatSummary(combat) {
    const list = combat.combatants || [];
    const defeated = list.filter((c) => c.type === 'enemy' && isDefeated(c)).map((c) => c.name);
    const standing = list.filter((c) => !isDefeated(c)).map((c) => c.name);
    const bits = [
      'Combat ended after ' + (combat.round || 1) + ' round' + ((combat.round || 1) === 1 ? '' : 's') + '.',
    ];
    if (defeated.length) bits.push('Defeated: ' + defeated.join(', ') + '.');
    if (standing.length) bits.push('Still standing: ' + standing.join(', ') + '.');
    bits.push(list.length + ' combatant' + (list.length === 1 ? '' : 's') + ' tracked.');
    return {
      timestamp: new Date().toISOString(),
      rounds: combat.round || 1,
      combatantCount: list.length,
      defeated,
      standing,
      combatants: list.map((c) => ({
        name: c.name,
        type: c.type,
        hp: c.hp,
        maxHp: c.maxHp,
        defeated: isDefeated(c),
      })),
      text: bits.join(' '),
    };
  }

  function endCombat(combat) {
    const summary = combatSummary(combat);
    const next = emptyCombat();
    next.panelOpen = false;
    return { combat: next, summary };
  }

  function toolbarLabel(combat) {
    if (!combat || !combat.active) return 'Start Combat';
    const current = currentCombatant(combat);
    const turn = current ? current.name : '—';
    return 'Combat · Round ' + combat.round + ' · ' + turn;
  }

  global.RavenCombat = {
    CONDITIONS,
    PRESETS,
    PRESET_BY_ID,
    emptyCombat,
    mergeCombat,
    normalizeCombatant,
    isDefeated,
    healthStatus,
    compareInitiative,
    sortedCombatants,
    sortByInitiative,
    currentCombatant,
    startCombat,
    nextTurn,
    prevTurn,
    rollInitiative,
    applyHpDelta,
    numberedNames,
    addPreset,
    addCustom,
    addParty,
    removeCombatant,
    clearDefeated,
    creaturesFromEncounter,
    addEncounter,
    playerCombatPayload,
    combatSummary,
    endCombat,
    toolbarLabel,
  };
})(window);
