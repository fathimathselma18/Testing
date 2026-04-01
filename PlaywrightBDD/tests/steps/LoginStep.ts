//scenario1
import{test, expect}from '@playwright/test'
import {createBdd, DataTable} from 'playwright-bdd'
const {Given, When, Then} = createBdd();

// /*Created By:Selma
// Reviewed by:
// Description:Steps to login with scenario outline
// */

// Given('user is on login page', async ({page}) => {
//   await page.goto('https://www.saucedemo.com/');
// });

// When('user enters username', async ({page}) => {
//   await page.locator('#user-name').fill('standard_user');
// });

// When('User enters password', async ({page}) => {
//   await page.locator('#password').fill('secret_sauce');
// });

// When('user clicks on login button', async ({page}) => {
//  await page.locator('#login-button').click();
// });

// Then('User is logged inn successfully', async ({page}) => {
//     const actualURL=page.url();
//     await expect(actualURL).toBe('https://www.saucedemo.com/inventory.html');
// });

// Then('User is able to navigate to product', async ({page}) => {
//     let actualtitle=await page.getByText('Products').textContent();
//     await expect(actualtitle).toBe('Products');
  
// });



// //Scenario 2

// When('User enters locked username', async ({page}) => {
//   await page.locator('#user-name').fill('locked_user');
// });

// When('User enter password', async ({page}) => {
//   await page.locator('#password').fill('secret_sauce');
// });

// Then('User gets an error message', async ({page}) => {
//   await page.locator('//h3[@data-test="error"]');
// });

// Then('User is back on login page', async ({page}) => {
//   await expect(page).toHaveURL('https://www.saucedemo.com/');
//   //await expect(page.url()).toBe("https://www.saucedemo.com/"); (can also write like this)
// });



// //scenario 3
// Given('User is on login page', async ({page}) => {
//   await page.goto('https://www.saucedemo.com/');
  
// });

// When('User enters username as {string}', async ({page}, username) => {
//   await page.locator('#user-name').fill(username);
// });

// When('user enter password as {string}', async ({page}, password) => {
//  await page.locator('#password').fill(password);
// });


// Then('user is logged in successfully', async ({page}) => {
//     const actualURL=page.url();
//     await expect(actualURL).toBe('https://www.saucedemo.com/inventory.html');
 
// });

// Then('User is able to navigate to product page', async ({page}) => {
//   let actualtitle=await page.getByText("Product").textContent();
//   await expect(actualtitle).toBe('Products');
// });


//scenario 4

// Given('User is on login page', async ({page}) => {
//  await page.goto('https://www.saucedemo.com/');
// });

// When('User enters {string}', async ({page}, username) => {
//  await page.locator('#user-name').fill(username);
// });

// When('user enter {string}', async ({page}, password) => {
//   await page.locator('#password').fill(password);
// });

// When('user clicks on login button', async ({page}) => {
//  await page.locator('#login-button').click();
// });

// Then('user is logged in successfully', async ({page}) => {
//   const actualURL=page.url();
//   await expect(actualURL).toBe('https://www.saucedemo.com/inventory.html');
// });

// Then('User is able to navigate to product page', async ({page}) => {
//   let actualtitle=await page.getByText("Product").textContent();
//   await expect(actualtitle).toBe('Products');

// });

//scenario 5
Given('User is on login page', async ({page}) => {
   await page.goto('https://www.saucedemo.com/');
});

When('User enters <username> and enter <password>', async ({page}, dataTable: DataTable) =>  {
  const userLogin = dataTable.hashes();
  const user =userLogin[1].username
  const pass= userLogin[1].password
  await page.locator('#user-name').fill(user);
  await page.locator('#password').fill(pass);

});

When('user clicks on login button', async ({page}) => {
  await page.locator('#login-button').click();
});

Then('user is logged in successfully', async ({page}) => {
   const actualURL=page.url();
   await expect(actualURL).toBe('https://www.saucedemo.com/inventory.html');
});

Then('User is able to navigate to product page', async ({page}) => {
   let actualtitle=await page.getByText("Product").textContent();
  await expect(actualtitle).toBe('Products');
});




