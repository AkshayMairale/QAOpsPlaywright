import { test, expect } from '@playwright/test';
test('First playwright test', async ({ page }) => {
  //const context = await browser.newContext();
  //const page = await context.newPage();
    const email = 'akshaymairale56@gmail.com';
    const productName = 'ZARA COAT 3';

    await page.goto('https://rahulshettyacademy.com/client');
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill('Akky#1234');
    await page.getByRole('button',{name:'Login'}).click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").nth(1).waitFor();
    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:" Add To Cart"}).click();
    await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();
    await page.getByRole("button",{name:"Buy Now"}).click();
    //await page.locator("//*[text()='Checkout']").waitFor();
    //await page.getByRole("button",{name :"Checkout"}).click();
    await page. locator('//*[@type="text"]').nth(0).clear();
    await page. locator('//*[@type="text"]').nth(0).fill("4542 99312223 9292 2293");
    const selectFromDropdown=await page.locator('select.input.ddl');
    selectFromDropdown.nth(0).selectOption("08");
    selectFromDropdown.nth(1).selectOption("05");
    await page.locator('//*[@type="text"]').nth(2).fill("Akshay Mairale");
    await page.locator('//*[@class="input txt ng-untouched ng-pristine ng-valid"]').fill("Akslin");
    await page.getByPlaceholder("Select Country").pressSequentially("ind");
    await page.getByRole('button',{name:"India"}).nth(1).click();
    // const dropdown=await page.locator('//*[@class="ta-results list-group ng-star-inserted"]');
    // await dropdown.first().waitFor();
    // const optionCount=await dropdown.count();
    // for(let i=0;i<optionCount;i++){
    //   const text=await dropdown.nth(i).textContent();
    //   if(text?.includes("India")){
    //     await dropdown.nth(i).click();
    //     break;
    //   }
    // }
    await page.locator('//*[text()="Place Order "]').click();
    const Text= await page.locator('.ng-star-inserted').nth(3).textContent();
    console.log(Text);
    //await page.pause();
});