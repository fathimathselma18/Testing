import { test, expect, BrowserContext, Page } from "@playwright/test";

test.only("Handling Windows Tabbed Page", async ({ browser }) => {
    const context: BrowserContext = await browser.newContext();

    const page: Page = await context.newPage();
    await page.goto('https://www.easemytrip.com/bus/');
    const parent = page.url();
    console.log(parent);

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        await page.locator("//a[@href='https://www.easemytrip.com/offers/bus.html?new']").click()

    ])

    await newPage.waitForLoadState();
    console.log(newPage.url());



});