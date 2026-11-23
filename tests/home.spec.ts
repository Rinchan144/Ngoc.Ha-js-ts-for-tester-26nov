import { test, expect } from '@playwright/test';

test('can open the configured application', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveURL(/crm\.anhtester\.com/);
  await expect(page.locator('body')).toBeVisible();
});
