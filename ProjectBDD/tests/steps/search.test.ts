/*
// 1.


import{test, expect}from '@playwright/test'
import {createBdd, DataTable} from 'playwright-bdd'
const {Given, When, Then} = createBdd();


Given('user is on bus search page', async ({page}) => {
 await page.goto('https://www.easemytrip.com/bus/')
});

When('user fills the source', async ({page}) => {
  await page.locator("#txtSrcCity").fill('Kochi');
  await page.locator("//div[contains(@class,'auto_sugg_tttl ng-binding')and text()='Kochi']").click();

});

When('user fills the destination', async ({page}) => {
   await page.locator("#txtDesCity").fill('Bengaluru');
   await page.locator("//div[contains(@class ,'auto_sugg_tttl')  and text()='Bengaluru']").click();

});

When('user selects the date', async ({page}) => {
  await page.locator("//div[@class='date-controls-sec' and text()='Today']").click()

  
});

// When('user clicks on search button', async ({page}) => {
//    await page.locator("#srcbtn").click();
// });

Then('user should be redirected to list of available bus', async ({page}) => {
 await expect(page).toHaveURL("https://bus.easemytrip.com/home/list?org=Kochi&des=Bengaluru&date=30-03-2026&searchid=216_122&CCode=IN&AppCode=Emt");
 await page.waitForTimeout(3000);

 console.log("Testcase 1");
});
*/
// 2.
/*
Given('user is on bus search page', async ({}) => {
  // Step: Given user is on bus search page
  // From: tests\features\search.feature:11:5
});

Given('user fills the source', async ({}) => {
  // Step: And user fills the source
  // From: tests\features\search.feature:12:5
});

Given('user selects the date', async ({}) => {
  // Step: And user selects the date
  // From: tests\features\search.feature:13:5
});

Given('user clicks on search button', async ({}) => {
  // Step: And user clicks on search button
  // From: tests\features\search.feature:14:5
});

Then('user will get an error message', async ({}) => {
  // Step: Then user will get an error message
  // From: tests\features\search.feature:15:5
});

*/

// 3.

/*
Given('user is on bus search page', async ({}) => {
  // Step: Given user is on bus search page
  // From: tests\features\search.feature:17:5
});

Given('user fills the destination', async ({}) => {
  // Step: And user fills the destination
  // From: tests\features\search.feature:18:5
});

Given('user selects the date', async ({}) => {
  // Step: And user selects the date
  // From: tests\features\search.feature:19:5
});

Given('user clicks on search button', async ({}) => {
  // Step: And user clicks on search button
  // From: tests\features\search.feature:20:5
});

Then('user will get an error message', async ({}) => {
  // Step: Then user will get an error message
  // From: tests\features\search.feature:21:5
});
*/

// 4
/*
Given('user is on bus search page', async ({}) => {
  // Step: Given user is on bus search page
  // From: tests\features\search.feature:23:5
});

Given('user fills the source', async ({}) => {
  // Step: And user fills the source
  // From: tests\features\search.feature:24:5
});

Given('user fills the destination', async ({}) => {
  // Step: And user fills the destination
  // From: tests\features\search.feature:25:5
});

Given('user clicks on search button', async ({}) => {
  // Step: And user clicks on search button
  // From: tests\features\search.feature:26:5
});

Then('user will get an error message', async ({}) => {
  // Step: Then user will get an error message
  // From: tests\features\search.feature:27:5
});
*/

// 5
/*

Given('user is on bus search page', async ({}) => {
  // Step: Given user is on bus search page
  // From: tests\features\search.feature:29:5
});

Given('user selects the date', async ({}) => {
  // Step: And user selects the date
  // From: tests\features\search.feature:30:5
});

Given('user clicks on search button', async ({}) => {
  // Step: And user clicks on search button
  // From: tests\features\search.feature:31:5
});

Then('user will get an error message', async ({}) => {
  // Step: Then user will get an error message
  // From: tests\features\search.feature:32:5
});
*/

