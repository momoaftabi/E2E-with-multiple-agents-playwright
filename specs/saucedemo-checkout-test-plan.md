# Saucedemo Checkout Test Plan

## Application
- URL: https://www.saucedemo.com
- Test Credentials:
  - Username: `standard_user`
  - Password: `secret_sauce`

## Scope
Test the full e-commerce checkout flow for Saucedemo, including cart review, checkout information entry, order overview, order completion, validation errors, and navigation controls.

## Acceptance Criteria Coverage
- AC1: Cart Review
- AC2: Checkout Information Entry
- AC3: Order Overview
- AC4: Order Completion
- AC5: Error Handling

## Test Scenarios

### 1. Cart Review and Start Checkout
**Objective:** Verify cart contents, pricing details, and checkout initiation.

**Steps:**
1. Navigate to https://www.saucedemo.com.
2. Log in with `standard_user` / `secret_sauce`.
3. Add one item to the cart.
4. Open the cart page.
5. Verify the cart page shows the selected item name, description, price, quantity, and total.
6. Verify there is a `Checkout` button and a `Continue Shopping` option.

**Expected Results:**
- User is logged in and redirected to the inventory page.
- The cart contains the selected item with correct details.
- The page displays total price calculation.
- Checkout controls are visible.

### 2. Checkout Information Entry Validation
**Objective:** Verify mandatory checkout information fields and error messages.

**Steps:**
1. Start from the cart page with items in the cart.
2. Click `Checkout`.
3. On the checkout information page, leave all fields empty and click `Continue`.
4. Enter only First Name then click `Continue`.
5. Enter only Last Name then click `Continue`.
6. Enter only Zip/Postal Code then click `Continue`.
7. Enter invalid characters in one or more fields and click `Continue`.

**Expected Results:**
- The checkout information page loads with fields for First Name, Last Name, and Zip/Postal Code.
- Missing fields show validation errors.
- Invalid input is rejected and shows an appropriate error message.
- The user cannot proceed until all fields are valid.

### 3. Checkout Overview Summary
**Objective:** Verify the order overview page shows items, payment/shipping info, and totals.

**Steps:**
1. Enter valid checkout information: First Name `Test`, Last Name `User`, Zip/Postal Code `90210`.
2. Click `Continue`.
3. Verify the order overview page loads.
4. Confirm that the selected item is displayed with name, price, and quantity.
5. Verify payment and shipping information sections are present.
6. Verify subtotal, tax, and total amount are displayed.
7. Confirm `Cancel` and `Finish` buttons are visible.

**Expected Results:**
- The overview page shows an accurate summary of the order.
- Price calculations are displayed correctly.
- The user can cancel or finish the order.

### 4. Order Completion and Confirmation
**Objective:** Verify the final order confirmation page and cart reset.

**Steps:**
1. From the checkout overview page, click `Finish`.
2. Verify the order confirmation page loads.
3. Verify a success message appears confirming the order.
4. Verify a `Back Home` button is visible.
5. Click `Back Home` and confirm the user returns to the products page.
6. Verify the cart is empty.

**Expected Results:**
- The order confirmation page loads with a success message.
- The user can return to the home/products page.
- The cart is cleared after completing the order.

### 5. Checkout Cancellation and Navigation
**Objective:** Verify cancel and back navigation during checkout.

**Steps:**
1. Add an item to cart and proceed to checkout information.
2. Click `Cancel` on the checkout overview page.
3. Verify the user returns to the cart page.
4. Start checkout again, enter valid checkout information, and navigate back from the overview page if possible.

**Expected Results:**
- Cancel returns the user to the cart page.
- The cart remains intact.
- User can restart checkout after cancellation.

## Test Data Requirements
- Valid user credentials: `standard_user` / `secret_sauce`
- Valid checkout information: `Test User`, `90210`
- Invalid checkout values: empty fields, special characters, incomplete postal code

## Notes
- Execute across Chromium, Firefox, and WebKit.
- Use stable selectors such as `data-test` attributes.
- Validate both positive and negative checkout flows.
