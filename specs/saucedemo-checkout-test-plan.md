# Saucedemo Checkout Test Plan

## Application
- URL: https://www.saucedemo.com
- Test Credentials:
  - Username: `standard_user`
  - Password: `secret_sauce`

## Scope
Test the complete Saucedemo checkout workflow from cart review through order confirmation, including UI validation, negative entry validation, edge cases, navigation behavior, and multi-browser coverage.

## Acceptance Criteria Coverage
- AC1: Cart Review
- AC2: Checkout Information Entry
- AC3: Order Overview
- AC4: Order Completion
- AC5: Error Handling
- Navigation flow and cancellation behavior
- UI element visibility and correctness across checkout pages
- Edge cases for invalid, empty, and boundary input values

## Test Scenarios

### 1. Cart Review and Start Checkout
**Objective:** Confirm that cart contents are displayed correctly and that checkout can begin.

**Steps:**
1. Open https://www.saucedemo.com.
2. Log in with `standard_user` / `secret_sauce`.
3. Add the product "Sauce Labs Backpack" to the cart.
4. Open the shopping cart.
5. Verify the cart page shows the item name, description, price, quantity, and item total.
6. Verify the cart page displays the checkout button and continue shopping link.

**Expected Results:**
- The user lands on the inventory page after login.
- The selected item appears in the cart with correct details.
- Checkout controls are visible and functional.

### 2. Checkout Information Entry Validation
**Objective:** Validate required checkout fields and error handling.

**Steps:**
1. Start from a populated cart and click `Checkout`.
2. On the checkout information page, click `Continue` with all fields empty.
3. Enter only `First Name`, click `Continue`.
4. Enter only `Last Name`, click `Continue`.
5. Enter only `Zip/Postal Code`, click `Continue`.
6. Enter `First Name`, `Last Name`, and an invalid `Zip/Postal Code` like `@@@`, then click `Continue`.

**Expected Results:**
- The page shows validation messages for the missing fields.
- Invalid postal code input does not allow progression.
- Required fields are enforced and clearly labeled.

### 3. Checkout Overview Summary
**Objective:** Verify order summary content and totals before finishing.

**Steps:**
1. Enter valid checkout information: `Test`, `User`, `90210`.
2. Click `Continue`.
3. Verify the checkout overview page loads.
4. Confirm the selected item is displayed with name, price, and quantity.
5. Verify that payment and shipping sections appear.
6. Confirm the order subtotal, tax, and total are visible.
7. Verify the `Cancel` and `Finish` buttons are present.

**Expected Results:**
- The overview page reflects the selected order items.
- All cost summary values are visible.
- The user can cancel or finish the order from this page.

### 4. Order Completion and Confirmation
**Objective:** Confirm successful order completion and cart reset.

**Steps:**
1. From the overview page, click `Finish`.
2. Verify the order confirmation page appears.
3. Confirm the success message is displayed.
4. Verify the `Back Home` button is visible.
5. Click `Back Home` and confirm the user returns to the inventory page.
6. Confirm the shopping cart is cleared.

**Expected Results:**
- The order confirmation page shows the success message.
- The user can return to products.
- The cart badge is cleared after completion.

### 5. Checkout Navigation and UI Validation
**Objective:** Verify navigation and UI consistency during the checkout flow.

**Steps:**
1. Add an item to the cart and proceed to checkout information.
2. Verify checkout page labels, input placeholders, and button text.
3. Cancel from the checkout information page or use page navigation to return to the cart.
4. Re-enter checkout and proceed to overview.
5. Click `Cancel` on the overview page.
6. Verify the user returns to the inventory page and the cart still contains the item.
7. Confirm the checkout flow can restart cleanly.

**Expected Results:**
- UI labels and buttons are present and correctly named.
- Cancel navigation preserves cart state.
- The user can restart checkout after cancellation.

## Test Data Requirements
- Valid credentials: `standard_user` / `secret_sauce`
- Valid checkout data: `Test`, `User`, `90210`
- Invalid data: empty values, `@@@`, partial zip codes

## Notes
- Use Playwright with Chromium, Firefox, and WebKit.
- Prefer stable selectors such as `data-test` attributes.
- Capture screenshots for key flow states, errors, and confirmation.
