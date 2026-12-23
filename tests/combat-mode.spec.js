const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const ARTIFACTS = '/opt/cursor/artifacts';

async function clearState(page) {
  await page.goto('/');
  await page.getByTestId('castle-map').waitFor();
  await page.evaluate(async () => {
    localStorage.removeItem('ravenloft-map-v1');
    localStorage.removeItem('ravenloft-session-v1');
    if (window.RavenReferences && window.RavenReferences.clearAll) {
      await window.RavenReferences.clearAll();
    }
  });
}

function watchConsole(page) {
  const errors = [];
  page.on('pageerror', (err) => errors.push(String(err)));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  return errors;
}

test.describe('Combat Mode', () => {
  test('DM tracker, player spoiler-free strip, save codes, and session log', async ({ browser }) => {
    test.setTimeout(180000);
    fs.mkdirSync(ARTIFACTS, { recursive: true });

    const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    const dm = await context.newPage();
    const dmErrors = watchConsole(dm);
    await dm.setViewportSize({ width: 1366, height: 768 });
    await clearState(dm);
    await dm.reload();
    await expect(dm.getByTestId('castle-map')).toBeVisible();

    const helpers = await dm.evaluate(() => {
      const healthy = window.RavenCombat.healthStatus(30, 30);
      const wounded = window.RavenCombat.healthStatus(20, 30);
      const bloodied = window.RavenCombat.healthStatus(15, 30);
      const defeated = window.RavenCombat.healthStatus(0, 30);
      const encounter = window.RavenCombat.creaturesFromEncounter({
        triggered: true,
        resolved: '4 Vistani thugs',
        enemyCount: 4,
      });
      const old = window.RavenCombat.mergeCombat(undefined);
      return { healthy, wounded, bloodied, defeated, encounter, old };
    });
    expect(helpers.healthy).toBe('Healthy');
    expect(helpers.wounded).toBe('Wounded');
    expect(helpers.bloodied).toBe('Bloodied');
    expect(helpers.defeated).toBe('Defeated');
    expect(helpers.encounter.groups[0].qty).toBe(4);
    expect(helpers.encounter.groups[0].presetId).toBe('vistani-thug');
    expect(helpers.old.combatants).toEqual([]);

    const verified = await dm.evaluate(() => {
      const byId = window.RAVEN_COMBAT_MONSTERS.BY_ID;
      const pick = (id) => {
        const row = byId[id];
        return { ac: row.ac, hp: row.hp, initMod: row.initMod, speed: row.speed, cr: row.cr };
      };
      return {
        witch: pick('barovian-witch'),
        broom: pick('broom'),
        ezmerelda: pick('ezmerelda'),
        portrait: pick('guardian-portrait'),
        mongrelfolk: pick('mongrelfolk'),
        pidlwick: pick('pidlwick-ii'),
        phantom: pick('phantom-warrior'),
        rahadin: pick('rahadin'),
        strahd: pick('strahd'),
        zombie: pick('strahd-zombie'),
        armor: pick('strahd-animated-armor'),
        spawn: pick('vampire-spawn'),
        wight: pick('wight'),
        shadow: pick('shadow'),
        claw: pick('crawling-claw'),
        spider: pick('giant-spider'),
        bats: pick('swarm-of-bats'),
        cat: pick('black-cat'),
        gargoyle: pick('gargoyle'),
        animated: pick('animated-armor'),
        ghoul: pick('ghoul'),
        ghast: pick('ghast'),
        hound: pick('hell-hound'),
        golem: pick('iron-golem'),
        rug: pick('rug-of-smothering'),
        skeleton: pick('skeleton'),
        specter: pick('specter'),
        wraith: pick('wraith'),
        wyrmling: pick('red-dragon-wyrmling'),
        nightmare: pick('nightmare'),
        beucephalus: pick('beucephalus'),
        sword: pick('flying-sword'),
        commoner: pick('barovian-commoner'),
      };
    });
    expect(verified.witch).toEqual({ ac: 10, hp: 16, initMod: 0, speed: '30 ft.', cr: '1/2' });
    expect(verified.broom).toEqual({ ac: 15, hp: 17, initMod: 3, speed: '0 ft., fly 50 ft. (hover)', cr: '1/4' });
    expect(verified.ezmerelda).toEqual({ ac: 17, hp: 82, initMod: 4, speed: '30 ft.', cr: '8' });
    expect(verified.portrait).toEqual({ ac: 5, hp: 22, initMod: -5, speed: '0 ft.', cr: '1' });
    expect(verified.mongrelfolk).toEqual({ ac: 11, hp: 26, initMod: -1, speed: '20 ft.', cr: '1/4' });
    expect(verified.pidlwick).toEqual({ ac: 14, hp: 10, initMod: 2, speed: '30 ft.', cr: '1/4' });
    expect(verified.phantom).toEqual({ ac: 16, hp: 45, initMod: 0, speed: '30 ft.', cr: '3' });
    expect(verified.rahadin).toEqual({ ac: 18, hp: 135, initMod: 6, speed: '35 ft.', cr: '10' });
    expect(verified.strahd).toEqual({ ac: 16, hp: 144, initMod: 4, speed: '30 ft.', cr: '15' });
    expect(verified.zombie).toEqual({ ac: 8, hp: 30, initMod: -2, speed: '20 ft.', cr: '1' });
    expect(verified.armor).toEqual({ ac: 21, hp: 112, initMod: 1, speed: '30 ft.', cr: '6' });
    expect(verified.spawn).toMatchObject({ ac: 15, hp: 82, initMod: 3 });
    expect(verified.wight).toMatchObject({ ac: 14, hp: 45, initMod: 2 });
    expect(verified.shadow).toMatchObject({ ac: 12, hp: 16, initMod: 2 });
    expect(verified.claw).toMatchObject({ ac: 12, hp: 2, initMod: 2 });
    expect(verified.spider).toMatchObject({ ac: 14, hp: 26, initMod: 3 });
    expect(verified.bats).toMatchObject({ ac: 12, hp: 22, initMod: 2 });
    expect(verified.cat).toMatchObject({ ac: 12, hp: 2, initMod: 2 });
    expect(verified.gargoyle).toMatchObject({ ac: 15, hp: 52, initMod: 0 });
    expect(verified.animated).toMatchObject({ ac: 18, hp: 33, initMod: 0 });
    expect(verified.ghoul).toMatchObject({ ac: 12, hp: 22, initMod: 2 });
    expect(verified.ghast).toMatchObject({ ac: 13, hp: 36, initMod: 3 });
    expect(verified.hound).toMatchObject({ ac: 15, hp: 45, initMod: 1 });
    expect(verified.golem).toMatchObject({ ac: 20, hp: 210, initMod: -1 });
    expect(verified.rug).toMatchObject({ ac: 12, hp: 33, initMod: 2 });
    expect(verified.skeleton).toMatchObject({ ac: 13, hp: 13, initMod: 2 });
    expect(verified.specter).toMatchObject({ ac: 12, hp: 22, initMod: 2 });
    expect(verified.wraith).toMatchObject({ ac: 13, hp: 67, initMod: 3 });
    expect(verified.wyrmling).toMatchObject({ ac: 17, hp: 75, initMod: 0 });
    expect(verified.nightmare).toMatchObject({ ac: 13, hp: 68, initMod: 2 });
    expect(verified.beucephalus).toMatchObject({ ac: 13, hp: 104, initMod: 2 });
    expect(verified.sword).toMatchObject({ ac: 17, hp: 17, initMod: 2 });
    expect(verified.commoner).toMatchObject({ ac: 10, hp: 4, initMod: 0 });

    await expect(dm.getByTestId('btn-combat')).toHaveText('Start Combat');
    await expect(dm.getByTestId('btn-start-combat-toolbar')).toHaveCount(0);
    await dm.getByTestId('btn-combat').click();
    await expect(dm.getByTestId('combat-drawer')).toBeVisible();
    await expect(dm.getByTestId('combat-round')).toHaveText('Round 1');

    await dm.getByTestId('btn-add-party').click();
    await expect(dm.getByTestId('combatant-list')).toContainText('Ismark');
    await expect(dm.getByTestId('combatant-list')).toContainText('Ireena');
    await expect(dm.getByTestId('hp-dina')).toHaveCount(0);
    await expect(dm.getByTestId('maxhp-dina')).toHaveCount(0);
    await expect(dm.getByTestId('temphp-dina')).toHaveCount(0);
    await expect(dm.getByTestId('hpdelta-dina--1')).toHaveCount(0);
    await expect(dm.locator('[data-combatant-name="Dina"] .hp-bar')).toHaveCount(0);
    await expect(dm.getByTestId('cond-dina-Concentrating')).toBeVisible();
    await expect(dm.getByTestId('note-dina')).toBeVisible();
    await expect(dm.getByTestId('hp-ismark')).toHaveValue('58');
    await expect(dm.getByTestId('ac-ismark')).toHaveValue('17');
    await expect(dm.getByTestId('hp-ireena')).toHaveValue('14');
    await expect(dm.getByTestId('ac-ireena')).toHaveValue('15');
    await expect.poll(async () => dm.evaluate(() => {
      const combat = window.RAVEN_APP.getState().combat;
      const byName = Object.fromEntries(combat.combatants.map((c) => [c.name, c]));
      return {
        dina: byName.Dina && byName.Dina.type,
        ismark: byName.Ismark && { type: byName.Ismark.type, hp: byName.Ismark.hp, ac: byName.Ismark.ac, initMod: byName.Ismark.initMod },
        ireena: byName.Ireena && { type: byName.Ireena.type, hp: byName.Ireena.hp, ac: byName.Ireena.ac, initMod: byName.Ireena.initMod },
      };
    })).toEqual({
      dina: 'pc',
      ismark: { type: 'ally', hp: 58, ac: 17, initMod: 1 },
      ireena: { type: 'ally', hp: 14, ac: 15, initMod: 1 },
    });

    await dm.getByTestId('combat-preset-search').fill('Strahd Zombie');
    await dm.getByTestId('combat-preset-select').selectOption('strahd-zombie');
    await dm.getByTestId('combat-preset-qty').fill('2');
    await dm.getByTestId('btn-add-preset').click();
    await expect(dm.getByTestId('combatant-list')).toContainText('Strahd Zombie 1');
    await expect(dm.getByTestId('combatant-list')).toContainText('Strahd Zombie 2');

    await dm.getByTestId('combat-preset-search').fill('Vampire Spawn');
    await dm.getByTestId('combat-preset-select').selectOption('vampire-spawn');
    await dm.getByTestId('combat-preset-qty').fill('1');
    await dm.getByTestId('btn-add-preset').click();
    await expect(dm.getByTestId('combatant-list')).toContainText('Vampire Spawn');

    await dm.getByTestId('combat-preset-search').fill('Gargoyle');
    await dm.getByTestId('combat-preset-select').selectOption('gargoyle');
    await dm.getByTestId('btn-add-preset').click();
    await expect(dm.getByTestId('combatant-list')).toContainText('Gargoyle');

    await dm.locator('#btnCloseCombat').click();
    await dm.evaluate(() => window.RavenDice.forceRolls([20, 12, 2, 3]));
    await dm.getByTestId('btn-encounter').click();
    await dm.getByTestId('btn-roll-encounter').click();
    await expect(dm.getByTestId('encounter-count')).toHaveText('4 Vistani thugs');
    await expect(dm.getByTestId('btn-send-to-combat')).toBeVisible();
    await expect(dm.getByTestId('btn-send-to-combat')).toHaveText('Start Combat with These Enemies →');
    await dm.getByTestId('encounter-auto-roll').uncheck();
    await dm.getByTestId('btn-send-to-combat').click();
    await expect(dm.getByTestId('combat-drawer')).toBeVisible();
    await expect(dm.getByTestId('combatant-list')).toContainText('Vistani Thug 1');
    await expect(dm.getByTestId('combatant-list')).toContainText('Vistani Thug 4');
    await expect(dm.getByTestId('meta-vistani-thug-1')).toContainText('CR 1/2');
    await expect.poll(async () => dm.evaluate(() => {
      const row = window.RAVEN_APP.getState().combat.combatants.find((c) => c.name === 'Vistani Thug 1');
      return row && { hp: row.hp, ac: row.ac, initMod: row.initMod };
    })).toEqual({ hp: 32, ac: 11, initMod: 0 });

    await dm.getByTestId('init-ismark').fill('22', { force: true });
    await dm.getByTestId('init-ismark').dispatchEvent('change');
    await dm.getByTestId('init-ireena').fill('18');
    await dm.getByTestId('init-ireena').dispatchEvent('change');
    await dm.getByTestId('init-dina').fill('12');
    await dm.getByTestId('init-dina').dispatchEvent('change');
    await dm.getByTestId('init-justinia').fill('11');
    await dm.getByTestId('init-justinia').dispatchEvent('change');
    await dm.getByTestId('init-topsy').fill('10');
    await dm.getByTestId('init-topsy').dispatchEvent('change');
    await dm.getByTestId('init-cliagh').fill('9');
    await dm.getByTestId('init-cliagh').dispatchEvent('change');
    await dm.getByTestId('init-vito').fill('8');
    await dm.getByTestId('init-vito').dispatchEvent('change');

    await dm.evaluate(() => window.RavenDice.forceRolls([15, 14, 13, 7, 6, 5, 4, 3]));
    await dm.getByTestId('btn-roll-all-init').click();
    await dm.getByTestId('btn-sort-initiative').click();

    const order = await dm.evaluate(() => window.RAVEN_APP.getState().combat.combatants.map((c) => c.name + ':' + c.initiative));
    expect(order[0]).toMatch(/^Ismark:22$/);

    await dm.getByTestId('btn-start-combat').click();
    await expect(dm.getByTestId('combat-turn-label')).toContainText('Ismark');
    await expect(dm.getByTestId('btn-combat')).toHaveText('Combat · Round 1 · Ismark');

    await dm.getByTestId('ac-strahd-zombie-1').fill('9');
    await dm.getByTestId('ac-strahd-zombie-1').dispatchEvent('change');
    await expect.poll(async () => dm.evaluate(() => {
      const row = window.RAVEN_APP.getState().combat.combatants.find((c) => c.name === 'Strahd Zombie 1');
      return row && row.ac;
    })).toBe(9);

    await dm.getByTestId('hpdelta-strahd-zombie-1--10').click();
    await dm.getByTestId('hpdelta-strahd-zombie-1--10').click();
    await expect(dm.getByTestId('hp-strahd-zombie-1')).toHaveValue('10');
    const bloodied = await dm.evaluate(() => {
      const row = window.RAVEN_APP.getState().combat.combatants.find((c) => c.name === 'Strahd Zombie 1');
      return window.RavenCombat.healthStatus(row.hp, row.maxHp);
    });
    expect(bloodied).toBe('Bloodied');

    await dm.getByTestId('quickhp-strahd-zombie-1').fill('5');
    await dm.getByTestId('quick-heal-strahd-zombie-1').click();
    await expect(dm.getByTestId('hp-strahd-zombie-1')).toHaveValue('15');
    await dm.getByTestId('quickhp-strahd-zombie-1').fill('15');
    await dm.getByTestId('quick-dmg-strahd-zombie-1').click();
    await expect(dm.getByTestId('hp-strahd-zombie-1')).toHaveValue('0');
    await expect(dm.locator('[data-combatant-name="Strahd Zombie 1"]')).toHaveClass(/defeated/);

    await dm.getByTestId('cond-vampire-spawn-Poisoned').click();
    await dm.getByTestId('cond-vampire-spawn-Prone').click();
    await dm.getByTestId('cond-ismark-Concentrating').click();
    await expect(dm.getByTestId('cond-vampire-spawn-Poisoned')).toHaveClass(/on/);
    await expect(dm.getByTestId('cond-vampire-spawn-Prone')).toHaveClass(/on/);
    await expect(dm.getByTestId('cond-ismark-Concentrating')).toHaveClass(/on/);

    await dm.getByTestId('hide-gargoyle').click();
    await expect.poll(async () => dm.evaluate(() => {
      const row = window.RAVEN_APP.getState().combat.combatants.find((c) => c.name === 'Gargoyle');
      return !!(row && row.hidden);
    })).toBeTruthy();

    const skipCheck = await dm.evaluate(() => {
      const combat = JSON.parse(JSON.stringify(window.RAVEN_APP.getState().combat));
      const names = [];
      for (let i = 0; i < combat.combatants.length + 1; i += 1) {
        window.RavenCombat.nextTurn(combat);
        const current = combat.combatants.find((c) => c.id === combat.currentId);
        names.push(current && current.name);
      }
      return names;
    });
    expect(skipCheck).not.toContain('Strahd Zombie 1');

    for (let i = 0; i < 24; i += 1) {
      const snap = await dm.evaluate(() => window.RAVEN_APP.getState().combat.round);
      if (snap >= 2) break;
      await dm.getByTestId('btn-next-turn').click();
    }
    await expect(dm.getByTestId('combat-round')).toHaveText('Round 2');
    await expect(dm.getByTestId('btn-combat')).toContainText('Combat · Round 2');

    await dm.locator('#btnCloseCombat').click();
    await dm.getByTestId('floor-main').click();
    await dm.getByTestId('room-K7').click();
    await dm.getByTestId('room-K7').click();
    await dm.locator('#drawerClose').click();
    await dm.getByTestId('room-K8').click();
    await dm.locator('#drawerClose').click();
    await dm.getByTestId('btn-combat').click();
    await expect(dm.getByTestId('combat-drawer')).toBeVisible();

    const floorTops = await dm.locator('#floorNav button').evaluateAll((buttons) => buttons.map((btn) => Math.round(btn.getBoundingClientRect().top)));
    expect(new Set(floorTops).size).toBe(1);
    await expect(dm.locator('#dmActions button')).toHaveCount(9);
    await dm.locator('[data-combatant-name="Ismark"]').scrollIntoViewIfNeeded();
    await expect(dm.getByTestId('cond-ismark-Concentrating')).toBeVisible();
    await dm.locator('[data-combatant-name="Vampire Spawn"]').scrollIntoViewIfNeeded();
    await dm.screenshot({ path: path.join(ARTIFACTS, 'combat_dm_desktop.png') });

    const player = await context.newPage();
    const playerErrors = watchConsole(player);
    await player.setViewportSize({ width: 1024, height: 768 });
    await player.goto('/?mode=player');
    await expect(player.getByTestId('castle-map')).toBeVisible();
    await expect(player.getByTestId('player-initiative')).toBeVisible();
    await expect(player.getByTestId('player-combat-round')).toHaveText('Round 2');
    await expect(player.getByTestId('player-initiative-list')).toContainText('Ismark');
    await expect(player.getByTestId('player-initiative-list')).toContainText('Vampire Spawn');
    await expect(player.getByTestId('player-initiative-list')).toContainText('Poisoned');
    await expect(player.getByTestId('player-initiative-list')).toContainText('Prone');
    await expect(player.getByTestId('player-initiative-list')).toContainText('Concentrating');
    await expect(player.getByTestId('player-hp-ismark')).toHaveCount(0);
    await expect(player.getByTestId('player-combatant-dina')).not.toContainText('HP');
    await expect(player.getByTestId('player-combatant-ismark')).not.toContainText('HP');
    await expect(player.getByTestId('player-combatant-ismark')).not.toContainText('58');
    await expect(player.getByTestId('player-status-ismark')).toHaveText('Healthy');
    await expect(player.getByTestId('player-status-ireena')).toHaveText('Healthy');
    await expect(player.getByTestId('player-combatant-ismark')).toContainText('Concentrating');
    await expect(player.getByTestId('player-status-strahd-zombie-1')).toHaveText('Defeated');
    await expect(player.getByTestId('player-combatant-gargoyle')).toHaveCount(0);
    await expect(player.getByTestId('player-initiative-list')).not.toContainText('Gargoyle');

    const playerText = await player.getByTestId('player-initiative').innerText();
    expect(playerText).not.toMatch(/\b82\b/);
    expect(playerText).not.toMatch(/\b144\b/);
    expect(playerText).not.toMatch(/AC\s*15/i);
    const payload = await dm.evaluate(() => window.RAVEN_APP.playerPayload().combat);
    expect(payload.combatants.some((c) => c.name === 'Gargoyle')).toBeFalsy();
    payload.combatants.filter((c) => c.type === 'enemy' || c.type === 'ally' || c.type === 'pc').forEach((row) => {
      expect(row.hp).toBeUndefined();
      expect(row.maxHp).toBeUndefined();
      expect(row.ac).toBeUndefined();
      if (row.type === 'enemy') expect(row.hidden).toBeUndefined();
    });
    const spawn = payload.combatants.find((c) => c.name === 'Vampire Spawn');
    expect(spawn.status).toBe('Healthy');
    expect(spawn.conditions).toEqual(expect.arrayContaining(['Poisoned', 'Prone']));

    await expect(player.locator('.player-init-item.active-turn')).toHaveCount(1);
    await expect(player.getByTestId('player-initiative')).toBeInViewport();
    await player.screenshot({ path: path.join(ARTIFACTS, 'combat_player_ipad.png') });

    await dm.getByTestId('btn-save').click();
    const code = await dm.getByTestId('save-code').inputValue();
    expect(code.startsWith('RAVENMAP1:')).toBeTruthy();
    const restored = await dm.evaluate((saveCode) => {
      const raw = saveCode.slice('RAVENMAP1:'.length);
      return JSON.parse(decodeURIComponent(escape(atob(raw))));
    }, code);
    expect(restored.combat.active).toBeTruthy();
    expect(restored.combat.combatants.length).toBeGreaterThan(5);

    const legacy = await dm.evaluate(() => {
      const state = window.RAVEN_APP.getState();
      const copy = JSON.parse(JSON.stringify(state));
      delete copy.combat;
      const encoded = 'RAVENMAP1:' + btoa(unescape(encodeURIComponent(JSON.stringify(copy))));
      document.getElementById('saveCode').value = encoded;
      document.getElementById('btnRestore').click();
      return window.RAVEN_APP.getState().combat;
    });
    expect(legacy.active).toBeFalsy();
    expect(legacy.combatants).toEqual([]);

    await dm.getByTestId('save-code').fill(code);
    await dm.getByTestId('btn-restore').click();
    await expect.poll(async () => dm.evaluate(() => window.RAVEN_APP.getState().combat.active)).toBeTruthy();
    if (!(await dm.getByTestId('combat-drawer').isVisible())) {
      await dm.getByTestId('btn-combat').click();
    }

    await dm.getByTestId('btn-end-combat').click();
    await expect(player.getByTestId('player-initiative')).toBeHidden();
    const logged = await dm.evaluate(() => window.RAVEN_APP.getSession().combats);
    expect(logged.length).toBeGreaterThan(0);
    expect(logged[logged.length - 1].text).toContain('Combat ended');
    expect(logged[logged.length - 1].text).toContain('Strahd Zombie 1');

    await dm.getByTestId('btn-open-recap').click();
    await expect(dm.getByTestId('recap-combats')).toContainText('Combat ended');
    await dm.locator('#btnCloseRecap').click();

    await dm.setViewportSize({ width: 390, height: 844 });
    await dm.getByTestId('btn-combat').click();
    await dm.getByTestId('btn-add-party').click();
    await dm.getByTestId('combat-preset-search').fill('Wight');
    await dm.getByTestId('combat-preset-select').selectOption('wight');
    await dm.getByTestId('combat-preset-qty').fill('2');
    await dm.getByTestId('btn-add-preset').click();
    await dm.getByTestId('btn-start-combat').click();
    await expect(dm.getByTestId('combat-drawer')).toBeVisible();
    await expect(dm.getByTestId('combatant-list')).toContainText('Wight 1');
    await dm.locator('[data-combatant-name="Wight 1"]').scrollIntoViewIfNeeded();
    await dm.screenshot({ path: path.join(ARTIFACTS, 'combat_dm_mobile.png') });

    expect(dmErrors, dmErrors.join('\n')).toEqual([]);
    expect(playerErrors, playerErrors.join('\n')).toEqual([]);
    await context.close();
  });
});
