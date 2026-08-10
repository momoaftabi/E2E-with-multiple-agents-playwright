import { test, expect } from '@playwright/test';
const APP_URL = 'https://www.saucedemo.com';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

async function login(page) {
  await page.goto(APP_URL);
  await page.fill('input[data-test="username"]', USERNAME);
  await page.fill('input[data-test="password"]', PASSWORD);
  await page.click('input[data-test="login-button"]');
  await expect(page).toHaveURL(/.*inventory.html/);
}

async function addBackpackToCart(page) {
  await page.click('button[id="add-to-cart-sauce-labs-backpack"]');
  await page.click('a.shopping_cart_link');
  await expect(page).toHaveURL(/.*cart.html/);
}

async function enterCheckoutInfo(page, firstName: string, lastName: string, postalCode: string) {
  await page.click('button[data-test="checkout"]');
  await page.fill('input[data-test="firstName"]', firstName);
  await page.fill('input[data-test="lastName"]', lastName);
  await page.fill('input[data-test="postalCode"]', postalCode);
  await page.click('input[data-test="continue"]');
}

test.describe('Saucedemo Checkout Navigation and UI Validation', () => {
  test('Validate cancel behavior and restart checkout', async ({ page }) => {
    await login(page);
    await addBackpackToCart(page);

    await page.click('button[data-test="checkout"]');
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information');
    await expect(page.locator('input[data-test="firstName"]')).toBeVisible();
    await expect(page.locator('input[data-test="lastName"]')).toBeVisible();
    await expect(page.locator('input[data-test="postalCode"]')).toBeVisible();
    await expect(page.locator('button[data-test="cancel"]')).toBeVisible();
    await expect(page.locator('input[data-test="continue"]')).toBeVisible();

    await page.click('button[data-test="cancel"]');
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(page.locator('.cart_item')).toHaveCount(1);

    await enterCheckoutInfo(page, 'Test', 'User', '90210');
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await expect(page.locator('button[data-test="cancel"]')).toBeVisible();
    await expect(page.locator('button[data-test="finish"]')).toBeVisible();

    await page.click('button[data-test="cancel"]');
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  });
});
