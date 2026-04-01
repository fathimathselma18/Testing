import { test, expect } from '@playwright/test'

test("Mouse Drag N Drop", async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/Static.html");

    await page.locator("//a[text()='Interactions']");
    await page.waitForTimeout(3000);

    const slogo = await page.locator('#angular');
    const demologo = await page.locator('#mongo');
    const sellogo = await page.locator('#node');

    const destination = await page.locator('#droparea');

    await slogo.dragTo(destination);
    await page.waitForTimeout(2000);
    await demologo.dragTo(destination);
    await page.waitForTimeout(2000);
    await sellogo.dragTo(destination);
    await page.waitForTimeout(3000);



});
