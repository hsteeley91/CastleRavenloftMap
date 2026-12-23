/* Dice helpers for castle encounter checks and creature-count rolls. */
(function (global) {
  const DICE_RE = /(\d+)d(\d+)([+-]\d+)?/gi;

  const SINGULARS = {
    'flying swords': 'flying sword',
    'Barovian commoners': 'Barovian commoner',
    'crawling claws': 'crawling claw',
    shadows: 'shadow',
    'swarms of bats': 'swarm of bats',
    'Vistani thugs': 'Vistani thug',
    wights: 'wight',
    'vampire spawn': 'vampire spawn',
  };

  let forcedFaces = [];

  function forceRolls(faces) {
    forcedFaces = Array.isArray(faces) ? faces.slice() : [];
  }

  function rollDie(sides) {
    const n = Number(sides);
    if (!Number.isInteger(n) || n < 1) {
      throw new Error('Invalid die size: ' + sides);
    }
    if (forcedFaces.length) {
      const forced = Number(forcedFaces.shift());
      if (!Number.isFinite(forced)) return 1;
      return Math.min(n, Math.max(1, Math.floor(forced)));
    }
    return 1 + Math.floor(Math.random() * n);
  }

  function parseExpression(expr) {
    const match = String(expr || '').trim().match(/^(\d+)d(\d+)([+-]\d+)?$/i);
    if (!match) return null;
    const count = Number(match[1]);
    const sides = Number(match[2]);
    const modifier = match[3] ? Number(match[3]) : 0;
    if (!count || !sides) return null;
    return {
      expression: count + 'd' + sides + (match[3] || ''),
      count,
      sides,
      modifier,
    };
  }

  function formatBreakdown(roll) {
    const faces = '[' + roll.faces.join(', ') + ']';
    if (!roll.modifier) {
      return roll.expression + ' → ' + faces + ' = ' + roll.total;
    }
    const signed = (roll.modifier > 0 ? '+' : '') + roll.modifier;
    return roll.expression + ' → ' + faces + signed + ' = ' + roll.total;
  }

  function rollExpression(expr) {
    const parsed = parseExpression(expr);
    if (!parsed) throw new Error('Invalid dice expression: ' + expr);
    const faces = [];
    for (let i = 0; i < parsed.count; i += 1) faces.push(rollDie(parsed.sides));
    const diceTotal = faces.reduce((sum, face) => sum + face, 0);
    const roll = {
      expression: parsed.expression,
      count: parsed.count,
      sides: parsed.sides,
      modifier: parsed.modifier,
      faces,
      total: diceTotal + parsed.modifier,
    };
    roll.breakdown = formatBreakdown(roll);
    return roll;
  }

  function nounForCount(noun, count) {
    const label = String(noun || '').trim();
    if (count !== 1) return label;
    if (Object.prototype.hasOwnProperty.call(SINGULARS, label)) return SINGULARS[label];
    if (/spawn$/i.test(label)) return label;
    if (/s$/i.test(label) && !/ss$/i.test(label)) return label.replace(/s$/i, '');
    return label;
  }

  function findDiceExpressions(text) {
    const source = String(text || '');
    const found = [];
    const re = new RegExp(DICE_RE.source, 'gi');
    let match = re.exec(source);
    while (match) {
      found.push(match[0]);
      match = re.exec(source);
    }
    return found;
  }

  function resolveEncounter(text) {
    const formula = String(text || '');
    const expressions = findDiceExpressions(formula);
    if (!expressions.length) {
      return {
        formula,
        resolved: formula,
        enemyCount: null,
        rolls: [],
        breakdown: '',
      };
    }

    const rolls = expressions.map((expr) => rollExpression(expr));
    const leading = formula.match(/^(\d+d\d+(?:[+-]\d+)?)\s+(.+)$/i);
    if (leading && rolls.length === 1) {
      const enemyCount = rolls[0].total;
      const noun = nounForCount(leading[2], enemyCount);
      return {
        formula,
        resolved: enemyCount + ' ' + noun,
        enemyCount,
        rolls,
        breakdown: rolls[0].breakdown,
      };
    }

    let resolved = formula;
    rolls.forEach((roll) => {
      resolved = resolved.replace(roll.expression, String(roll.total));
    });
    return {
      formula,
      resolved,
      enemyCount: rolls.reduce((sum, roll) => sum + roll.total, 0),
      rolls,
      breakdown: rolls.map((roll) => roll.breakdown).join(' · '),
    };
  }

  function formatEncounterText(parts) {
    const bits = [];
    if (parts.d20 != null) bits.push('d20 = ' + parts.d20);
    if (!parts.triggered) {
      return bits.join(' · ') + '. No random encounter.';
    }
    if (parts.d12 != null && parts.d8 != null && parts.total != null) {
      bits.push('d12+d8 = ' + parts.d12 + '+' + parts.d8 + ' = ' + parts.total);
    }
    if (parts.resolved) bits.push(parts.resolved);
    if (parts.breakdown) bits.push(parts.breakdown);
    return bits.join(' · ');
  }

  global.RavenDice = {
    DICE_RE,
    SINGULARS,
    forceRolls,
    rollDie,
    parseExpression,
    rollExpression,
    findDiceExpressions,
    resolveEncounter,
    formatBreakdown,
    formatEncounterText,
    nounForCount,
  };
})(window);
