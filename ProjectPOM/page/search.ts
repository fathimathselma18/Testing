import { Page } from '@playwright/test'

export class SearchPOM {
    readonly page: Page
    readonly sourceCity
    readonly destinationCity
    readonly date
    readonly searchButton

    constructor(page: Page) {
        this.page = page;
        this.sourceCity = page.locator("#txtSrcCity");
        this.destinationCity = page.locator("#txtDesCity");
        this.date = page.locator("//div[text()='Today']");
        this.searchButton = page.locator("#srcbtn");
    }

    async fillSource(srccity: string) {
        await this.sourceCity.fill(srccity);
        await this.page.locator("//div[contains(@class,'auto_sugg_tttl')]", { hasText: srccity }).first().click();
    }

    async fillDest(destCity: string) {
        await this.destinationCity.fill(destCity);
        await this.page.locator("//div[contains(@class,'auto_sugg_tttl')]", { hasText: destCity }).first().click();
    }

    async fillDate() {
        await this.date.click();
    }

    async search() {
        await this.searchButton.click();
    }
}