import { test, expect } from "@playwright/test";

test("To validate login functionality with valid credentials", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");

    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("password").fill("secret_sauce");

    await page.getByRole("button", { name: "Login" }).click();
    let actualValue = await page.getByText("Products").textContent();

    // await expect(page.url()).toBe("https://www.saucedemo.com/login.html"); //1.Hard assertion
    // await expect(actualValue).toBe("Products"); //2.Hard assertion


    // await expect.soft(page.url()).toBe("https://www.saucedemo.com/login.html"); //1.soft assertion
    // await expect.soft(actualValue).toBe("Products"); //2.soft assertion



});



test("To validate login functionality with invalid credentials", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");


    await page.locator("#user-name").fill("locked_out_user");
    await page.locator("input[data-test='password']").fill("secret_sauce");
    await page.locator(".submit-button").click();
});

