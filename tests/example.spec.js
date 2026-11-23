const { test, expect } = require('@playwright/test');

test('JavaScript test can use Playwright', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('body')).toBeVisible();
});
