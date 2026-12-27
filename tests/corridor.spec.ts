import { expect, test, type Page } from '@playwright/test';
import { rooms } from '../lib/rooms';

const door = (page: Page, slug: string) => page.locator(`[data-door="${slug}"]`);
const intro = (page: Page) => page.locator('[data-intro-layer]');

/** How far the middle of a door is from the middle of the screen. */
const offCenter = (page: Page, slug: string) => door(page, slug).evaluate((spot) => {
  const { left, width } = spot.getBoundingClientRect();
  return Math.abs(left + width / 2 - window.innerWidth / 2);
});

let problems: string[] = [];
test.beforeEach(({ page }) => {
  problems = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') problems.push(message.text()); });
});
test.afterEach(async ({ page }) => {
  expect(problems).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
});

test('the intro plays with scrolling, ends on the wall and does not come back', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('“PORTFOLIO”')).toBeVisible({ timeout: 10_000 });
  await page.waitForFunction(() => document.documentElement.scrollHeight > innerHeight * 3);
  await expect(async () => {
    await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    await expect(intro(page)).toHaveCount(0, { timeout: 1500 });
  }).toPass();
  await expect(page.getByRole('heading', { name: 'Hey, I’m Tre.' })).toBeVisible();
  expect(await offCenter(page, 'story')).toBeLessThan(2);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Skip intro' })).toBeHidden();
});

test('the intro can be skipped, by button and by Escape', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Skip intro' }).click();
  await expect(intro(page)).toHaveCount(0);
  await page.goto('/?intro');
  await expect(page.getByRole('button', { name: 'Skip intro' })).toBeVisible();
  await page.waitForTimeout(300);
  await page.keyboard.press('Escape');
  await expect(intro(page)).toHaveCount(0);
  await expect(door(page, 'story').getByRole('button')).toBeVisible();
});

test('the intro can be replayed, left halfway, and replayed to the end', async ({ page }) => {
  await page.goto('/#fashion-designer');
  const replay = page.getByRole('button', { name: 'Replay intro' });
  const scrollTo = (part: number) => page.evaluate((f) => window.scrollTo(0, f * document.documentElement.scrollHeight), part);
  const wallIsWhole = async () => {
    await expect(intro(page)).toHaveCount(0);
    await expect(door(page, 'story').getByRole('button')).toBeVisible();
    await expect.poll(() => offCenter(page, 'story')).toBeLessThan(2);
    expect(await door(page, 'fashion-designer').evaluate((spot) => getComputedStyle(spot).transform)).toBe('none');
  };

  await replay.click();
  await expect(page.getByText('“PORTFOLIO”')).toBeVisible({ timeout: 10_000 });
  await scrollTo(0.5);
  await page.waitForTimeout(700);
  await page.getByRole('button', { name: 'Skip intro' }).click();
  await wallIsWhole();

  await replay.click();
  await expect(page.getByText('“PORTFOLIO”')).toBeVisible({ timeout: 10_000 });
  await scrollTo(1);
  await wallIsWhole();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Skip intro' })).toBeHidden();
});

test('scrolling and the arrow keys move along the wall', async ({ page }) => {
  await page.goto('/#story');
  const next = page.viewportSize()!.width > 760 ? 'fashion-designer' : 'web-developer';
  await expect.poll(() => offCenter(page, 'story')).toBeLessThan(2);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => offCenter(page, next)).toBeLessThan(2);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => offCenter(page, 'story')).toBeLessThan(2);
  await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
  await expect.poll(() => offCenter(page, 'cinematography')).toBeLessThan(2);
});

test('stepping back works from the button, Escape and the browser', async ({ page }) => {
  await page.goto('/#story');
  const walkUp = page.getByRole('button', { name: 'Story of Me: walk up to the door' });
  const stepBack = page.getByRole('button', { name: 'Step back' });
  for (const leave of [() => stepBack.click(), () => page.keyboard.press('Escape'), () => page.goBack()]) {
    await walkUp.click();
    await expect(stepBack).toBeVisible();
    await page.waitForTimeout(1000);
    await leave();
    await expect(stepBack).toHaveCount(0);
    await page.waitForTimeout(1000);
  }
  expect(await offCenter(page, 'story')).toBeLessThan(2);
});

for (const { slug, name } of rooms) {
  test(`${name} opens its room, and the way back leads to its door`, async ({ page }) => {
    await page.goto(`/#${slug}`);
    await expect.poll(() => offCenter(page, slug)).toBeLessThan(2);
    // By keyboard, as every door must work without a mouse.
    await door(page, slug).getByRole('button', { name: `${name}: walk up to the door` }).press('Enter');
    const open = page.getByRole('button', { name: 'Open the door', exact: true });
    await expect(open).toBeFocused();
    await page.waitForTimeout(1000);
    const box = (await door(page, slug).locator('[data-doorway]').boundingBox())!;
    const { width, height } = page.viewportSize()!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.y).toBeGreaterThanOrEqual(40);
    expect(box.x + box.width).toBeLessThanOrEqual(width);
    expect(box.y + box.height).toBeLessThanOrEqual(height);
    await open.press('Enter');
    await page.waitForURL(`**/rooms/${slug}`, { timeout: 20_000 });
    await expect(page.getByRole('heading', { name })).toBeVisible();
    await page.getByRole('link', { name: 'Back to the corridor' }).click();
    await expect.poll(() => offCenter(page, slug)).toBeLessThan(2);
  });
}

for (const { slug, knob } of [
  { slug: 'fashion-designer', knob: 'Zipper: open the door' },
  { slug: 'photographer', knob: 'Shutter' },
]) {
  test(`the ${slug} knob opens its door`, async ({ page }) => {
    await page.goto(`/#${slug}`);
    await expect.poll(() => offCenter(page, slug)).toBeLessThan(2);
    await door(page, slug).getByRole('button', { name: 'walk up' }).click();
    await page.waitForTimeout(1000);
    await door(page, slug).getByRole('button', { name: knob }).click();
    await page.waitForURL(`**/rooms/${slug}`, { timeout: 20_000 });
  });
}

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('there are no streaks, the wall arrives by itself, and doors still open', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByText('“PORTFOLIO”')).toBeVisible();
    await expect(intro(page)).toHaveCount(0);
    await door(page, 'story').getByRole('button').click();
    await page.getByRole('button', { name: 'Open the door', exact: true }).click();
    await page.waitForURL('**/rooms/story');
  });
});
