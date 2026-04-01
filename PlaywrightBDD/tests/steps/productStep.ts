import{test, expect}from '@playwright/test'
import {createBdd, DataTable} from 'playwright-bdd'
const {Given, When, Then} = createBdd();

Given('user is on login page', async ({page}) => {
    await page.goto('https://www.saucedemo.com/');
});

When('user enters username', async ({page}) => {
    await page.getByPlaceholder("uername")
  
});

When('user enters password', async ({page}) => {
    await page.getByPlaceholder("password")
});

When('clicks on login button', async ({page}) => {
  // Step: And clicks on login button
  // From: tests\features\products.feature:7:5
});

Given('user is logged in', async ({page}) => {
 const actualURL =page.url();
 await expect(actualURL)
});

When('user clicks on product', async ({page}) => {
  // Step: When user clicks on product
  // From: tests\features\products.feature:12:5
});

Then('the product description is available', async ({page}) => {
  // Step: Then the product description is available
  // From: tests\features\products.feature:13:5
});

When('user clicks on add to cart button', async ({page}) => {
  await page.locator("#add-to-cart").click();
});

Then('the product is added to the cart', async ({page}) => {
  const actualCartValue = await page.locator("//span[@data-test='shopping-cart-badge']")
  await expect.()
});

When('user clicks on cart menu', async ({page}) => {
  // Step: When user clicks on cart menu
  // From: tests\features\products.feature:16:5
});
Then('the cart is opened', async ({page}) => {
  // Step: Then the cart is opened
  // From: tests\features\products.feature:17:5
});

Then('user is able to view the added product', async ({page}) => {
  const actualProduct = await page.getByText(productName).textContent();


});

When('user clicks on a product', async ({page}) => {
  // Step: When user clicks on a product
  // From: tests\features\products.feature:22:5
});

/* created by : selma
reviewed by:test manager
description: steps for view a product description*/

Then('user is able to see the entire product description', async ({page}) => {
  const description = await page.locator("//div[@data-test='inventory-item-desc']");
  await expect(description).toBeVisible();
});