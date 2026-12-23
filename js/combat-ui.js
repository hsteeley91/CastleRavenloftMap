/* Combat Mode drawer (DM) and spoiler-free initiative strip (Player View). */
(function (global) {
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    Object.keys(attrs || {}).forEach((key) => {
      const value = attrs[key];
      if (value == null || value === false) return;
      if (key === 'className') node.className = value;
      else if (key === 'text') node.textContent = value;
      else if (key === 'dataset') Object.keys(value).forEach((d) => { node.dataset[d] = value[d]; });
      else if (key.slice(0, 2) === 'on' && typeof value === 'function') node.addEventListener(key.slice(2).toLowerCase(), value);
      else node.setAttribute(key, value === true ? '' : String(value));
    });
    (children || []).forEach((child) => {
      if (child == null) return;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return node;
  }

  function createUi(options) {
    const isPlayer = !!options.isPlayer;
    const getCombat = options.getCombat;
    const commit = options.commit;
    const getPartyNames = options.getPartyNames || function () { return []; };
    const onEndCombat = options.onEndCombat || function () {};
    const Combat = global.RavenCombat;

    const drawer = document.getElementById('combatDrawer');
    const listEl = document.getElementById('combatantList');
    const playerBar = document.getElementById('playerInitiative');
    const playerList = document.getElementById('playerInitiativeList');
    let playerCollapsed = false;
    let lastEncounter = null;

    function combat() {
      return getCombat();
    }

    function mutate(fn) {
      const next = Combat.mergeCombat(combat());
      fn(next);
      commit(next);
    }

    function fillPresetSelect(query) {
      const select = document.getElementById('combatPresetSelect');
      if (!select) return;
      const q = String(query || '').trim().toLowerCase();
      const current = select.value;
      select.replaceChildren();
      Combat.PRESETS.forEach((preset) => {
        if (q && preset.name.toLowerCase().indexOf(q) === -1) return;
        const opt = document.createElement('option');
        opt.value = preset.id;
        opt.textContent = preset.name + ' · HP ' + preset.hp + ' · AC ' + preset.ac + ' · Init ' +
          (preset.initMod >= 0 ? '+' : '') + preset.initMod + ' · CR ' + preset.cr;
        select.appendChild(opt);
      });
      if (current && Array.from(select.options).some((o) => o.value === current)) select.value = current;
    }

    function hpBar(combatant) {
      const pct = combatant.maxHp ? Math.max(0, Math.min(100, (combatant.hp / combatant.maxHp) * 100)) : 0;
      const wrap = el('div', { className: 'hp-bar', dataset: { testid: 'hp-bar-' + combatant.id } });
      const fill = el('div', { className: 'hp-bar-fill' + (pct <= 50 ? ' bloodied' : pct <= 75 ? ' wounded' : '') });
      fill.style.width = pct + '%';
      wrap.appendChild(fill);
      return wrap;
    }

    function renderCombatant(combatant, currentId) {
      const defeated = Combat.isDefeated(combatant);
      const card = el('article', {
        className: 'combatant-card' +
          (combatant.id === currentId ? ' active-turn' : '') +
          (defeated ? ' defeated' : '') +
          (combatant.hidden ? ' hidden-foe' : ''),
        dataset: { testid: 'combatant-' + combatant.id, combatantName: combatant.name },
      });

      const head = el('div', { className: 'combatant-head' });
      const initInput = el('input', {
        className: 'init-input',
        type: 'number',
        value: combatant.initiative == null ? '' : String(combatant.initiative),
        'aria-label': 'Initiative for ' + combatant.name,
        dataset: { testid: 'init-' + slug(combatant.name) },
      });
      initInput.addEventListener('change', () => {
        mutate((c) => {
          const row = c.combatants.find((x) => x.id === combatant.id);
          if (!row) return;
          row.initiative = initInput.value === '' ? null : Number(initInput.value);
        });
      });

      const name = el('strong', { className: 'combatant-name', text: combatant.name });
      const type = el('span', { className: 'combatant-type type-' + combatant.type, text: combatant.type.toUpperCase() });
      head.appendChild(initInput);
      head.appendChild(name);
      head.appendChild(type);

      if (combatant.type === 'enemy') {
        const eye = el('button', {
          type: 'button',
          className: 'icon-btn' + (combatant.hidden ? ' is-hidden' : ''),
          title: combatant.hidden ? 'Hidden from players' : 'Visible to players',
          'aria-label': combatant.hidden ? 'Reveal ' + combatant.name + ' to players' : 'Hide ' + combatant.name + ' from players',
          dataset: { testid: 'hide-' + slug(combatant.name) },
          text: combatant.hidden ? '🙈' : '👁',
        });
        eye.addEventListener('click', () => {
          mutate((c) => {
            const row = c.combatants.find((x) => x.id === combatant.id);
            if (row) row.hidden = !row.hidden;
          });
        });
        head.appendChild(eye);
      }

      const remove = el('button', {
        type: 'button',
        className: 'icon-btn danger',
        'aria-label': 'Remove ' + combatant.name,
        dataset: { testid: 'remove-' + slug(combatant.name) },
        text: '×',
      });
      remove.addEventListener('click', () => mutate((c) => Combat.removeCombatant(c, combatant.id)));
      head.appendChild(remove);
      card.appendChild(head);
      if (combatant.cr || combatant.speed || (combatant.tags && combatant.tags.length)) {
        const metaBits = [];
        if (combatant.cr) metaBits.push('CR ' + combatant.cr);
        if (combatant.speed) metaBits.push(combatant.speed);
        if (combatant.tags && combatant.tags.length) metaBits.push(combatant.tags.join(', '));
        card.appendChild(el('p', {
          className: 'combatant-meta',
          text: metaBits.join(' · '),
          dataset: { testid: 'meta-' + slug(combatant.name) },
        }));
      }

      const vitals = el('div', { className: 'combatant-vitals' });
      const hpNow = el('input', {
        className: 'hp-input',
        type: 'number',
        value: String(combatant.hp),
        'aria-label': 'Current HP for ' + combatant.name,
        dataset: { testid: 'hp-' + slug(combatant.name) },
      });
      const hpMax = el('input', {
        className: 'hp-input',
        type: 'number',
        value: String(combatant.maxHp),
        'aria-label': 'Max HP for ' + combatant.name,
        dataset: { testid: 'maxhp-' + slug(combatant.name) },
      });
      hpNow.addEventListener('change', () => {
        mutate((c) => {
          const row = c.combatants.find((x) => x.id === combatant.id);
          if (!row) return;
          row.hp = Math.max(0, Number(hpNow.value) || 0);
        });
      });
      hpMax.addEventListener('change', () => {
        mutate((c) => {
          const row = c.combatants.find((x) => x.id === combatant.id);
          if (!row) return;
          row.maxHp = Math.max(1, Number(hpMax.value) || 1);
          if (row.hp > row.maxHp) row.hp = row.maxHp;
        });
      });
      vitals.appendChild(el('label', { className: 'mini-field' }, ['HP', hpNow, el('span', { text: '/' }), hpMax]));

      const ac = el('input', {
        className: 'ac-input',
        type: 'number',
        value: String(combatant.ac),
        'aria-label': 'AC for ' + combatant.name,
        dataset: { testid: 'ac-' + slug(combatant.name) },
      });
      ac.addEventListener('change', () => {
        mutate((c) => {
          const row = c.combatants.find((x) => x.id === combatant.id);
          if (row) row.ac = Math.max(0, Number(ac.value) || 0);
        });
      });
      vitals.appendChild(el('label', { className: 'ac-badge', dataset: { testid: 'ac-badge-' + slug(combatant.name) } }, [
        el('span', { className: 'ac-shield', text: '🛡' }),
        ac,
      ]));

      const temp = el('input', {
        className: 'hp-input',
        type: 'number',
        min: '0',
        value: String(combatant.tempHp || 0),
        'aria-label': 'Temp HP for ' + combatant.name,
        dataset: { testid: 'temphp-' + slug(combatant.name) },
      });
      temp.addEventListener('change', () => {
        mutate((c) => {
          const row = c.combatants.find((x) => x.id === combatant.id);
          if (row) row.tempHp = Math.max(0, Number(temp.value) || 0);
        });
      });
      vitals.appendChild(el('label', { className: 'mini-field' }, ['Temp', temp]));
      card.appendChild(vitals);
      card.appendChild(hpBar(combatant));

      const hpActions = el('div', { className: 'hp-actions' });
      [-1, -5, -10, 5].forEach((delta) => {
        const btn = el('button', {
          type: 'button',
          text: (delta > 0 ? '+' : '') + delta,
          dataset: { testid: 'hpdelta-' + slug(combatant.name) + '-' + delta },
        });
        btn.addEventListener('click', () => {
          mutate((c) => {
            const row = c.combatants.find((x) => x.id === combatant.id);
            if (row) Combat.applyHpDelta(row, delta);
          });
        });
        hpActions.appendChild(btn);
      });
      const quick = el('input', {
        className: 'quick-hp',
        type: 'number',
        placeholder: '±HP',
        'aria-label': 'Quick damage or heal for ' + combatant.name,
        dataset: { testid: 'quickhp-' + slug(combatant.name) },
      });
      const applyQuick = (sign) => {
        const n = Math.abs(Number(quick.value) || 0);
        if (!n) return;
        mutate((c) => {
          const row = c.combatants.find((x) => x.id === combatant.id);
          if (row) Combat.applyHpDelta(row, sign * n);
        });
        quick.value = '';
      };
      const dmgBtn = el('button', {
        type: 'button',
        text: 'Dmg',
        dataset: { testid: 'quick-dmg-' + slug(combatant.name) },
      });
      const healBtn = el('button', {
        type: 'button',
        text: 'Heal',
        dataset: { testid: 'quick-heal-' + slug(combatant.name) },
      });
      dmgBtn.addEventListener('click', () => applyQuick(-1));
      healBtn.addEventListener('click', () => applyQuick(1));
      hpActions.appendChild(quick);
      hpActions.appendChild(dmgBtn);
      hpActions.appendChild(healBtn);
      card.appendChild(hpActions);

      const chips = el('div', { className: 'condition-chips', dataset: { testid: 'conditions-' + slug(combatant.name) } });
      Combat.CONDITIONS.forEach((cond) => {
        const on = combatant.conditions.indexOf(cond) !== -1;
        const chip = el('button', {
          type: 'button',
          className: 'condition-chip' + (on ? ' on' : ''),
          text: cond,
          dataset: { testid: 'cond-' + slug(combatant.name) + '-' + cond },
        });
        chip.addEventListener('click', () => {
          mutate((c) => {
            const row = c.combatants.find((x) => x.id === combatant.id);
            if (!row) return;
            const idx = row.conditions.indexOf(cond);
            if (idx >= 0) row.conditions.splice(idx, 1);
            else row.conditions.push(cond);
          });
        });
        chips.appendChild(chip);
      });
      card.appendChild(chips);

      const note = el('input', {
        className: 'combatant-note',
        type: 'text',
        maxlength: '80',
        placeholder: "Note: Hex, Hunter's Mark…",
        value: combatant.note || '',
        dataset: { testid: 'note-' + slug(combatant.name) },
      });
      note.addEventListener('change', () => {
        mutate((c) => {
          const row = c.combatants.find((x) => x.id === combatant.id);
          if (row) row.note = note.value;
        });
      });
      card.appendChild(note);
      return card;
    }

    function slug(name) {
      return String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }

    function renderDm() {
      if (!drawer || !listEl) return;
      const c = Combat.mergeCombat(combat());
      drawer.classList.toggle('hidden', !c.panelOpen);
      document.getElementById('app').classList.toggle('combat-open', !!c.panelOpen);

      const roundEl = document.getElementById('combatRound');
      if (roundEl) roundEl.textContent = 'Round ' + (c.round || 1);

      const turnEl = document.getElementById('combatTurnLabel');
      const current = Combat.currentCombatant(c);
      if (turnEl) {
        turnEl.textContent = c.active
          ? ('Turn: ' + (current ? current.name : '—'))
          : 'Combat not started';
      }

      const startBtn = document.getElementById('btnStartCombat');
      if (startBtn) startBtn.disabled = !c.combatants.length || c.active;

      listEl.replaceChildren();
      if (!c.combatants.length) {
        listEl.appendChild(el('p', { className: 'hint', text: 'Add the party, a Ravenloft preset, or a custom combatant.' }));
      } else {
        const ordered = c.active ? c.combatants : Combat.sortedCombatants(c);
        ordered.forEach((row) => listEl.appendChild(renderCombatant(row, c.active ? c.currentId : null)));
      }

      const btn = document.getElementById('btnCombat');
      if (btn) {
        btn.classList.toggle('combat-running', !!c.active);
        btn.classList.toggle('active', !!c.panelOpen || !!c.active);
        btn.textContent = Combat.toolbarLabel(c);
        btn.setAttribute('aria-pressed', c.panelOpen ? 'true' : 'false');
      }
      const startToolbar = document.getElementById('btnStartCombatToolbar');
      if (startToolbar) {
        startToolbar.classList.toggle('combat-running', !!c.active);
        startToolbar.classList.toggle('active', !!c.active);
        startToolbar.textContent = Combat.startToolbarLabel(c);
      }
    }

    function renderPlayer() {
      if (!playerBar || !playerList) return;
      const payload = Combat.playerCombatPayload(combat());
      const active = payload && payload.active && Array.isArray(payload.combatants);
      playerBar.classList.toggle('hidden', !active);
      document.getElementById('app').classList.toggle('player-combat', !!active);
      if (!active) {
        playerList.replaceChildren();
        return;
      }
      const roundEl = document.getElementById('playerCombatRound');
      if (roundEl) roundEl.textContent = 'Round ' + (payload.round || 1);
      playerBar.classList.toggle('collapsed', playerCollapsed);
      playerList.replaceChildren();
      payload.combatants.forEach((row) => {
        const item = el('li', {
          className: 'player-init-item' +
            (row.id === payload.currentId ? ' active-turn' : '') +
            (row.status === 'Defeated' ? ' defeated' : ''),
          dataset: { testid: 'player-combatant-' + slug(row.name), playerName: row.name },
        });
        item.appendChild(el('span', { className: 'player-init-score', text: row.initiative == null ? '—' : String(row.initiative) }));
        item.appendChild(el('strong', { text: row.name }));
        if (row.type === 'enemy') {
          item.appendChild(el('span', {
            className: 'health-badge status-' + String(row.status || 'Healthy').toLowerCase(),
            text: row.status || 'Healthy',
            dataset: { testid: 'player-status-' + slug(row.name) },
          }));
        } else if (row.hp != null) {
          item.appendChild(el('span', {
            className: 'player-pc-hp',
            text: row.hp + '/' + row.maxHp + ' HP',
            dataset: { testid: 'player-hp-' + slug(row.name) },
          }));
        }
        (row.conditions || []).forEach((cond) => {
          item.appendChild(el('span', { className: 'condition-chip on', text: cond }));
        });
        if (row.note) item.appendChild(el('span', { className: 'player-note', text: row.note }));
        playerList.appendChild(item);
      });
    }

    function render() {
      if (isPlayer) renderPlayer();
      else renderDm();
    }

    function bindDm() {
      const btnCombat = document.getElementById('btnCombat');
      if (btnCombat) {
        btnCombat.addEventListener('click', () => {
          mutate((c) => { c.panelOpen = !c.panelOpen; });
        });
      }
      const startToolbar = document.getElementById('btnStartCombatToolbar');
      if (startToolbar) {
        startToolbar.addEventListener('click', () => {
          mutate((c) => {
            c.panelOpen = true;
            if (!c.active && c.combatants.length) Combat.startCombat(c);
          });
          const drawerEl = document.getElementById('combatDrawer');
          if (drawerEl) drawerEl.scrollTop = 0;
        });
      }
      const closeBtn = document.getElementById('btnCloseCombat');
      if (closeBtn) closeBtn.addEventListener('click', () => mutate((c) => { c.panelOpen = false; }));

      document.getElementById('btnStartCombat').addEventListener('click', () => mutate((c) => Combat.startCombat(c)));
      document.getElementById('btnNextTurn').addEventListener('click', () => mutate((c) => Combat.nextTurn(c)));
      document.getElementById('btnPrevTurn').addEventListener('click', () => mutate((c) => Combat.prevTurn(c)));
      document.getElementById('btnSortInitiative').addEventListener('click', () => mutate((c) => Combat.sortByInitiative(c)));
      document.getElementById('btnRollAllInit').addEventListener('click', () => {
        mutate((c) => {
          Combat.rollInitiative(c, (sides) => global.RavenDice.rollDie(sides));
          Combat.sortByInitiative(c);
        });
      });
      document.getElementById('btnEndCombat').addEventListener('click', () => {
        const result = Combat.endCombat(Combat.mergeCombat(combat()));
        onEndCombat(result.summary);
        commit(result.combat);
      });
      document.getElementById('btnClearDefeated').addEventListener('click', () => mutate((c) => Combat.clearDefeated(c)));
      document.getElementById('btnAddParty').addEventListener('click', () => {
        mutate((c) => Combat.addParty(c, getPartyNames()));
      });
      document.getElementById('btnAddPreset').addEventListener('click', () => {
        const id = document.getElementById('combatPresetSelect').value;
        const qty = document.getElementById('combatPresetQty').value;
        mutate((c) => Combat.addPreset(c, id, qty));
      });
      document.getElementById('combatPresetSearch').addEventListener('input', (ev) => fillPresetSelect(ev.target.value));
      document.getElementById('btnAddCustom').addEventListener('click', () => {
        const fields = {
          name: document.getElementById('customCombatName').value,
          type: document.getElementById('customCombatType').value,
          qty: document.getElementById('customCombatQty').value,
          maxHp: document.getElementById('customCombatHp').value,
          ac: document.getElementById('customCombatAc').value,
          initMod: document.getElementById('customCombatInitMod').value,
          initiative: document.getElementById('customCombatInit').value,
        };
        if (!String(fields.name || '').trim()) return;
        mutate((c) => Combat.addCustom(c, fields));
        document.getElementById('customCombatName').value = '';
      });

      const sendBtn = document.getElementById('btnSendToCombat');
      if (sendBtn) {
        sendBtn.addEventListener('click', () => {
          if (!lastEncounter) return;
          const autoRoll = document.getElementById('encounterAutoRoll');
          mutate((c) => {
            Combat.addEncounter(c, lastEncounter, {
              rollInit: !autoRoll || autoRoll.checked,
              rollDie: (sides) => global.RavenDice.rollDie(sides),
            });
          });
          const modal = document.getElementById('encounterModal');
          if (modal) modal.classList.add('hidden');
        });
      }
      fillPresetSelect('');
    }

    function bindPlayer() {
      const toggle = document.getElementById('btnTogglePlayerInit');
      if (toggle) {
        toggle.addEventListener('click', () => {
          playerCollapsed = !playerCollapsed;
          renderPlayer();
        });
      }
    }

    function setLastEncounter(result) {
      lastEncounter = result;
      const sendBtn = document.getElementById('btnSendToCombat');
      if (!sendBtn) return;
      const parsed = Combat.creaturesFromEncounter(result);
      sendBtn.classList.toggle('hidden', !parsed.combat);
      sendBtn.disabled = !parsed.combat;
      const autoRow = document.getElementById('encounterAutoRollRow');
      if (autoRow) autoRow.classList.toggle('hidden', !parsed.combat);
    }

    if (isPlayer) bindPlayer();
    else bindDm();

    return { render, setLastEncounter, slug };
  }

  global.RavenCombatUi = { createUi };
})(window);
