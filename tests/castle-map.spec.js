const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const ARTIFACTS = '/opt/cursor/artifacts';
const TEST_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);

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

async function writeTestPng(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const { spawnSync } = require('child_process');
  const py = `
import struct, zlib, pathlib
w, h = 180, 110
rows = []
for y in range(h):
    row = bytearray([0])
    for x in range(w):
        row.extend((196, 48 + (x % 40), 42) if (x // 12 + y // 12) % 2 == 0 else (232, 196, 92))
    rows.append(bytes(row))
raw = b''.join(rows)
def chunk(tag, data):
    return struct.pack('>I', len(data)) + tag + data + struct.pack('>I', zlib.crc32(tag + data) & 0xffffffff)
png = b'\\x89PNG\\r\\n\\x1a\\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b'')
pathlib.Path(${JSON.stringify(filePath)}).write_bytes(png)
`;
  const result = spawnSync('python3', ['-c', py], { encoding: 'utf8' });
  if (result.status !== 0) fs.writeFileSync(filePath, TEST_PNG);
  return filePath;
}

test.describe('Castle Ravenloft Map', () => {
  test('DM click cycle syncs to player view and hides spoilers', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1366, height: 640 } });
    const dm = await context.newPage();
    await clearState(dm);
    await dm.reload();
    await expect(dm.getByTestId('castle-map')).toBeVisible();
    await dm.getByTestId('floor-main').click();

    const player = await context.newPage();
    await player.setViewportSize({ width: 1024, height: 768 });
    await player.goto('/?mode=player');
    await expect(player.getByTestId('castle-map')).toBeVisible();
    await expect(player.locator('#dmActions')).toBeHidden();
    await expect(player.getByTestId('room-drawer')).toBeHidden();

    await dm.getByTestId('room-K7').click();
    await expect(dm.getByTestId('room-K7')).toHaveAttribute('data-status', 'explored');
    await expect(player.getByTestId('room-K7')).toHaveAttribute('data-status', 'explored');

    await dm.getByTestId('room-K7').click();
    await expect(dm.getByTestId('room-K7')).toHaveAttribute('data-status', 'current');
    await expect(player.getByTestId('room-K7')).toHaveAttribute('data-status', 'current');
    await expect(player.getByTestId('party-pin')).toBeVisible();

    await expect(player.getByTestId('room-K10')).toHaveCount(0);
    await expect(player.getByTestId('secret-sd-k10-organ')).toHaveCount(0);
    await expect(player.getByTestId('strahd-pin')).toHaveCount(0);

    await dm.getByTestId('room-K10').click();
    await dm.getByTestId('btn-place-strahd').click();
    await expect(dm.getByTestId('strahd-pin')).toBeVisible();
    await expect(player.getByTestId('strahd-pin')).toHaveCount(0);
    await expect(player.getByTestId('secret-sd-k10-organ')).toHaveCount(0);

    await dm.getByTestId('toggle-sd-k10-organ').click();
    await expect(dm.getByTestId('secret-sd-k10-organ')).toBeVisible();
    await expect(player.getByTestId('secret-sd-k10-organ')).toBeVisible();

    fs.mkdirSync(ARTIFACTS, { recursive: true });
    await dm.getByRole('button', { name: 'Reset view' }).click();
    await player.getByRole('button', { name: 'Reset view' }).click();
    await dm.screenshot({ path: path.join(ARTIFACTS, 'dm_view_desktop.png'), fullPage: true });
    await player.screenshot({ path: path.join(ARTIFACTS, 'player_view_ipad_fog.png'), fullPage: true });

    await context.close();
  });

  test('stair pill jumps floor and syncs player view', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 1366, height: 640 } });
    const dm = await context.newPage();
    await clearState(dm);
    await dm.reload();
    const player = await context.newPage();
    await player.goto('/?mode=player');

    await dm.getByTestId('floor-main').click();
    await dm.getByTestId('room-K18').click();
    await expect(dm.getByTestId('stair-stair-k18-crypts')).toBeVisible();
    await dm.getByTestId('stair-stair-k18-crypts').click();

    await expect(dm.getByTestId('floor-catacombs')).toHaveClass(/active/);
    await expect(dm.getByTestId('room-K84')).toBeVisible();
    await expect(player.getByTestId('floor-catacombs')).toHaveClass(/active/);
    await expect(player.getByTestId('room-K84')).toHaveAttribute('data-status', /explored|current/);

    fs.mkdirSync(ARTIFACTS, { recursive: true });
    await dm.getByRole('button', { name: 'Reset view' }).click();
    await dm.screenshot({ path: path.join(ARTIFACTS, 'dm_stair_jump_catacombs.png'), fullPage: true });
    await context.close();
  });

  test('localStorage and RAVENMAP1 save codes survive reload', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 640 });
    await clearState(page);
    await page.reload();
    await page.getByTestId('floor-main').click();
    await page.getByTestId('room-K8').click({ force: true });
    await page.getByTestId('room-K8').click({ force: true });
    await page.getByTestId('room-notes').fill('Ireena waits by the stair.');
    await page.getByTestId('btn-save').click();
    const code = await page.getByTestId('save-code').inputValue();
    expect(code.startsWith('RAVENMAP1:')).toBeTruthy();

    await page.reload();
    await page.getByTestId('floor-main').click();
    await expect(page.getByTestId('room-K8')).toHaveAttribute('data-status', 'current');
    await expect.poll(async () => page.evaluate(() => window.RAVEN_APP.getState().rooms.K8.notes)).toBe('Ireena waits by the stair.');

    page.once('dialog', (dialog) => dialog.accept());
    await page.getByTestId('btn-reset').click();
    await expect(page.getByTestId('room-K8')).toHaveAttribute('data-status', 'hidden');

    await page.getByTestId('save-code').fill(code);
    await page.getByTestId('btn-restore').click();
    await page.getByTestId('floor-main').click();
    await expect(page.getByTestId('room-K8')).toHaveAttribute('data-status', 'current');
    await expect.poll(async () => page.evaluate(() => window.RAVEN_APP.getState().rooms.K8.notes)).toBe('Ireena waits by the stair.');
  });

  test('player view is usable on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/?mode=player');
    await expect(page.getByTestId('castle-map')).toBeVisible();
    await expect(page.getByTestId('follow-dm')).toBeVisible();
    await expect(page.locator('#dmActions')).toBeHidden();
    await expect(page.getByTestId('btn-host')).toBeHidden();
  });

  test('DM and player tooltips stay spoiler-safe across viewports', async ({ browser }) => {
    test.setTimeout(120000);
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'ipad', width: 1024, height: 768 },
      { name: 'mobile', width: 390, height: 844 },
    ];
    fs.mkdirSync(ARTIFACTS, { recursive: true });

    for (const viewport of viewports) {
      const context = await browser.newContext({ viewport });
      const dm = await context.newPage();
      const dmErrors = watchConsole(dm);
      await clearState(dm);
      await dm.reload();
      await dm.getByTestId('floor-main').click();
      await dm.getByTestId('room-K7').hover();
      const dmTip = dm.getByTestId('map-tooltip');
      await expect(dmTip).toBeVisible();
      await expect(dmTip).toContainText('K7');
      await expect(dmTip).toContainText('Entry');
      await expect(dmTip).toContainText('Hidden');

      await dm.getByTestId('room-K7').click();
      await dm.getByTestId('room-notes').fill('The portcullis chain is trapped.');
      await dm.locator('#drawerClose').click();
      await dm.getByTestId('room-K7').hover();
      await expect(dm.getByTestId('map-tooltip')).toContainText('Notes');
      await expect(dm.getByTestId('map-tooltip')).toContainText('Explored');

      await dm.getByTestId('room-K18').click();
      await dm.locator('#drawerClose').click();
      await dm.getByTestId('stair-badge-K18').hover();
      await expect(dm.getByTestId('map-tooltip')).toContainText('Catacombs');

      await dm.getByTestId('room-K18').click();
      await dm.evaluate(() => document.getElementById('btnPlaceStrahd').click());
      await dm.locator('#drawerClose').click();
      await dm.getByTestId('strahd-pin').hover();
      await expect(dm.getByTestId('map-tooltip')).toContainText('Strahd');

      const player = await context.newPage();
      const playerErrors = watchConsole(player);
      await player.goto('/?mode=player');
      await expect(player.getByTestId('castle-map')).toBeVisible();
      await expect(player.getByTestId('room-K7')).toHaveAttribute('data-status', /explored|current/);
      await expect(player.getByTestId('room-K7')).toHaveAttribute('data-tooltip-kind', 'room');
      await player.getByTestId('room-K7').hover();
      await expect(player.getByTestId('map-tooltip')).toBeVisible();
      await expect(player.getByTestId('map-tooltip')).toContainText('K7');
      await expect(player.getByTestId('map-tooltip')).toContainText('Entry');
      await expect(player.getByTestId('map-tooltip')).not.toContainText('portcullis');
      await expect(player.getByTestId('map-tooltip')).not.toContainText('Notes');
      await expect(player.getByTestId('map-tooltip')).not.toContainText('Secrets');
      await player.screenshot({ path: path.join(ARTIFACTS, 'player_tooltip_' + viewport.name + '.png') });

      await expect(player.getByTestId('room-K10')).toHaveCount(0);
      await player.mouse.move(0, 0);
      await expect(player.getByTestId('map-tooltip')).toBeHidden();
      await expect(player.getByTestId('strahd-pin')).toHaveCount(0);

      await dm.screenshot({ path: path.join(ARTIFACTS, 'dm_tooltip_' + viewport.name + '.png') });
      expect(dmErrors, dmErrors.join('\n')).toEqual([]);
      expect(playerErrors, playerErrors.join('\n')).toEqual([]);
      await context.close();
    }
  });

  test('IndexedDB floor overlay and room images persist after reload', async ({ page }) => {
    test.setTimeout(120000);
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'ipad', width: 1024, height: 768 },
      { name: 'mobile', width: 390, height: 844 },
    ];
    const pngPath = await writeTestPng(path.join('/tmp', 'ravenloft-ref.png'));
    fs.mkdirSync(ARTIFACTS, { recursive: true });
    const errors = watchConsole(page);

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await clearState(page);
      await page.reload();

      await page.getByTestId('btn-overlay').click();
      await expect(page.getByTestId('overlay-modal')).toBeVisible();
      await expect(page.getByTestId('overlay-modal')).toContainText('Stored locally in your browser (IndexedDB)');
      await page.getByTestId('overlay-input').setInputFiles(pngPath);
      await page.getByTestId('overlay-opacity').evaluate((el) => {
        el.value = '60';
        el.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await page.getByTestId('btn-close-overlay').click();
      await expect(page.getByTestId('floor-overlay')).toBeVisible();

      await page.getByTestId('floor-main').click();
      await page.getByTestId('room-K8').click();
      await expect(page.getByTestId('local-store-note')).toContainText('IndexedDB');
      await page.getByTestId('room-image-input').setInputFiles(pngPath);
      await expect(page.locator('[data-testid^="room-thumb-"]')).toHaveCount(1);
      await page.locator('[data-testid^="room-thumb-"] img').click();
      await expect(page.getByTestId('lightbox')).toBeVisible();
      await expect(page.getByTestId('lightbox-image')).toBeVisible();
      await page.screenshot({ path: path.join(ARTIFACTS, 'room_image_lightbox_' + viewport.name + '.png') });
      await page.getByRole('button', { name: 'Close image' }).click();

      await page.reload();
      await expect(page.getByTestId('floor-overlay')).toBeVisible();
      await page.getByTestId('floor-main').click();
      await page.getByTestId('room-K8').click();
      await expect(page.locator('[data-testid^="room-thumb-"]')).toHaveCount(1);
      await page.locator('[data-testid^="room-thumb-"] img').click();
      await expect(page.getByTestId('lightbox')).toBeVisible();
      await page.screenshot({ path: path.join(ARTIFACTS, 'indexeddb_persist_reload_' + viewport.name + '.png') });
      expect(errors, errors.join('\n')).toEqual([]);
      errors.length = 0;
    }
  });

  test('session recap exports markdown and writes sync-server files', async ({ page }) => {
    test.setTimeout(120000);
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'ipad', width: 1024, height: 768 },
      { name: 'mobile', width: 390, height: 844 },
    ];
    const sessionsDir = path.join(__dirname, '..', 'sessions');
    fs.rmSync(sessionsDir, { recursive: true, force: true });

    const server = spawn('node', ['server/sync-server.js'], {
      cwd: path.join(__dirname, '..'),
      env: Object.assign({}, process.env, { PORT: '8787' }),
      stdio: 'pipe',
    });
    await expect.poll(async () => {
      try {
        const res = await fetch('http://127.0.0.1:8787/health');
        return res.ok;
      } catch (err) {
        return false;
      }
    }).toBeTruthy();

    try {
      for (const viewport of viewports) {
        const errors = watchConsole(page);
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await clearState(page);
        await page.reload();
        await page.evaluate(() => {
          document.getElementById('syncUrl').value = 'ws://127.0.0.1:8787';
        });

        const mobile = viewport.width <= 980;
        if (mobile) {
          await page.getByTestId('btn-session').click();
          await page.getByTestId('btn-start-session-mobile').click();
          await page.locator('#btnCloseSession').click();
        } else {
          await page.getByTestId('btn-start-session').click();
          await expect(page.getByTestId('session-count')).toContainText('Rooms visited: 0');
        }

        await page.getByTestId('floor-main').click();
        await page.getByTestId('room-K7').click();
        await page.getByTestId('room-notes').fill('Party entered through the open doors.');
        await page.locator('#drawerClose').click();
        await page.getByTestId('room-K8').click();
        await page.getByTestId('room-notes').fill('Gargoyles watch the hall.');
        await page.locator('#drawerClose').click();
        await page.getByTestId('floor-courtyard').click();
        await page.getByTestId('room-K1').click();
        await page.getByTestId('room-notes').fill('Rain on the flagstones.');
        await page.locator('#drawerClose').click();

        await page.getByTestId('btn-encounter').click();
        await page.getByTestId('btn-roll-encounter').click();
        await page.getByTestId('btn-close-encounter').click();

        await expect.poll(async () => page.evaluate(() => window.RavenSession.visitedRoomIds(window.RAVEN_APP.getSession()).length)).toBe(3);
        if (mobile) {
          await page.getByTestId('btn-session').click();
          await page.getByTestId('btn-end-session-mobile').click();
        } else {
          await page.getByTestId('btn-end-session').click();
        }
        await expect(page.getByTestId('recap-modal')).toBeVisible();
        await expect(page.getByTestId('recap-visits')).toContainText('K7');
        await expect(page.getByTestId('recap-visits')).toContainText('K8');
        await expect(page.getByTestId('recap-visits')).toContainText('K1');
        await expect(page.getByTestId('recap-note-K7')).toContainText('Party entered through the open doors.');
        await expect(page.getByTestId('recap-encounters')).not.toContainText('No encounter rolls logged.');

        fs.mkdirSync(ARTIFACTS, { recursive: true });
        await page.screenshot({ path: path.join(ARTIFACTS, 'session_recap_modal_' + viewport.name + '.png') });

        await page.getByTestId('btn-export-server').click();
        await expect(page.getByTestId('export-status')).toContainText('latest-session.json');
        await expect.poll(() => fs.existsSync(path.join(sessionsDir, 'latest-session.json'))).toBeTruthy();
        await expect.poll(() => fs.existsSync(path.join(sessionsDir, 'latest-session.md'))).toBeTruthy();
        const md = fs.readFileSync(path.join(sessionsDir, 'latest-session.md'), 'utf8');
        expect(md).toContain('Chronological Rooms Visited');
        expect(md).toContain('K7');
        expect(md).toContain('Party entered through the open doors.');
        expect(errors, errors.join('\n')).toEqual([]);
        await page.locator('#btnCloseRecap').click();
      }
    } finally {
      server.kill('SIGTERM');
    }
  });

  test('encounter roller resolves creature counts on desktop and mobile', async ({ page }) => {
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'mobile', width: 390, height: 844 },
    ];

    for (const viewport of viewports) {
      const errors = watchConsole(page);
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await clearState(page);
      await page.reload();
      await expect(page.getByTestId('castle-map')).toBeVisible();

      const helper = await page.evaluate(() => {
        window.RavenDice.forceRolls([3]);
        const vistani = window.RavenDice.resolveEncounter('1d4+1 Vistani thugs');
        window.RavenDice.forceRolls([1]);
        const commoner = window.RavenDice.resolveEncounter('1d4 Barovian commoners');
        window.RavenDice.forceRolls([4, 3]);
        const claws = window.RavenDice.resolveEncounter('2d6 crawling claws');
        const named = window.RavenDice.resolveEncounter('Strahd von Zarovich');
        return { vistani, commoner, claws, named };
      });
      expect(helper.vistani.resolved).toBe('4 Vistani thugs');
      expect(helper.vistani.breakdown).toBe('1d4+1 → [3]+1 = 4');
      expect(helper.commoner.resolved).toBe('1 Barovian commoner');
      expect(helper.claws.resolved).toBe('7 crawling claws');
      expect(helper.claws.breakdown).toBe('2d6 → [4, 3] = 7');
      expect(helper.named.resolved).toBe('Strahd von Zarovich');
      expect(helper.named.breakdown).toBe('');

      await page.evaluate(() => window.RavenDice.forceRolls([20, 12, 2, 3]));
      await page.getByTestId('btn-encounter').click();
      await page.getByTestId('btn-roll-encounter').click();
      await expect(page.getByTestId('encounter-rolls')).toHaveText('d20 = 20 · d12+d8 = 12+2 = 14');
      await expect(page.getByTestId('encounter-count')).toHaveText('4 Vistani thugs');
      await expect(page.getByTestId('encounter-breakdown')).toHaveText('1d4+1 → [3]+1 = 4');

      fs.mkdirSync(ARTIFACTS, { recursive: true });
      await page.mouse.move(0, 0);
      await page.screenshot({ path: path.join(ARTIFACTS, 'encounter_count_modal_' + viewport.name + '_v2.png') });

      await page.getByTestId('btn-close-encounter').click();

      await page.evaluate(() => window.RavenDice.forceRolls([18, 1, 8, 1]));
      await page.getByTestId('btn-encounter').click();
      await page.getByTestId('btn-roll-encounter').click();
      await expect(page.getByTestId('encounter-count')).toHaveText('1 Barovian commoner');
      await expect(page.getByTestId('encounter-breakdown')).toHaveText('1d4 → [1] = 1');
      await page.getByTestId('btn-close-encounter').click();

      await page.evaluate(() => window.RavenDice.forceRolls([20, 12, 8]));
      await page.getByTestId('btn-encounter').click();
      await page.getByTestId('btn-roll-encounter').click();
      await expect(page.getByTestId('encounter-count')).toHaveText('Strahd von Zarovich');
      await expect(page.getByTestId('encounter-breakdown')).toHaveCount(0);
      await page.getByTestId('btn-close-encounter').click();

      const logged = await page.evaluate(() => window.RAVEN_APP.getSession().encounters);
      expect(logged).toHaveLength(3);
      expect(logged[0].enemyCount).toBe(4);
      expect(logged[0].resolved).toBe('4 Vistani thugs');
      expect(logged[0].breakdown).toBe('1d4+1 → [3]+1 = 4');
      expect(logged[0].text).toContain('4 Vistani thugs');
      expect(logged[0].text).toContain('1d4+1 → [3]+1 = 4');
      expect(logged[1].resolved).toBe('1 Barovian commoner');
      expect(logged[2].resolved).toBe('Strahd von Zarovich');

      const markdown = await page.evaluate(() => {
        const session = window.RAVEN_APP.getSession();
        const recap = window.RavenSession.buildRecap(session, window.RAVEN_APP.getState().rooms, window.CASTLE_DATA.ROOM_BY_ID, window.CASTLE_DATA.FLOORS);
        return {
          markdown: window.RavenSession.toMarkdown(recap),
          json: JSON.stringify(recap),
        };
      });
      expect(markdown.markdown).toContain('4 Vistani thugs');
      expect(markdown.markdown).toContain('1d4+1 → [3]+1 = 4');
      expect(markdown.markdown).toContain('1 Barovian commoner');
      expect(markdown.json).toContain('"enemyCount":4');
      expect(markdown.json).toContain('1d4+1 → [3]+1 = 4');

      const mobile = viewport.width <= 980;
      if (mobile) {
        await page.getByTestId('btn-session').click();
        await page.getByTestId('btn-open-recap-mobile').click();
      } else {
        await page.getByTestId('btn-open-recap').click();
      }
      await expect(page.getByTestId('recap-modal')).toBeVisible();
      await expect(page.getByTestId('recap-encounters')).toContainText('4 Vistani thugs');
      await expect(page.getByTestId('recap-encounters')).toContainText('1d4+1 → [3]+1 = 4');
      await expect(page.getByTestId('recap-encounters')).toContainText('1 Barovian commoner');
      await expect(page.getByTestId('recap-encounters')).toContainText('Strahd von Zarovich');
      await page.mouse.move(0, 0);
      await page.screenshot({ path: path.join(ARTIFACTS, 'encounter_count_recap_' + viewport.name + '_v2.png') });
      expect(errors, errors.join('\n')).toEqual([]);
    }
  });

  test('segment 1 battle maps render, toggle layers, and sync player-safe view', async ({ browser }) => {
    test.setTimeout(180000);
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'ipad', width: 1024, height: 768 },
    ];
    fs.mkdirSync(ARTIFACTS, { recursive: true });

    for (const viewport of viewports) {
      const context = await browser.newContext({ viewport });
      const dm = await context.newPage();
      const dmErrors = watchConsole(dm);
      await dm.setViewportSize({ width: viewport.width, height: viewport.height });
      await clearState(dm);
      await dm.reload();
      await dm.getByTestId('floor-courtyard').click();

      await expect(dm.getByTestId('battle-map-badge-K1')).toBeVisible();
      await dm.getByTestId('room-K1').hover();
      await expect(dm.getByTestId('map-tooltip')).toContainText('Battle Map');

      for (const roomId of ['K1', 'K4', 'K6']) {
        await dm.getByTestId('room-' + roomId).click();
        await expect(dm.getByTestId('battle-map-card')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-room-id', roomId);
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-grid')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-compass')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-scale')).toBeVisible();
        await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_drawer_' + viewport.name + '.png') });

        await dm.getByTestId('btn-open-battle-map').click();
        const modal = dm.getByTestId('battle-map-modal');
        const viewerSvg = modal.getByTestId('battle-map-svg');
        await expect(modal).toBeVisible();
        await expect(viewerSvg).toBeVisible();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'dm');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeVisible();
        await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_dm_' + viewport.name + '.png') });

        if (roomId === 'K1') {
          await expect(viewerSvg).toContainText('DC 14 Dispel');
          await expect(viewerSvg).toContainText('→ K7');
        }
        if (roomId === 'K6') {
          await expect(viewerSvg).toContainText('PP 15 → K88');
          await expect(viewerSvg).toContainText('1,000 ft drop');
        }

        await dm.getByTestId('btn-battle-layer-player').click();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'player');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeHidden();
        await expect(viewerSvg).not.toContainText('DC 14 Dispel');
        await expect(viewerSvg).not.toContainText('DC 15 Str');
        await expect(viewerSvg).not.toContainText('DC 10 Str');
        await expect(viewerSvg).not.toContainText('PP 15');
        await expect(viewerSvg).not.toContainText('→ K7');
        await expect(viewerSvg).not.toContainText('→ K88');
        await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_player_' + viewport.name + '.png') });

        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'off');
        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'on');

        const fitted = await dm.getByTestId('battle-zoom-label').textContent();
        await dm.getByTestId('btn-battle-zoom-in').click();
        await expect(dm.getByTestId('battle-zoom-label')).not.toHaveText(fitted);
        await dm.getByTestId('btn-battle-zoom-reset').click();
        await expect(dm.getByTestId('battle-zoom-label')).toHaveText(fitted);

        await dm.getByTestId('btn-battle-layer-dm').click();
        await dm.getByTestId('btn-close-battle-map').click();
        await expect(dm.getByTestId('battle-map-modal')).toBeHidden();
        await dm.locator('#drawerClose').click();
      }

      const player = await context.newPage();
      const playerErrors = watchConsole(player);
      await player.setViewportSize({ width: viewport.width, height: viewport.height });
      await player.goto('/?mode=player');
      await expect(player.getByTestId('castle-map')).toBeVisible();

      await dm.getByTestId('room-K1').click();
      await dm.getByTestId('btn-open-battle-map').click();
      await dm.getByTestId('btn-show-battle-map').click();
      await expect(player.getByTestId('player-battle-map-modal')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toHaveAttribute('data-layer', 'player');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('DC 14 Dispel');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K7');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('K25 window');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('PP 15');
      await player.screenshot({ path: path.join(ARTIFACTS, 'battle_map_k1_player_sync_' + viewport.name + '.png') });
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_k1_show_to_players_' + viewport.name + '.png') });

      expect(dmErrors, dmErrors.join('\n')).toEqual([]);
      expect(playerErrors, playerErrors.join('\n')).toEqual([]);
      await context.close();
    }
  });

  test('split player pins can be recalled to the party pin', async ({ browser }) => {
    test.setTimeout(120000);
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'mobile', width: 390, height: 844 },
    ];
    fs.mkdirSync(ARTIFACTS, { recursive: true });

    async function closeDrawer(dm) {
      if (await dm.getByTestId('room-drawer').isVisible()) {
        await dm.locator('#drawerClose').click();
        await expect(dm.getByTestId('room-drawer')).toBeHidden();
      }
    }

    async function revealRoom(dm, roomId) {
      await closeDrawer(dm);
      await dm.getByTestId('room-' + roomId).click();
      await closeDrawer(dm);
    }

    async function placeSplitPin(dm, name, roomId, mobile) {
      await closeDrawer(dm);
      if (mobile) {
        await dm.getByTestId('btn-pins').click();
        await expect(dm.getByTestId('pins-modal')).toBeVisible();
        await dm.getByTestId('modal-pinbtn-' + name).click();
      } else {
        await dm.getByTestId('pinbtn-' + name).click();
      }
      await dm.getByTestId('room-' + roomId).click();
      await expect(dm.getByTestId('pin-' + name)).toBeVisible();
    }

    for (const viewport of viewports) {
      const mobile = viewport.width <= 980;
      const context = await browser.newContext({ viewport });
      const dm = await context.newPage();
      const dmErrors = watchConsole(dm);
      await dm.setViewportSize(viewport);
      await clearState(dm);
      await dm.reload();
      await dm.getByTestId('floor-main').click();

      const player = await context.newPage();
      const playerErrors = watchConsole(player);
      await player.setViewportSize(viewport);
      await player.goto('/?mode=player');
      await expect(player.getByTestId('castle-map')).toBeVisible();

      await revealRoom(dm, 'K7');
      await closeDrawer(dm);
      await dm.getByTestId('room-K7').click();
      await expect(dm.getByTestId('party-pin')).toBeVisible();
      await expect(player.getByTestId('party-pin')).toBeVisible();

      await revealRoom(dm, 'K8');
      await revealRoom(dm, 'K9');

      await placeSplitPin(dm, 'Ismark', 'K8', mobile);
      await placeSplitPin(dm, 'Dina', 'K9', mobile);
      await expect(player.getByTestId('pin-Ismark')).toBeVisible();
      await expect(player.getByTestId('pin-Dina')).toBeVisible();
      await expect(dm.getByTestId('party-pin')).toBeVisible();
      await expect(player.getByTestId('party-pin')).toBeVisible();

      if (!mobile) {
        await expect(dm.getByTestId('recall-Ismark')).toBeVisible();
        await expect(dm.getByTestId('recall-Dina')).toBeVisible();
        await expect(dm.getByTestId('btn-reunite-all')).toBeVisible();
      }
      await expect(dm.getByTestId('btn-reunite-all-map')).toBeVisible();

      await dm.getByTestId('pin-Ismark').hover();
      await expect(dm.getByTestId('map-tooltip')).toContainText('Recall to Party');

      await dm.screenshot({ path: path.join(ARTIFACTS, 'split_pins_before_recall_' + viewport.name + '.png') });

      if (mobile) {
        await dm.getByTestId('pin-Ismark').click();
        await expect(dm.getByTestId('drawer-split-pins')).toBeVisible();
        await expect(dm.getByTestId('drawer-recall-Ismark')).toBeVisible();
        await dm.getByTestId('drawer-recall-Ismark').click();
      } else {
        await dm.getByTestId('recall-Ismark').click();
      }

      await expect(dm.getByTestId('pin-Ismark')).toHaveCount(0);
      await expect(player.getByTestId('pin-Ismark')).toHaveCount(0);
      await expect(dm.getByTestId('pin-Dina')).toBeVisible();
      await expect(player.getByTestId('pin-Dina')).toBeVisible();
      await expect(dm.getByTestId('party-pin')).toBeVisible();
      await expect(player.getByTestId('party-pin')).toBeVisible();

      const afterRecall = await dm.evaluate(() => JSON.parse(localStorage.getItem('ravenloft-map-v1')));
      expect(afterRecall.pins.Ismark.enabled).toBeFalsy();
      expect(afterRecall.pins.Ismark.roomId).toBeFalsy();
      expect(afterRecall.pins.Dina.enabled).toBeTruthy();
      expect(afterRecall.pins.party.roomId).toBe('K7');

      await closeDrawer(dm);
      if (mobile) {
        await dm.getByTestId('btn-reunite-all-map').click();
      } else {
        await dm.getByTestId('btn-reunite-all').click();
      }

      await expect(dm.getByTestId('pin-Dina')).toHaveCount(0);
      await expect(player.getByTestId('pin-Dina')).toHaveCount(0);
      await expect(dm.getByTestId('pin-Ismark')).toHaveCount(0);
      await expect(player.getByTestId('pin-Ismark')).toHaveCount(0);
      await expect(dm.getByTestId('party-pin')).toBeVisible();
      await expect(player.getByTestId('party-pin')).toBeVisible();
      await expect(dm.getByTestId('btn-reunite-all-map')).toBeHidden();

      const afterReunite = await dm.evaluate(() => JSON.parse(localStorage.getItem('ravenloft-map-v1')));
      expect(afterReunite.pins.Dina.enabled).toBeFalsy();
      expect(afterReunite.pins.party.roomId).toBe('K7');

      await dm.screenshot({ path: path.join(ARTIFACTS, 'split_pins_reunited_' + viewport.name + '.png') });
      expect(dmErrors, dmErrors.join('\n')).toEqual([]);
      expect(playerErrors, playerErrors.join('\n')).toEqual([]);
      await context.close();
    }
  });

  test('segment 2 battle maps render, toggle layers, and sync player-safe view', async ({ browser }) => {
    test.setTimeout(300000);
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'ipad', width: 1024, height: 768 },
    ];
    const rooms = ['K7', 'K8', 'K9', 'K10', 'K11', 'K12', 'K13', 'K14', 'K15', 'K16', 'K17', 'K18', 'K19', 'K20', 'K21', 'K22', 'K23', 'K24'];
    const showcase = new Set(['K8', 'K10', 'K15', 'K20']);
    fs.mkdirSync(ARTIFACTS, { recursive: true });

    for (const viewport of viewports) {
      const context = await browser.newContext({ viewport, acceptDownloads: true });
      const dm = await context.newPage();
      const dmErrors = watchConsole(dm);
      await dm.setViewportSize({ width: viewport.width, height: viewport.height });
      await clearState(dm);
      await dm.reload();
      await dm.getByTestId('floor-main').click();

      await expect(dm.getByTestId('battle-map-badge-K8')).toBeVisible();
      await dm.getByTestId('room-K8').hover();
      await expect(dm.getByTestId('map-tooltip')).toContainText('Battle Map');
      if (viewport.name === 'desktop') {
        await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_main_floor_badges_desktop.png') });
      }

      for (const roomId of rooms) {
        await dm.getByTestId('room-' + roomId).click({ force: true });
        await expect(dm.getByTestId('battle-map-card')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-room-id', roomId);
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-grid')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-compass')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-scale')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-cols', /.+/);
        if (showcase.has(roomId) || roomId === 'K8') {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_drawer_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-open-battle-map').click();
        const modal = dm.getByTestId('battle-map-modal');
        const viewerSvg = modal.getByTestId('battle-map-svg');
        await expect(modal).toBeVisible();
        await expect(viewerSvg).toBeVisible();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'dm');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-grid')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-compass')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-scale')).toBeVisible();
        await expect(viewerSvg).toContainText('25 ft');
        await expect(viewerSvg).toContainText('1 sq = 5 ft');

        if (roomId === 'K8') {
          await expect(viewerSvg).toContainText('8 Gargoyles');
          await expect(viewerSvg).toContainText('→ K14');
        }
        if (roomId === 'K10') {
          await expect(viewerSvg).toContainText('Secret DC 20');
          await expect(viewerSvg).toContainText('Illusion');
        }
        if (roomId === 'K15') {
          await expect(viewerSvg).toContainText('Icon 16d10');
        }
        if (roomId === 'K20') {
          await expect(viewerSvg).toContainText('Heart AC 15');
        }

        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_svg.png') });
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_dm_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-battle-layer-player').click();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'player');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeHidden();
        await expect(viewerSvg).not.toContainText('8 Gargoyles');
        await expect(viewerSvg).not.toContainText('Secret DC 20');
        await expect(viewerSvg).not.toContainText('Icon 16d10');
        await expect(viewerSvg).not.toContainText('Heart AC 15');
        await expect(viewerSvg).not.toContainText('4 Wyrmlings');
        await expect(viewerSvg).not.toContainText('Plate DC 15');
        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_player_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'off');
        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'on');

        if (roomId === 'K10') {
          const downloadPromise = dm.waitForEvent('download');
          await dm.getByTestId('btn-download-battle-svg').click();
          const download = await downloadPromise;
          expect(download.suggestedFilename().toLowerCase()).toContain('k10');
        }

        await dm.getByTestId('btn-battle-layer-dm').click();
        await dm.getByTestId('btn-close-battle-map').click();
        await expect(dm.getByTestId('battle-map-modal')).toBeHidden();
        await dm.locator('#drawerClose').click();
      }

      const player = await context.newPage();
      const playerErrors = watchConsole(player);
      await player.setViewportSize({ width: viewport.width, height: viewport.height });
      await player.goto('/?mode=player');
      await expect(player.getByTestId('castle-map')).toBeVisible();

      await dm.getByTestId('room-K10').click({ force: true });
      await expect(dm.getByTestId('battle-map-card')).toBeVisible();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_main_floor_drawer_' + viewport.name + '.png') });
      await dm.getByTestId('btn-open-battle-map').click();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_main_floor_viewer_' + viewport.name + '.png') });
      await dm.getByTestId('btn-show-battle-map').click();
      await expect(player.getByTestId('player-battle-map-modal')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toHaveAttribute('data-layer', 'player');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('Secret DC 20');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('Illusion');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K9');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K11');
      await player.screenshot({ path: path.join(ARTIFACTS, 'battle_map_k10_player_sync_' + viewport.name + '.png') });

      expect(dmErrors, dmErrors.join('\n')).toEqual([]);
      expect(playerErrors, playerErrors.join('\n')).toEqual([]);
      await context.close();
    }
  });

  test('segment 3 battle maps render, toggle layers, and sync player-safe view', async ({ browser }) => {
    test.setTimeout(300000);
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'ipad', width: 1024, height: 768 },
    ];
    const rooms = ['K25', 'K26', 'K27', 'K28', 'K29', 'K30', 'K31', 'K32', 'K33', 'K34'];
    const showcase = new Set(['K25', 'K30', 'K31', 'K32']);
    fs.mkdirSync(ARTIFACTS, { recursive: true });

    for (const viewport of viewports) {
      const context = await browser.newContext({ viewport, acceptDownloads: true });
      const dm = await context.newPage();
      const dmErrors = watchConsole(dm);
      await dm.setViewportSize({ width: viewport.width, height: viewport.height });
      await clearState(dm);
      await dm.reload();
      await dm.getByTestId('floor-court').click();

      await expect(dm.getByTestId('battle-map-badge-K25')).toBeVisible();
      await dm.getByTestId('room-K25').hover();
      await expect(dm.getByTestId('map-tooltip')).toContainText('Battle Map');
      if (viewport.name === 'desktop') {
        await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_court_floor_badges_desktop.png') });
      }

      for (const roomId of rooms) {
        await dm.getByTestId('room-' + roomId).click({ force: true });
        await expect(dm.getByTestId('battle-map-card')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-room-id', roomId);
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-grid')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-compass')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-scale')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-cols', /.+/);
        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_drawer_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-open-battle-map').click();
        const modal = dm.getByTestId('battle-map-modal');
        const viewerSvg = modal.getByTestId('battle-map-svg');
        await expect(modal).toBeVisible();
        await expect(viewerSvg).toBeVisible();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'dm');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-grid')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-compass')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-scale')).toBeVisible();
        await expect(viewerSvg).toContainText('25 ft');
        await expect(viewerSvg).toContainText('1 sq = 5 ft');

        if (roomId === 'K25') {
          await expect(viewerSvg).toContainText('Secret Door → K13');
          await expect(viewerSvg).toContainText('→ K26');
        }
        if (roomId === 'K30') {
          await expect(viewerSvg).toContainText('Lief Lipsiege');
          await expect(viewerSvg).toContainText('Hollow Book Key');
        }
        if (roomId === 'K31') {
          await expect(viewerSvg).toContainText('Lever Up = Trigger');
          await expect(viewerSvg).toContainText('K31b Shaft');
        }
        if (roomId === 'K32') {
          await expect(viewerSvg).toContainText('Helga Ruvak');
        }

        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_svg.png') });
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_dm_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-battle-layer-player').click();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'player');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeHidden();
        await expect(viewerSvg).not.toContainText('Secret Door → K13');
        await expect(viewerSvg).not.toContainText('Lief Lipsiege');
        await expect(viewerSvg).not.toContainText('Helga Ruvak');
        await expect(viewerSvg).not.toContainText('Lever Up = Trigger');
        await expect(viewerSvg).not.toContainText('2 Strahd Zombies');
        await expect(viewerSvg).not.toContainText('→ K26');
        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_player_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'off');
        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'on');

        if (roomId === 'K30') {
          const downloadPromise = dm.waitForEvent('download');
          await dm.getByTestId('btn-download-battle-svg').click();
          const download = await downloadPromise;
          expect(download.suggestedFilename().toLowerCase()).toContain('k30');
        }

        await dm.getByTestId('btn-battle-layer-dm').click();
        await dm.getByTestId('btn-close-battle-map').click();
        await expect(dm.getByTestId('battle-map-modal')).toBeHidden();
        await dm.locator('#drawerClose').click();
      }

      const player = await context.newPage();
      const playerErrors = watchConsole(player);
      await player.setViewportSize({ width: viewport.width, height: viewport.height });
      await player.goto('/?mode=player');
      await expect(player.getByTestId('castle-map')).toBeVisible();

      await dm.getByTestId('room-K25').click({ force: true });
      await expect(dm.getByTestId('battle-map-card')).toBeVisible();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_court_floor_drawer_' + viewport.name + '.png') });
      await dm.getByTestId('btn-open-battle-map').click();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_court_floor_viewer_' + viewport.name + '.png') });
      await dm.getByTestId('btn-show-battle-map').click();
      await expect(player.getByTestId('player-battle-map-modal')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toHaveAttribute('data-layer', 'player');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('Secret Door → K13');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('Tarokka treasure');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K26');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K19');
      await player.screenshot({ path: path.join(ARTIFACTS, 'battle_map_k25_player_sync_' + viewport.name + '.png') });

      expect(dmErrors, dmErrors.join('\n')).toEqual([]);
      expect(playerErrors, playerErrors.join('\n')).toEqual([]);
      await context.close();
    }
  });

  test('segment 4 battle maps render, toggle layers, and sync player-safe view', async ({ browser }) => {
    test.setTimeout(360000);
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'ipad', width: 1024, height: 768 },
    ];
    const rooms = ['K35', 'K36', 'K37', 'K38', 'K39', 'K40', 'K41', 'K42', 'K43', 'K44', 'K45', 'K46'];
    const showcase = new Set(['K36', 'K37', 'K41', 'K43']);
    fs.mkdirSync(ARTIFACTS, { recursive: true });

    for (const viewport of viewports) {
      const context = await browser.newContext({ viewport, acceptDownloads: true });
      const dm = await context.newPage();
      const dmErrors = watchConsole(dm);
      await dm.setViewportSize({ width: viewport.width, height: viewport.height });
      await clearState(dm);
      await dm.reload();
      await dm.getByTestId('floor-weeping').click();

      await expect(dm.getByTestId('battle-map-badge-K36')).toBeVisible();
      await dm.getByTestId('room-K36').hover();
      await expect(dm.getByTestId('map-tooltip')).toContainText('Battle Map');
      if (viewport.name === 'desktop') {
        await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_weeping_floor_badges_desktop.png') });
      }

      for (const roomId of rooms) {
        await dm.getByTestId('room-' + roomId).click({ force: true });
        await expect(dm.getByTestId('battle-map-card')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-room-id', roomId);
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-grid')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-compass')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-scale')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-cols', /.+/);
        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_drawer_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-open-battle-map').click();
        const modal = dm.getByTestId('battle-map-modal');
        const viewerSvg = modal.getByTestId('battle-map-svg');
        await expect(modal).toBeVisible();
        await expect(viewerSvg).toBeVisible();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'dm');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-grid')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-compass')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-scale')).toBeVisible();
        await expect(viewerSvg).toContainText('25 ft');
        await expect(viewerSvg).toContainText('1 sq = 5 ft');

        if (roomId === 'K36') {
          await expect(viewerSvg).toContainText('Groom Figurine');
          await expect(viewerSvg).toContainText('→ K35');
        }
        if (roomId === 'K37') {
          await expect(viewerSvg).toContainText('Secret Door in Fireplace');
          await expect(viewerSvg).toContainText('→ K42');
        }
        if (roomId === 'K41') {
          await expect(viewerSvg).toContainText("Daern's Instant Fortress");
          await expect(viewerSvg).toContainText('Tarokka / Strahd spot');
        }
        if (roomId === 'K43') {
          await expect(viewerSvg).toContainText('Illusory blood');
          await expect(viewerSvg).toContainText('→ K42');
        }

        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_svg.png') });
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_dm_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-battle-layer-player').click();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'player');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeHidden();
        await expect(viewerSvg).not.toContainText('Groom Figurine');
        await expect(viewerSvg).not.toContainText('Secret Door in Fireplace');
        await expect(viewerSvg).not.toContainText("Daern's Instant Fortress");
        await expect(viewerSvg).not.toContainText('Illusory blood');
        await expect(viewerSvg).not.toContainText('Gertruda (charmed)');
        await expect(viewerSvg).not.toContainText('→ K35');
        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_player_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'off');
        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'on');

        if (roomId === 'K36') {
          const downloadPromise = dm.waitForEvent('download');
          await dm.getByTestId('btn-download-battle-svg').click();
          const download = await downloadPromise;
          expect(download.suggestedFilename().toLowerCase()).toContain('k36');
        }

        await dm.getByTestId('btn-battle-layer-dm').click();
        await dm.getByTestId('btn-close-battle-map').click();
        await expect(dm.getByTestId('battle-map-modal')).toBeHidden();
        await dm.locator('#drawerClose').click();
      }

      const player = await context.newPage();
      const playerErrors = watchConsole(player);
      await player.setViewportSize({ width: viewport.width, height: viewport.height });
      await player.goto('/?mode=player');
      await expect(player.getByTestId('castle-map')).toBeVisible();

      await dm.getByTestId('room-K36').click({ force: true });
      await expect(dm.getByTestId('battle-map-card')).toBeVisible();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_weeping_floor_drawer_' + viewport.name + '.png') });
      await dm.getByTestId('btn-open-battle-map').click();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_weeping_floor_viewer_' + viewport.name + '.png') });
      await dm.getByTestId('btn-show-battle-map').click();
      await expect(player.getByTestId('player-battle-map-modal')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toHaveAttribute('data-layer', 'player');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('Groom Figurine');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('Doss Lute');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K35');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K37');
      await player.screenshot({ path: path.join(ARTIFACTS, 'battle_map_k36_player_sync_' + viewport.name + '.png') });

      expect(dmErrors, dmErrors.join('\n')).toEqual([]);
      expect(playerErrors, playerErrors.join('\n')).toEqual([]);
      await context.close();
    }
  });

  test('segment 5 battle maps render, toggle layers, and sync player-safe view', async ({ browser }) => {
    test.setTimeout(420000);
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'ipad', width: 1024, height: 768 },
    ];
    const spireRooms = ['K47', 'K48', 'K49', 'K50', 'K51', 'K52', 'K53', 'K54', 'K55', 'K56', 'K57', 'K58'];
    const peakRooms = ['K59', 'K60', 'K60a'];
    const rooms = spireRooms.concat(peakRooms);
    const showcase = new Set(['K49', 'K56', 'K57', 'K59']);
    fs.mkdirSync(ARTIFACTS, { recursive: true });

    for (const viewport of viewports) {
      const context = await browser.newContext({ viewport, acceptDownloads: true });
      const dm = await context.newPage();
      const dmErrors = watchConsole(dm);
      await dm.setViewportSize({ width: viewport.width, height: viewport.height });
      await clearState(dm);
      await dm.reload();
      await dm.getByTestId('floor-spires').click();

      await expect(dm.getByTestId('battle-map-badge-K49')).toBeVisible();
      await dm.getByTestId('room-K49').hover();
      await expect(dm.getByTestId('map-tooltip')).toContainText('Battle Map');
      if (viewport.name === 'desktop') {
        await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_spires_floor_badges_desktop.png') });
      }

      for (const roomId of rooms) {
        if (peakRooms.includes(roomId)) {
          await dm.getByTestId('floor-peak').click();
        }
        await dm.getByTestId('room-' + roomId).click({ force: true });
        await expect(dm.getByTestId('battle-map-card')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-room-id', roomId);
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-grid')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-compass')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-scale')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-cols', /.+/);
        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_drawer_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-open-battle-map').click();
        const modal = dm.getByTestId('battle-map-modal');
        const viewerSvg = modal.getByTestId('battle-map-svg');
        await expect(modal).toBeVisible();
        await expect(viewerSvg).toBeVisible();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'dm');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-grid')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-compass')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-scale')).toBeVisible();
        await expect(viewerSvg).toContainText('25 ft');
        await expect(viewerSvg).toContainText('1 sq = 5 ft');

        if (roomId === 'K49') {
          await expect(viewerSvg).toContainText('Escher');
          await expect(viewerSvg).toContainText('→ K47');
        }
        if (roomId === 'K56') {
          await expect(viewerSvg).toContainText('Barovian');
          await expect(viewerSvg).toContainText('→ K57');
        }
        if (roomId === 'K57') {
          await expect(viewerSvg).toContainText('190 ft above courtyard');
          await expect(viewerSvg).toContainText('→ K58');
        }
        if (roomId === 'K59') {
          await expect(viewerSvg).toContainText('Pidlwick II');
          await expect(viewerSvg).toContainText('↓ K84');
        }

        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_svg.png') });
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_dm_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-battle-layer-player').click();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'player');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeHidden();
        await expect(viewerSvg).not.toContainText('Escher');
        await expect(viewerSvg).not.toContainText('Barovian');
        await expect(viewerSvg).not.toContainText('Pidlwick II');
        await expect(viewerSvg).not.toContainText('Rug of Smothering');
        await expect(viewerSvg).not.toContainText('→ K47');
        await expect(viewerSvg).not.toContainText('→ K58');
        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_player_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'off');
        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'on');

        if (roomId === 'K56') {
          const downloadPromise = dm.waitForEvent('download');
          await dm.getByTestId('btn-download-battle-svg').click();
          const download = await downloadPromise;
          expect(download.suggestedFilename().toLowerCase()).toContain('k56');
        }

        await dm.getByTestId('btn-battle-layer-dm').click();
        await dm.getByTestId('btn-close-battle-map').click();
        await expect(dm.getByTestId('battle-map-modal')).toBeHidden();
        await dm.locator('#drawerClose').click();
      }

      const player = await context.newPage();
      const playerErrors = watchConsole(player);
      await player.setViewportSize({ width: viewport.width, height: viewport.height });
      await player.goto('/?mode=player');
      await expect(player.getByTestId('castle-map')).toBeVisible();

      await dm.getByTestId('floor-spires').click();
      await dm.getByTestId('room-K56').click({ force: true });
      await expect(dm.getByTestId('battle-map-card')).toBeVisible();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_spires_floor_drawer_' + viewport.name + '.png') });
      await dm.getByTestId('btn-open-battle-map').click();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_spires_floor_viewer_' + viewport.name + '.png') });
      await dm.getByTestId('btn-show-battle-map').click();
      await expect(player.getByTestId('player-battle-map-modal')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toHaveAttribute('data-layer', 'player');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('Barovian');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('Gorah');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K55');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K57');
      await player.screenshot({ path: path.join(ARTIFACTS, 'battle_map_k56_player_sync_' + viewport.name + '.png') });

      expect(dmErrors, dmErrors.join('\n')).toEqual([]);
      expect(playerErrors, playerErrors.join('\n')).toEqual([]);
      await context.close();
    }
  });

  test('segment 6 battle maps render, toggle layers, and sync player-safe view', async ({ browser }) => {
    test.setTimeout(420000);
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'ipad', width: 1024, height: 768 },
    ];
    const larderRooms = ['K61', 'K62', 'K63', 'K64', 'K65', 'K66', 'K67', 'K68', 'K69'];
    const dungeonRooms = ['K70', 'K71', 'K72'];
    const rooms = larderRooms.concat(dungeonRooms);
    const showcase = new Set(['K62', 'K63', 'K67', 'K72']);
    fs.mkdirSync(ARTIFACTS, { recursive: true });

    for (const viewport of viewports) {
      const context = await browser.newContext({ viewport, acceptDownloads: true });
      const dm = await context.newPage();
      const dmErrors = watchConsole(dm);
      await dm.setViewportSize({ width: viewport.width, height: viewport.height });
      await clearState(dm);
      await dm.reload();
      await dm.getByTestId('floor-larders').click();

      await expect(dm.getByTestId('battle-map-badge-K62')).toBeVisible();
      await dm.getByTestId('room-K62').hover();
      await expect(dm.getByTestId('map-tooltip')).toContainText('Battle Map');
      if (viewport.name === 'desktop') {
        await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_larders_floor_badges_desktop.png') });
      }

      for (const roomId of rooms) {
        if (dungeonRooms.includes(roomId)) {
          await dm.getByTestId('floor-dungeons').click();
        }
        await dm.getByTestId('room-' + roomId).click({ force: true });
        await expect(dm.getByTestId('battle-map-card')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-room-id', roomId);
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-grid')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-compass')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-scale')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-cols', /.+/);
        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_drawer_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-open-battle-map').click();
        const modal = dm.getByTestId('battle-map-modal');
        const viewerSvg = modal.getByTestId('battle-map-svg');
        await expect(modal).toBeVisible();
        await expect(viewerSvg).toBeVisible();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'dm');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-grid')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-compass')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-scale')).toBeVisible();
        await expect(viewerSvg).toContainText('25 ft');
        await expect(viewerSvg).toContainText('1 sq = 5 ft');

        if (roomId === 'K62') {
          await expect(viewerSvg).toContainText('Cyrus Belview');
          await expect(viewerSvg).toContainText('→ K63');
        }
        if (roomId === 'K63') {
          await expect(viewerSvg).toContainText('Yellow Mold');
          await expect(viewerSvg).toContainText('→ K62');
        }
        if (roomId === 'K67') {
          await expect(viewerSvg).toContainText("Argynvost's Skull");
          await expect(viewerSvg).toContainText('→ K62');
        }
        if (roomId === 'K72') {
          await expect(viewerSvg).toContainText('Rahadin');
          await expect(viewerSvg).toContainText('K79');
        }

        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_svg.png') });
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_dm_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-battle-layer-player').click();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'player');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeHidden();
        await expect(viewerSvg).not.toContainText('Cyrus Belview');
        await expect(viewerSvg).not.toContainText('Yellow Mold');
        await expect(viewerSvg).not.toContainText("Argynvost's Skull");
        await expect(viewerSvg).not.toContainText('Rahadin');
        await expect(viewerSvg).not.toContainText('Sleep Gas');
        await expect(viewerSvg).not.toContainText('→ K62');
        await expect(viewerSvg).not.toContainText('→ K63');
        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_player_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'off');
        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'on');

        if (roomId === 'K67') {
          const downloadPromise = dm.waitForEvent('download');
          await dm.getByTestId('btn-download-battle-svg').click();
          const download = await downloadPromise;
          expect(download.suggestedFilename().toLowerCase()).toContain('k67');
        }

        await dm.getByTestId('btn-battle-layer-dm').click();
        await dm.getByTestId('btn-close-battle-map').click();
        await expect(dm.getByTestId('battle-map-modal')).toBeHidden();
        await dm.locator('#drawerClose').click();
      }

      const player = await context.newPage();
      const playerErrors = watchConsole(player);
      await player.setViewportSize({ width: viewport.width, height: viewport.height });
      await player.goto('/?mode=player');
      await expect(player.getByTestId('castle-map')).toBeVisible();

      await dm.getByTestId('floor-larders').click();
      await dm.getByTestId('room-K62').click({ force: true });
      await expect(dm.getByTestId('battle-map-card')).toBeVisible();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_larders_floor_drawer_' + viewport.name + '.png') });
      await dm.getByTestId('btn-open-battle-map').click();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_larders_floor_viewer_' + viewport.name + '.png') });
      await dm.getByTestId('btn-show-battle-map').click();
      await expect(player.getByTestId('player-battle-map-modal')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toHaveAttribute('data-layer', 'player');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('Cyrus Belview');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('Portcullis DC 20');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K61');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K67');
      await player.screenshot({ path: path.join(ARTIFACTS, 'battle_map_k62_player_sync_' + viewport.name + '.png') });

      expect(dmErrors, dmErrors.join('\n')).toEqual([]);
      expect(playerErrors, playerErrors.join('\n')).toEqual([]);
      await context.close();
    }
  });

  test('segment 7 battle maps render, toggle layers, and sync player-safe view', async ({ browser }) => {
    test.setTimeout(480000);
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'ipad', width: 1024, height: 768 },
    ];
    const dungeonRooms = ['K73', 'K74', 'K75', 'K76', 'K77', 'K78'];
    const cryptRooms = ['K79', 'K80', 'K81', 'K82', 'K83', 'K84', 'K85', 'K86', 'K87', 'K88'];
    const rooms = dungeonRooms.concat(cryptRooms);
    const showcase = new Set(['K76', 'K78', 'K84', 'K86']);
    fs.mkdirSync(ARTIFACTS, { recursive: true });

    for (const viewport of viewports) {
      const context = await browser.newContext({ viewport, acceptDownloads: true });
      const dm = await context.newPage();
      const dmErrors = watchConsole(dm);
      await dm.setViewportSize({ width: viewport.width, height: viewport.height });
      await clearState(dm);
      await dm.reload();
      await dm.getByTestId('floor-dungeons').click();

      await expect(dm.getByTestId('battle-map-badge-K76')).toBeVisible();
      await dm.getByTestId('room-K76').hover();
      await expect(dm.getByTestId('map-tooltip')).toContainText('Battle Map');
      if (viewport.name === 'desktop') {
        await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_dungeons_floor_badges_desktop.png') });
      }

      await dm.getByTestId('floor-catacombs').click();
      await expect(dm.getByTestId('battle-map-badge-K84')).toBeVisible();
      if (viewport.name === 'desktop') {
        await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_crypts_floor_badges_desktop.png') });
      }

      for (const roomId of rooms) {
        if (cryptRooms.includes(roomId)) {
          await dm.getByTestId('floor-catacombs').click();
        } else {
          await dm.getByTestId('floor-dungeons').click();
        }
        await dm.getByTestId('room-' + roomId).click({ force: true });
        await expect(dm.getByTestId('battle-map-card')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-room-id', roomId);
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-grid')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-compass')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview').getByTestId('battle-scale')).toBeVisible();
        await expect(dm.getByTestId('battle-map-preview-svg')).toHaveAttribute('data-cols', /.+/);
        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_drawer_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-open-battle-map').click();
        const modal = dm.getByTestId('battle-map-modal');
        const viewerSvg = modal.getByTestId('battle-map-svg');
        await expect(modal).toBeVisible();
        await expect(viewerSvg).toBeVisible();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'dm');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-grid')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-compass')).toBeVisible();
        await expect(viewerSvg.getByTestId('battle-scale')).toBeVisible();
        await expect(viewerSvg).toContainText('25 ft');
        await expect(viewerSvg).toContainText('1 sq = 5 ft');

        if (roomId === 'K76') {
          await expect(viewerSvg).toContainText('Strahd Zombies');
          await expect(viewerSvg).toContainText('→ K77');
        }
        if (roomId === 'K78') {
          await expect(viewerSvg).toContainText('Iron Golems');
          await expect(viewerSvg).toContainText('→ K83');
        }
        if (roomId === 'K84') {
          await expect(viewerSvg).toContainText('St. Markovia');
          await expect(viewerSvg).toContainText('→ K85');
        }
        if (roomId === 'K86') {
          await expect(viewerSvg).toContainText("Strahd's Coffin");
          await expect(viewerSvg).toContainText('→ K84');
        }

        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_svg.png') });
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_dm_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-battle-layer-player').click();
        await expect(viewerSvg).toHaveAttribute('data-layer', 'player');
        await expect(viewerSvg.getByTestId('battle-dm-layer')).toBeHidden();
        await expect(viewerSvg).not.toContainText('Strahd Zombies');
        await expect(viewerSvg).not.toContainText('Iron Golems');
        await expect(viewerSvg).not.toContainText('St. Markovia');
        await expect(viewerSvg).not.toContainText("Strahd's Coffin");
        await expect(viewerSvg).not.toContainText('→ K77');
        await expect(viewerSvg).not.toContainText('→ K83');
        await expect(viewerSvg).not.toContainText('→ K85');
        await expect(viewerSvg).not.toContainText('→ K84');
        if (showcase.has(roomId)) {
          await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_' + roomId.toLowerCase() + '_viewer_player_' + viewport.name + '.png') });
        }

        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'off');
        await dm.getByTestId('btn-battle-grid').click();
        await expect(viewerSvg).toHaveAttribute('data-grid', 'on');

        if (roomId === 'K78') {
          const downloadPromise = dm.waitForEvent('download');
          await dm.getByTestId('btn-download-battle-svg').click();
          const download = await downloadPromise;
          expect(download.suggestedFilename().toLowerCase()).toContain('k78');
        }

        await dm.getByTestId('btn-battle-layer-dm').click();
        await dm.getByTestId('btn-close-battle-map').click();
        await expect(dm.getByTestId('battle-map-modal')).toBeHidden();
        await dm.locator('#drawerClose').click();
      }

      const player = await context.newPage();
      const playerErrors = watchConsole(player);
      await player.setViewportSize({ width: viewport.width, height: viewport.height });
      await player.goto('/?mode=player');
      await expect(player.getByTestId('castle-map')).toBeVisible();

      await dm.getByTestId('floor-dungeons').click();
      await dm.getByTestId('room-K78').click({ force: true });
      await expect(dm.getByTestId('battle-map-card')).toBeVisible();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_dungeons_floor_drawer_' + viewport.name + '.png') });
      await dm.getByTestId('btn-open-battle-map').click();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'battle_map_dungeons_floor_viewer_' + viewport.name + '.png') });
      await dm.getByTestId('btn-show-battle-map').click();
      await expect(player.getByTestId('player-battle-map-modal')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toBeVisible();
      await expect(player.getByTestId('player-battle-map-svg')).toHaveAttribute('data-layer', 'player');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('Iron Golems');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('R:K37');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K77');
      await expect(player.getByTestId('player-battle-map-host')).not.toContainText('→ K83');
      await player.screenshot({ path: path.join(ARTIFACTS, 'battle_map_k78_player_sync_' + viewport.name + '.png') });

      expect(dmErrors, dmErrors.join('\n')).toEqual([]);
      expect(playerErrors, playerErrors.join('\n')).toEqual([]);
      await context.close();
    }
  });

  test('room connectors render, stay spoiler-safe, and sync discovery', async ({ browser }) => {
    test.setTimeout(180000);
    const viewports = [
      { name: 'desktop', width: 1366, height: 640 },
      { name: 'ipad', width: 1024, height: 768 },
      { name: 'mobile', width: 390, height: 844 },
    ];
    fs.mkdirSync(ARTIFACTS, { recursive: true });
    const floors = ['courtyard', 'main', 'court', 'weeping', 'spires', 'peak', 'larders', 'dungeons', 'catacombs'];

    for (const viewport of viewports) {
      const context = await browser.newContext({ viewport });
      const dm = await context.newPage();
      const dmErrors = watchConsole(dm);
      await clearState(dm);
      await dm.reload();
      await expect(dm.getByTestId('castle-map')).toBeVisible();
      await expect(dm.getByTestId('legend-normal')).toBeVisible();
      await expect(dm.getByTestId('legend-secret')).toBeVisible();

      for (const floor of floors) {
        await dm.getByTestId('floor-' + floor).click();
        await expect(dm.getByTestId('floor-' + floor)).toHaveClass(/active/);
        await expect(dm.getByTestId('castle-map')).toBeVisible();
        await expect.poll(async () => dm.evaluate((floorId) => {
          const graph = window.CASTLE_CONNECTORS.forFloor(floorId);
          const drawn = document.querySelectorAll('#castleMap [data-connector-id]').length;
          return drawn >= graph.length;
        }, floor)).toBeTruthy();
        const counts = await dm.evaluate((floorId) => {
          const graph = window.CASTLE_CONNECTORS.forFloor(floorId);
          const drawn = document.querySelectorAll('#castleMap [data-connector-id]').length;
          const secret = document.querySelectorAll('#castleMap [data-connector-kind="secret"]').length;
          return { expected: graph.length, drawn, secret, graphSecret: graph.filter((c) => c.kind === 'secret').length };
        }, floor);
        expect(counts.drawn, floor + ' connectors drawn').toBeGreaterThanOrEqual(counts.expected);
        expect(counts.secret).toBe(counts.graphSecret);
      }

      await dm.getByTestId('floor-weeping').click();
      await expect(dm.getByTestId('floor-weeping')).toHaveClass(/active/);
      await expect(dm.getByTestId('connector-conn-K37-K38-secret')).toBeVisible();
      await expect(dm.getByTestId('connector-conn-K36-K37')).toBeVisible();
      await dm.getByRole('button', { name: 'Reset view' }).click();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'dm_connectors_weeping_' + viewport.name + '.png') });

      await dm.getByTestId('floor-main').click();
      await expect(dm.getByTestId('floor-main')).toHaveClass(/active/);
      await expect(dm.getByTestId('connector-conn-K10-K11-secret')).toBeVisible();
      await dm.screenshot({ path: path.join(ARTIFACTS, 'dm_connectors_main_' + viewport.name + '.png') });

      const player = await context.newPage();
      const playerErrors = watchConsole(player);
      await player.setViewportSize(viewport);
      await player.goto('/?mode=player');
      await expect(player.getByTestId('castle-map')).toBeVisible();
      await player.getByTestId('floor-weeping').click();
      await expect(player.locator('#castleMap [data-connector-id]')).toHaveCount(0);
      await expect(player.getByTestId('connector-conn-K37-K38-secret')).toHaveCount(0);
      await expect(player.getByTestId('legend-secret')).toHaveCount(0);

      await dm.getByTestId('floor-weeping').click();
      await expect(dm.getByTestId('floor-weeping')).toHaveClass(/active/);
      await dm.getByTestId('room-K37').click();
      await dm.locator('#drawerClose').click();
      await dm.getByTestId('room-K38').click();
      await dm.locator('#drawerClose').click();
      await expect(player.getByTestId('room-K37')).toHaveAttribute('data-status', /explored|current/);
      await expect(player.getByTestId('room-K38')).toHaveAttribute('data-status', /explored|current/);
      await expect(player.getByTestId('connector-conn-K37-K38-secret')).toHaveCount(0);
      await expect(player.locator('#castleMap [data-connector-kind="secret"]')).toHaveCount(0);
      await player.getByRole('button', { name: 'Reset view' }).click();
      await player.screenshot({ path: path.join(ARTIFACTS, 'player_secret_hidden_' + viewport.name + '.png') });

      await dm.getByTestId('connector-handle-conn-K37-K38-secret').click({ force: true });
      await expect(dm.getByTestId('connector-conn-K37-K38-secret')).toHaveAttribute('data-discovered', '1');
      await expect(player.getByTestId('connector-conn-K37-K38-secret')).toBeVisible();
      await expect(player.getByTestId('connector-conn-K37-K38-secret')).toHaveAttribute('data-connector-kind', 'secret');
      await expect(player.getByTestId('legend-secret')).toBeVisible();
      await player.screenshot({ path: path.join(ARTIFACTS, 'player_secret_discovered_' + viewport.name + '.png') });

      await dm.reload();
      await dm.getByTestId('floor-weeping').click();
      await expect(dm.getByTestId('floor-weeping')).toHaveClass(/active/);
      await expect(dm.getByTestId('connector-conn-K37-K38-secret')).toHaveAttribute('data-discovered', '1');

      await dm.getByRole('button', { name: 'Reset view' }).click();
      await dm.getByTestId('room-K37').click({ force: true });
      await expect(dm.getByTestId('connection-conn-K37-K38-secret')).toBeVisible();
      await dm.getByTestId('toggle-connector-conn-K37-K38-secret').click({ force: true });
      await expect(player.getByTestId('connector-conn-K37-K38-secret')).toHaveCount(0);
      await dm.getByTestId('toggle-connector-conn-K36-K37').click({ force: true });
      await dm.locator('#drawerClose').click();
      await dm.getByTestId('room-K36').click({ force: true });
      await expect(player.getByTestId('connector-conn-K36-K37')).toBeVisible();
      await dm.locator('#drawerClose').click({ force: true });

      await dm.getByTestId('btn-save').click({ force: true });
      const code = await dm.evaluate(() => {
        const field = document.getElementById('saveCode');
        return field && field.value;
      });
      expect(String(code || '').startsWith('RAVENMAP1:')).toBeTruthy();
      dm.once('dialog', (dialog) => dialog.accept());
      await dm.getByTestId('btn-reset').click({ force: true });
      await dm.getByTestId('floor-weeping').click();
      await expect(dm.getByTestId('floor-weeping')).toHaveClass(/active/);
      await expect(dm.getByTestId('connector-conn-K37-K38-secret')).toHaveAttribute('data-discovered', '0');
      await dm.evaluate((saveCode) => {
        document.getElementById('saveCode').value = saveCode;
        document.getElementById('btnRestore').click();
      }, code);
      await dm.getByTestId('floor-weeping').click();
      await expect(dm.getByTestId('floor-weeping')).toHaveClass(/active/);
      await expect(dm.getByTestId('connector-conn-K36-K37')).toHaveAttribute('data-discovered', '1');

      expect(dmErrors, dmErrors.join('\n')).toEqual([]);
      expect(playerErrors, playerErrors.join('\n')).toEqual([]);
      await context.close();
    }
  });

  test('player view hides unexplored rooms, embeds table maps, and toggles the 5 ft grid', async ({ browser }) => {
    test.setTimeout(180000);
    fs.mkdirSync(ARTIFACTS, { recursive: true });
    const explored = ['K7', 'K8', 'K10', 'K14', 'K15'];
    const dmSpoilers = ['4 Wyrmlings', '8 Gargoyles', 'Secret DC 20', 'Icon 16d10', 'Illusion', '→ K8', '→ K14', 'Heart AC 15'];

    async function revealRooms(dm, roomIds) {
      await dm.getByTestId('floor-main').click();
      for (const roomId of roomIds) {
        if (await dm.getByTestId('room-drawer').isVisible()) {
          await dm.locator('#drawerClose').click();
        }
        await dm.getByTestId('room-' + roomId).click({ force: true });
      }
      if (await dm.getByTestId('room-drawer').isVisible()) {
        await dm.locator('#drawerClose').click();
      }
    }

    const context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
    const dm = await context.newPage();
    const dmErrors = watchConsole(dm);
    await clearState(dm);
    await dm.reload();
    await expect(dm.getByTestId('castle-map')).toBeVisible();
    await revealRooms(dm, explored);

    const player = await context.newPage();
    const playerErrors = watchConsole(player);
    await player.setViewportSize({ width: 1024, height: 768 });
    await player.goto('/?mode=player');
    await expect(player.getByTestId('castle-map')).toBeVisible();
    await player.getByTestId('floor-main').click();

    await expect(player.getByTestId('room-K9')).toHaveCount(0);
    await expect(player.getByTestId('room-K11')).toHaveCount(0);
    await expect(player.locator('#castleMap .fogged')).toHaveCount(0);
    await expect(player.locator('#castleMap .hidden-room')).toHaveCount(0);
    await expect(player.getByTestId('room-K9')).toHaveCount(0);
    const hiddenHit = await player.evaluate(() => {
      const rooms = Array.from(document.querySelectorAll('#castleMap [data-room-id]'));
      return rooms.map((node) => node.getAttribute('data-room-id'));
    });
    hiddenHit.forEach((id) => {
      expect(explored).toContain(id);
    });

    for (const roomId of explored) {
      await expect(player.getByTestId('room-' + roomId)).toBeVisible();
      await expect(player.getByTestId('room-' + roomId)).toHaveAttribute('data-status', /explored|current/);
      const embedded = player.getByTestId('embedded-battle-map-' + roomId);
      await expect(embedded).toBeVisible();
      await expect(embedded.getByTestId('battle-grid')).toBeVisible();
      await expect(embedded.locator('.bm-dm-layer')).toHaveCount(1);
      await expect(embedded.locator('.bm-dm-layer')).toBeHidden();
      await expect(player.getByTestId('embedded-battle-map-svg-' + roomId)).toHaveAttribute('data-layer', 'player');
      await expect(player.getByTestId('embedded-battle-map-svg-' + roomId)).toHaveAttribute('data-embedded', '1');
      for (const spoiler of dmSpoilers) {
        await expect(embedded).not.toContainText(spoiler);
      }
    }

    const collisions = await player.evaluate(() => {
      const ids = Array.from(document.querySelectorAll('#castleMap defs [id], #castleMap pattern[id], #castleMap clipPath[id], #castleMap linearGradient[id], #castleMap radialGradient[id], #castleMap filter[id]'))
        .map((node) => node.id);
      const unique = new Set(ids);
      return { count: ids.length, unique: unique.size, ids };
    });
    expect(collisions.count).toBeGreaterThan(20);
    expect(collisions.unique).toBe(collisions.count);
    expect(collisions.ids.every((id) => /^bm-K(7|8|10|14|15)-/.test(id))).toBeTruthy();

    await expect(player.getByTestId('connector-conn-K7-K8')).toBeVisible();
    await expect(player.getByTestId('connector-conn-K8-K9')).toHaveCount(0);

    await player.getByRole('button', { name: 'Reset view' }).click();
    await player.screenshot({ path: path.join(ARTIFACTS, 'player_view_fog_grid_on_ipad.png') });

    await player.getByTestId('btn-grid-toggle').click();
    await expect(player.getByTestId('btn-grid-toggle')).toHaveText('5 ft Grid: Off');
    for (const roomId of explored) {
      await expect(player.getByTestId('embedded-battle-map-' + roomId)).toHaveAttribute('data-grid', 'off');
      await expect(player.getByTestId('embedded-battle-map-' + roomId).getByTestId('battle-grid')).toBeHidden();
    }
    await player.screenshot({ path: path.join(ARTIFACTS, 'player_view_fog_grid_off_ipad.png') });

    await expect(dm.getByTestId('btn-grid-toggle')).toHaveText('5 ft Grid: Off');
    await player.getByTestId('btn-grid-toggle').click();
    await expect(player.getByTestId('btn-grid-toggle')).toHaveText('5 ft Grid: On');
    for (const roomId of explored) {
      await expect(player.getByTestId('embedded-battle-map-' + roomId).getByTestId('battle-grid')).toBeVisible();
    }

    await player.getByTestId('room-K10').click();
    await expect(player.getByTestId('player-battle-map-modal')).toBeVisible();
    await expect(player.getByTestId('player-battle-map-svg')).toHaveAttribute('data-layer', 'player');
    await expect(player.getByTestId('player-battle-map-host')).not.toContainText('Secret DC 20');
    await player.getByTestId('btn-player-battle-grid').click();
    await expect(player.getByTestId('player-battle-map-svg')).toHaveAttribute('data-grid', 'off');
    await player.getByTestId('btn-close-player-battle-map').click();

    await dm.getByTestId('btn-grid-toggle').click();
    await expect(player.getByTestId('btn-grid-toggle')).toHaveText('5 ft Grid: On');
    await dm.getByTestId('room-K10').click({ force: true });
    await dm.getByTestId('btn-open-battle-map').click();
    await dm.getByTestId('btn-show-battle-map').click();
    await expect(player.getByTestId('player-battle-map-modal')).toBeVisible();
    await player.getByTestId('btn-close-player-battle-map').click();

    await player.setViewportSize({ width: 1366, height: 768 });
    await player.getByRole('button', { name: 'Reset view' }).click();
    await player.getByRole('button', { name: 'Zoom out' }).click();
    await player.screenshot({ path: path.join(ARTIFACTS, 'player_view_fog_grid_on_desktop.png') });

    expect(dmErrors, dmErrors.join('\n')).toEqual([]);
    expect(playerErrors, playerErrors.join('\n')).toEqual([]);
    await context.close();
  });
});
