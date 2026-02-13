import { test, expect } from '@playwright/test';

test('Navigate to Client Work and verify visibility', async ({ page }) => {
  // Step 1: Navigate to the EPAM homepage
  await page.goto('https://www.epam.com/');

  // Step 2: Navigate to the Services page
  await page.goto('https://www.epam.com/services');

  // Step 3: Click on the "Explore Our Client Work" link
  await page.locator('text=Explore Our Client Work').click();

  // Step 4: Verify that the "Client Work" text is visible on the page
  await expect(page.locator('text=Client Work')).toBeVisible();
});