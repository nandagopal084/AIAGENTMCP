import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('https://playwright.dev');
  
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
  
  // Expect an element pointing to the Wikipedia page.
  const getStarted = page.getByRole('link', { name: 'Get started' });
  await expect(getStarted).toBeVisible();
});

test('example navigation', async ({ page }) => {
  await page.goto('https://playwright.dev');
  
  // Click on the Get started link.
  const getStarted = page.getByRole('link', { name: 'Get started' });
  await getStarted.click();
  
  // Expects the URL to contain intro.
  await expect(page).toHaveURL(/.*intro/);
});
