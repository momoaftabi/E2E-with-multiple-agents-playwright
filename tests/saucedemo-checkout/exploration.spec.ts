import { test, expect } from '@playwright/test';
const APP_URL = 'https://www.saucedemo.com';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

test.describe('Saucedemo Exploratory Checkout', () => {
  test('Explore the checkout flow, capture UI state and errors', async ({ page }) => {
    await page.goto(APP_URL);
    await expect(page).toHaveTitle(/Swag Labs/);

    await page.fill('input[data-test="username"]', USERNAME);
    await page.fill('input[data-test="password"]', PASSWORD);
    await page.click('input[data-test="login-button"]');
    await page.waitForURL('**/inventory.html');
    await page.screenshot({ path: 'test-results/screenshots/01-inventory.png', fullPage: true });

    await page.click('button[id="add-to-cart-sauce-labs-backpack"]');
    await page.click('a.shopping_cart_link');
    await page.waitForURL('**/cart.html');
    await page.screenshot({ path: 'test-results/screenshots/02-cart.png', fullPage: true });

    await page.click('button[data-test="checkout"]');
    await page.waitForURL('**/checkout-step-one.html');
    await page.screenshot({ path: 'test-results/screenshots/03-checkout-info.png', fullPage: true });

    await page.click('input[data-test="continue"]');
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await page.screenshot({ path: 'test-results/screenshots/04-checkout-error-empty.png', fullPage: true });

    await page.fill('input[data-test="firstName"]', 'Test');
    await page.click('input[data-test="continue"]');
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required');
    await page.screenshot({ path: 'test-results/screenshots/05-checkout-error-lastname.png', fullPage: true });

    await page.fill('input[data-test="lastName"]', 'User');
    await page.click('input[data-test="continue"]');
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');
    await page.screenshot({ path: 'test-results/screenshots/06-checkout-error-postalcode.png', fullPage: true });

    await page.fill('input[data-test="postalCode"]', '90210');
    await page.click('input[data-test="continue"]');
    await page.waitForURL('**/checkout-step-two.html');
    await page.screenshot({ path: 'test-results/screenshots/07-overview.png', fullPage: true });

    await expect(page.locator('button[data-test="finish"]')).toBeVisible();
    await page.click('button[data-test="finish"]');
    await page.waitForURL('**/checkout-complete.html');
    await page.screenshot({ path: 'test-results/screenshots/08-confirmation.png', fullPage: true });
  });
});
