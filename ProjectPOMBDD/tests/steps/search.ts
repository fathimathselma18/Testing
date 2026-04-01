import { test, expect } from '@playwright/test'
import { createBdd, DataTable } from 'playwright-bdd'
const { Given, When, Then } = createBdd();

import { SearchPOM } from '../../page/searchPOM';

let SearchPage: SearchPOM;
/*
// 1

Given('user is on bus search page', async ({ page }) => {
  await page.goto("https://www.easemytrip.com/bus/");
  SearchPage = new SearchPOM(page);
});

When('user fills the source', async ({ page }) => {
  await SearchPage.fillSource("Kochi");
  await expect(SearchPage.sourceCity).toHaveValue("Kochi");
});

When('user fills the destination', async ({ page }) => {
  await SearchPage.fillDest("Bengaluru");
  await expect(SearchPage.destinationCity).toHaveValue("Bengaluru");
});

When('user selects the date', async ({ page }) => {
  await SearchPage.fillDate();
});

Then('user should be redirected to list of available bus', async ({ page }) => {
  await expect(page).toHaveURL(/bus.easemytrip.com\/home\/list/);

});*/
/*

// 2

Given('user is on bus search page', async ({page}) => {
  await page.goto("https://www.easemytrip.com/bus/");
  SearchPage = new SearchPOM(page);
});

Given('user fills the source', async ({page}) => {
  await SearchPage.fillSource("Kochi");
  await expect(SearchPage.sourceCity).toHaveValue("Kochi");
});

Given('user selects the date', async ({page}) => {
   await SearchPage.fillDate();
});

Given('user clicks on search button', async ({page}) => {
   await SearchPage.search();
});

Then('user will get an error message', async ({page}) => {
   await expect(page.locator("#deserror")).toBeVisible();
});


*/
// 3
/*

Given('user is on bus search page', async ({page}) => {
  await page.goto("https://www.easemytrip.com/bus/");
  SearchPage = new SearchPOM(page);
});

Given('user fills the destination', async ({page}) => {
  await SearchPage.fillDest("Bengaluru");
  await expect(SearchPage.destinationCity).toHaveValue("Bengaluru");
});

Given('user selects the date', async ({page}) => {
  await SearchPage.fillDate();
});

Given('user clicks on search button', async ({page}) => {
 await SearchPage.search();
});

Then('user will get an error message', async ({page}) => {
  await expect(page.locator("#srcerror")).toBeVisible();

});
*/
// 4
/*
Given('user is on bus search page', async ({page}) => {
  await page.goto("https://www.easemytrip.com/bus/");
  SearchPage = new SearchPOM(page);
});

Given('user clicks on search button', async ({page}) => {
  await SearchPage.search();
});

Then('user will get an error message', async ({page}) => {
  await expect(page.locator("#srcerror")).toBeVisible();


  
});
*/

//5


Given('user is on bus search page', async ({page}) => {
  await page.goto("https://www.easemytrip.com/bus/");
  SearchPage = new SearchPOM(page);
});

Given('user selects the date', async ({page}) => {
  await SearchPage.fillDate();

});

Given('user clicks on search button', async ({page}) => {
   await SearchPage.search();
});

Then('user will get an error message', async ({page}) => {
  await expect(page.locator("#srcerror")).toBeVisible();
  await expect(page.locator("#deserror")).toBeVisible();


});
