import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('hero and first gallery exhibit are visible without overlap', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1, name: 'Jonathan Chronister' })).toBeVisible();
  await expect(page.locator('#work')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Production Intelligence' })).toBeVisible();

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);

  const workTop = await page.locator('#work').evaluate((element) => element.getBoundingClientRect().top);
  const viewportHeight = page.viewportSize().height;
  expect(workTop).toBeLessThan(viewportHeight);
});

test('filters change the visible exhibits', async ({ page }) => {
  await page.getByRole('button', { name: 'AI and agents' }).click();
  await expect(page.getByRole('heading', { name: 'AI Search' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Windmill Agent Platform' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Avalanche IoT Control System' })).toBeHidden();
});

test('project details open as an accessible dialog and restore focus', async ({ page }) => {
  const openButton = page.getByRole('button', { name: 'View Production Intelligence details' });
  await openButton.click();
  const dialog = page.getByRole('dialog', { name: 'Production Intelligence' });
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(openButton).toBeFocused();
});

test('project case study exposes approved media with keyboard and button navigation', async ({ page }) => {
  await page.getByRole('button', { name: 'View Production Intelligence details' }).click();
  const dialog = page.getByRole('dialog', { name: 'Production Intelligence' });
  const image = dialog.locator('[data-dialog-media-image]');

  await expect(dialog.locator('[data-dialog-gallery]')).toBeVisible();
  await expect(image).toHaveAttribute('src', 'assets/kartorium-production.png');
  await expect(image).toHaveAttribute('alt', /Production Intelligence/i);

  await dialog.getByRole('button', { name: 'Next media' }).click();
  await expect(image).toHaveAttribute('src', 'assets/case-studies/production-oee-analytics-redacted.png');

  await page.keyboard.press('ArrowRight');
  await expect(image).toHaveAttribute('src', 'assets/case-studies/production-process-flow-redacted.png');

  await page.keyboard.press('ArrowLeft');
  await expect(image).toHaveAttribute('src', 'assets/case-studies/production-oee-analytics-redacted.png');
});

test('projects without approved media keep the generated-art fallback', async ({ page }) => {
  await page.getByRole('button', { name: 'View Avalanche IoT Control System details' }).click();
  const dialog = page.getByRole('dialog', { name: 'Avalanche IoT Control System' });
  await expect(dialog.locator('[data-dialog-gallery]')).toBeHidden();
  const imageState = await dialog.locator('[data-dialog-media-image]').evaluate((image) => ({
    complete: image.complete,
    width: image.naturalWidth
  }));
  expect(imageState.complete && imageState.width > 0).toBe(true);
});

test('Flashcards case study shows the synthetic redesign captures', async ({ page }) => {
  await page.getByRole('button', { name: 'View Flashcards details' }).click();
  const dialog = page.getByRole('dialog', { name: 'Flashcards' });
  const image = dialog.locator('[data-dialog-media-image]');

  await expect(dialog.locator('[data-dialog-gallery]')).toBeVisible();
  await expect(image).toHaveAttribute('src', 'assets/case-studies/flashcards-study-redesign.png');
  await dialog.getByRole('button', { name: 'Next media' }).click();
  await expect(image).toHaveAttribute('src', 'assets/case-studies/flashcards-deck-manager-redesign.png');
  await expect(dialog.locator('[data-dialog-media-caption]')).toContainText('synthetic preview data');
});

test('resume PDF and contact links are present', async ({ page }) => {
  const resumeLinks = page.getByRole('link', { name: /Open resume/i });
  await expect(resumeLinks).toHaveCount(3);
  for (let index = 0; index < 3; index += 1) {
    await expect(resumeLinks.nth(index)).toHaveAttribute('href', 'Jonathan_Chronister_Resume_2026.pdf');
  }
  await expect(page.getByRole('link', { name: /Email Jonny/i })).toHaveAttribute('href', 'mailto:JonnyChronister@gmail.com');
});

test('reduced motion disables hero animation', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
  await context.close();
});

test('images load and the page has no serious accessibility violations', async ({ page }) => {
  const imageState = await page.locator('img').evaluateAll((images) => images.map((image) => ({
    src: image.getAttribute('src'),
    complete: image.complete,
    width: image.naturalWidth
  })));
  expect(imageState.every((image) => image.complete && image.width > 0)).toBe(true);

  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((violation) => ['serious', 'critical'].includes(violation.impact));
  expect(serious).toEqual([]);
});
