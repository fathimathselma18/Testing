import { test, expect } from 'playwright/test'

test('Testing Alert Box', async ({ page }) => {


    await page.goto("https://demo.automationtesting.in/Alterts.html");

    await page.locator("//button[@class='btn btn-danger']").click();
    await page.waitForTimeout(3000);
    page.on('dialog', async dialog => {
        console.log('Alert Box Message:${dialog.message}');
        await dialog.accept();

    })
    await page.waitForTimeout(3000);

});

test('Testing confirm box with Ok button', async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/Alerts.html");

    await page.locator("//a[@href='#CancelTab']").click();
    await page.locator('//button[@class="btn btn-primary"]').click();
    await page.waitForTimeout(3000);
    page.on('dialog', async dialog => {
        console.log('Confirm Box Message:$[dialog.message}');
        await dialog.accept();
        console.log(page.locator("//p[@id='demo']").textContent());
    })
    await page.waitForTimeout(3000);

});

test('Testing prompt Box with Ok button', async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/Alerts.html");

    await page.locator("//a[@href='#Textbox']").click();
    await page.locator("//buttton[@class='btn btn-info']").click();
    await page.waitForTimeout(3000);
    page.on('dialog', async dialog => {
        console.log('Prompt Box Message: ${dialog.message}');
        await dialog.accept("Selma");
        console.log(page.locator("//p[@id='demol']").textContent());

    })

});

test('Testing Prompt Box with cancel button', async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/Alerts.html");

    await page.locator("//a[@href='Textbox']").click();
    await page.locator("//button[@")
})
