const { test, expect } = require('@playwright/test');

// 🔹 Using data driven to login
const users = [
  {
    username: 'standard_user',
    password: 'secret_sauce'
  },
  {
    username: 'error_user',
    password: 'secret_sauce'
  },
  {
    username: 'visual_user',
    password: 'secret_sauce'
  }
];

users.forEach(({ username, password }) => {
  test(`Verification of cart buttons (${username})`, async ({ page }) => {

    // Maximize the browser window
    await page.setViewportSize({ width: 1920, height: 1080 });
   
    // Login to the Homepage
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', username);
    await page.fill('#password', password);
    await page.click('#login-button');

    // View first item
    await page.click('#item_4_title_link');

    // Add first item to the cart
    await page.click('button[data-test="add-to-cart"]');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Click back to products
    await page.click('[data-test="back-to-products"]');

    // View second item
    await page.click('#item_0_title_link');

    // Add second item to the cart
    await page.click('button[data-test="add-to-cart"]');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

    // View cart
    await page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('.title')).toHaveText('Your Cart');

    // Validate cart items count
    const cartItems = page.locator('.cart_item');
    await expect(cartItems).toHaveCount(2);

    // Ensure REMOVE button exists for each product
    const removeButtons = page.locator('button[data-test^="remove"]');
    await expect(removeButtons).toHaveCount(2);

    // Ensure Continue Shopping button is present
    await expect(page.locator('[data-test="continue-shopping"]')).toBeVisible();

    // Ensure Checkout button is present
    await expect(page.locator('[data-test="checkout"]')).toBeVisible();
  });
});
