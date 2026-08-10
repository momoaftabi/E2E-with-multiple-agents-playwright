import { test, expect, type Page } from '@playwright/test';
const APP_URL = 'https://www.saucedemo.com';
const USERNAME = 'standard_user';
const PASSWORD = 'secret_sauce';

async function login(page: Page) {
  await page.goto(APP_URL);
  await page.fill('input[data-test="username"]', USERNAME);
  await page.fill('input[data-test="password"]', PASSWORD);
  await page.click('input[data-test="login-button"]');
  await expect(page).toHaveURL(/.*inventory.html/);
}

async function addBackpackToCart(page: Page) {
  await expect(page.locator('button[id="add-to-cart-sauce-labs-backpack"]')).toBeVisible();
  await page.click('button[id="add-to-cart-sauce-labs-backpack"]');
  await page.click('a.shopping_cart_link');
  await expect(page).toHaveURL(/.*cart.html/);
}

async function enterCheckoutInfo(page: Page, firstName: string, lastName: string, postalCode: string) {
  await expect(page.locator('input[data-test="firstName"]')).toBeVisible();
  await expect(page.locator('input[data-test="lastName"]')).toBeVisible();
  await expect(page.locator('input[data-test="postalCode"]')).toBeVisible();
  await page.fill('input[data-test="firstName"]', firstName);
  await page.fill('input[data-test="lastName"]', lastName);
  await page.fill('input[data-test="postalCode"]', postalCode);
  await page.click('input[data-test="continue"]');
}

test.describe('Saucedemo Checkout Flow', () => {
  test('Cart Review and Start Checkout', async ({ page }) => {
    await login(page);
    await addBackpackToCart(page);

    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('.inventory_item_price')).toHaveText('$29.99');
    await expect(page.locator('.cart_quantity')).toHaveText('1');
    await expect(page.locator('button[data-test="checkout"]')).toBeVisible();
    await expect(page.locator('button[data-test="continue-shopping"]')).toBeVisible();
  });

  test('Checkout Information Entry Validation', async ({ page }) => {
    await login(page);
    await addBackpackToCart(page);
    await page.click('button[data-test="checkout"]');
    await expect(page).toHaveURL(/.*checkout-step-one.html/);

    await page.click('input[data-test="continue"]');
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');

    await page.fill('input[data-test="firstName"]', 'Test');
    await page.click('input[data-test="continue"]');
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required');

    await page.fill('input[data-test="lastName"]', 'User');
    await page.click('input[data-test="continue"]');
    await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');

    await page.fill('input[data-test="postalCode"]', '90210');
    await page.click('input[data-test="continue"]');
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
  });

  test('Checkout Overview Summary', async ({ page }) => {
    await login(page);
    await addBackpackToCart(page);
    await page.click('button[data-test="checkout"]');
    await enterCheckoutInfo(page, 'Test', 'User', '90210');
    await expect(page).toHaveURL(/.*checkout-step-two.html/);

    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('.summary_info')).toContainText('Payment Information');
    await expect(page.locator('.summary_info')).toContainText('Shipping Information');
    await expect(page.locator('.summary_subtotal_label')).toContainText('Item total:');
    await expect(page.locator('.summary_tax_label')).toContainText('Tax:');
    await expect(page.locator('.summary_total_label')).toContainText('Total:');
    await expect(page.locator('button[data-test="cancel"]')).toBeVisible();
    await expect(page.locator('button[data-test="finish"]')).toBeVisible();
  });

  test('Order Completion and Confirmation', async ({ page }) => {
    await login(page);
    await addBackpackToCart(page);
    await page.click('button[data-test="checkout"]');
    await enterCheckoutInfo(page, 'Test', 'User', '90210');
    await page.click('button[data-test="finish"]');
    await expect(page).toHaveURL(/.*checkout-complete.html/);

    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
    await expect(page.locator('.complete-text')).toBeVisible();
    await expect(page.locator('button[data-test="back-to-products"]')).toBeVisible();
    await page.click('button[data-test="back-to-products"]');
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });
});
