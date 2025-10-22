import { test, expect } from '@playwright/test';

test('redirect on root to landing', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveURL('/land/1');
});