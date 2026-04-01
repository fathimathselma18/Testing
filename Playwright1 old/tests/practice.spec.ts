import { test, expect } from "@playwright/test";
test("To validate firstname field is wrking", async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/Register.html")

    await page.locator('input[placeholder="First Name"]').click();
    await page.locator('input[placeholder="First Name"]').fill('selma');




});

// expect(page.locator('//div[text()="Filter"]')).toBeVisible()  //egs for validation
// expect(page).toHaveTitle("Bus Lists")


