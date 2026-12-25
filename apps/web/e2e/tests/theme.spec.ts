import { test, expect } from '@playwright/test';

// Read-only: unlike user-flows.spec.ts, this never touches project or task data.
test.describe('Theme toggle', () => {
  test('should default to dark, switch to light, and persist across reload', async ({ page }) => {
    const html = page.locator('html');

    await page.goto('/');
    await expect(html).toHaveClass(/dark/);

    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await expect(html).not.toHaveClass(/dark/);

    await page.reload();
    await expect(page.getByRole('button', { name: 'Switch to dark theme' })).toBeVisible();
    await expect(html).not.toHaveClass(/dark/);

    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await expect(html).toHaveClass(/dark/);
  });
});
