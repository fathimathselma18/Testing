
import { test, expect } from "@playwright/test";

test("To validate login functionality with valid credentials", async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/Register.html");

    await page.getByPlaceholder("First Name").fill("Robot");
    await page.getByPlaceholder("Last Name").fill("Automation");

    await page.locator("textarea[ng-model='Adress']").fill("123 Main Street");

    await page.locator("input[type='email']").fill("robot.automation@example.com");
    await page.locator("input[type='tel']").fill("123456789");

    //await page.locator("input[value='Male']").check();


    const totalGenders = await page.locator("input[name='radiooptions']");
    console.log("Total genders:" + await totalGenders.count());

    for (let i = 0; i < await totalGenders.count(); i++) {
        const rowValue = totalGenders.nth(i);
        const genderValue = await rowValue.getAttribute("value");
        console.log("Gender Value:" + genderValue);
        if (genderValue === "FeMale") {
            await rowValue.check();
            break;
        }
    }

    const totalhobbies = await page.locator("input[type='checkbox']");
    console.log("Total Hobbies:" + await totalhobbies.count());

    for (let i = 0; i < await totalhobbies.count(); i++) {
        const rowValue = totalhobbies.nth(i);
        const hobbyValue = await rowValue.getAttribute("value");
        console.log("Hobby Value:" + hobbyValue);
        if (hobbyValue === "Cricket" || hobbyValue === "Hockey") {
            await rowValue.check();
            continue;
        }
    }


    await page.locator("#msdd").click();
    await page.locator(",ui-corner-all").locator('a', { hasText: 'English' }).click();


    // await page.locator("Skills").selectOption("Java");//Select  by value
    await page.locator("")








    await page.locator("span[role='combobox']").click();
    const searchBox = page.locator("input[type='search']");
    searchBox.fill("india");
    await page.locator("li", { hasText: "india" }).click();








});