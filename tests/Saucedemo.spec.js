import { test, expect } from '@playwright/test';

test('@regression login test case', async ({ page }) => {

    // Open website
    await page.goto('https://www.saucedemo.com/');

    // Enter username
    await page.locator('#user-name').fill('standard_user');

    // Enter password
    await page.locator('#password').fill('secret_sauce');

    // Click Login
    await page.locator('#login-button').click();

    // Verify login successful
    await expect(page).toHaveURL(/inventory/);

    // Take screenshot
    await page.screenshot({
        path: 'screenshots/login-success.png',
        fullPage: true
    });

    console.log('Login successful!');
});

import { test, expect } from '@playwright/test';

test('@e2e test case for saucededmo website', async ({ page }) => {

    // Open website
    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Verify Home / Products page
    await expect(page).toHaveURL(/inventory/);

    // Verify Products heading
    await expect(page.locator('.title')).toHaveText('Products');

    // Add first product to cart
    await page.locator('.inventory_item').first()
        .getByRole('button', { name: /Add to cart/i })
        .click();

    // Open cart
    await page.locator('.shopping_cart_link').click();

    // Verify cart page
    await expect(page.locator('.title')).toHaveText('Your Cart');

    console.log('Home page test completed successfully!');
});

import { test, expect } from '@playwright/test';

test('@sanity login test case', async ({ page }) => {

    // Open website
    await page.goto('https://www.saucedemo.com/');

    // Login
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Verify Products page
    await expect(page.locator('.title')).toHaveText('Products');

    // Open menu
    await page.locator('#react-burger-menu-btn').click();

    // Click Logout
    await page.locator('#logout_sidebar_link').click();

    // Verify user is logged out
    await expect(page.locator('#login-button')).toBeVisible();

    console.log('Logout successful!');

});

