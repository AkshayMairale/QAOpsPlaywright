import { test, expect } from '@playwright/test';

test('First playwright test', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Male");
    await page.getByPlaceholder("Password")
    await page.getByPlaceholder("Password").fill("Akky#1234");
    await page.getByRole("button",{name:'submit'}).click();
    await page.getByText("Protractor Tutorial").isVisible();
    //await page.locator("//*[text()='Shop']").click();
    await page.getByRole("link",{name:"Shop"}).click();
    // const Count =await page.locator('//*[@class="row"]').count();
    // for(let i=0;i<Count;i++){
    //     const text=page.locator('//*[@class="col-lg-3 col-md-6 mb-3"]').nth(i).allTextContents();
    //     if((await text).includes("Blackberry")){
    //         await page.locator('//*[@class="col-lg-3 col-md-6 mb-3"]').nth(i).click();
    //         break;
    //     }
    // }
    //await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();
    await page.locator('//*[@class="col-lg-3 col-md-6 mb-3"]').filter({ hasText: 'Blackberry' }).getByRole("button").click();
    await page.pause();


});