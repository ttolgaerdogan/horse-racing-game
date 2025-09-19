import { test, expect } from '@playwright/test';

test.describe('Horse Racing App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display main elements', async ({ page }) => {
    await expect(page.getByText('Horse Racing')).toBeVisible();

    await expect(
      page.getByRole('button', { name: 'GENERATE PROGRAM' })
    ).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'START / PAUSE' })
    ).toBeVisible();

    await expect(page.getByText('Horse List (1 - 20)')).toBeVisible();

    await expect(page.getByText('FINISH')).toBeVisible();
  });

  test('should generate horses and program', async ({ page }) => {
    await page.getByRole('button', { name: 'GENERATE PROGRAM' }).click();

    await expect(page.locator('.row')).toHaveCount(20);

    const firstHorse = page.locator('.row').first();
    await expect(firstHorse.locator('.cell.name')).toContainText('Horse');
    await expect(firstHorse.locator('.cell.cond')).toContainText(/\d+/);
    await expect(firstHorse.locator('.cell.color')).toContainText(
      /Red|Blue|Green|Yellow|Orange|Purple|Pink|Cyan|Magenta|Lime|Brown|Gray|Black|White|Navy|Teal|Maroon|Olive|Silver|Gold/
    );
  });

  test('should start and pause race', async ({ page }) => {
    await page.getByRole('button', { name: 'GENERATE PROGRAM' }).click();
    await expect(page.locator('.row')).toHaveCount(20);

    await page.getByRole('button', { name: 'START / PAUSE' }).click();

    const horses = page.locator('.horse');
    await expect(horses.first()).toBeVisible();

    await page.getByRole('button', { name: 'PAUSE / PAUSE' }).click();
  });

  test('should display race track with lanes', async ({ page }) => {
    await page.getByRole('button', { name: 'GENERATE PROGRAM' }).click();

    const lanes = page.locator('.lane');
    await expect(lanes).toHaveCount(10);

    for (let i = 1; i <= 10; i++) {
      await expect(page.locator('.lane-index').nth(i - 1)).toContainText(
        i.toString()
      );
    }
  });

  test('should show lap information', async ({ page }) => {
    await page.getByRole('button', { name: 'GENERATE PROGRAM' }).click();

    await expect(page.getByText(/1\. Lap \d+m/)).toBeVisible();
  });
});
