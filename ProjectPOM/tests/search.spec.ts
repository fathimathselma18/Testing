import { test, expect, Page } from "@playwright/test";
import { SearchPOM } from "../page/search";

let SearchPage: SearchPOM;

test.beforeEach(async ({ page }) => {
    await page.goto("https://www.easemytrip.com/bus/");
    SearchPage = new SearchPOM(page);
})

test.describe("Search with multiple ways", () => {

    test("Validate source input field", async ({ page }) => {
        await SearchPage.fillSource("Kochi");
        await expect(SearchPage.sourceCity).toHaveValue("Kochi");
    });

    test("Validate destination input field", async ({ page }) => {
        await SearchPage.fillDest("Bengaluru");
        await expect(SearchPage.destinationCity).toHaveValue("Bengaluru");
    });

    test("Validate search with valid source and destination", async ({ page }) => {

        await SearchPage.fillSource("Kochi");
        await SearchPage.fillDest("Bengaluru");
        await SearchPage.fillDate();
        // await SearchPage.search();

        await page.waitForLoadState();

        await expect(page).toHaveURL(/bus.easemytrip.com\/home\/list/);
    });

    test("Validate search functionality without destination", async ({ page }) => {

        await SearchPage.fillSource("Kochi");
        await SearchPage.fillDate();
        await SearchPage.search();

        await expect(page.locator("#deserror")).toBeVisible();
    });

    test("Validate search functionality without Source", async ({ page }) => {

        await SearchPage.fillDest("Bengaluru");
        await SearchPage.fillDate();
        await SearchPage.search();

        await expect(page.locator("#srcerror")).toBeVisible();
    });

});