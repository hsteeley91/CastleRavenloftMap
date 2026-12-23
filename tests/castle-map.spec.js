const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const ARTIFACTS = '/opt/cursor/artifacts';

async function clearState(page) {
  await page.goto('/');
  await page.evaluate(() => localStorage.removeItem('ravenloft-map-v1'));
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

    await expect(player.getByTestId('room-K10')).toHaveAttribute('data-status', 'hidden');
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
});
