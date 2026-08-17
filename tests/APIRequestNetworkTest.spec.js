const { test, expect, request } = require('@playwright/test');

test("Enter the fake request", async ({ browser }) => {
    const context=await browser.newContext();
    const page=await context.newPage();
        // await page.route('**/*.{jpg,png,jpeg}',
    //     route=>route.abort()
    // );

    await page.on('request',request=>console.log(request.url()));
    await page.on('response',response=>console.log(response.url(),response.status()));
    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    console.log(await page.title());
    //await page.waitForLoadState('networkidle');
    await page.locator('//*[@id="username"]').fill("anshika@gmail.com"); 
    await page.locator('//*[@id="password"]').fill("Iamking@000");
    await page.locator('//*[@type="submit"]').click();
    await page.locator(".card-body b").last().waitFor();
    await page.page('[routerlink="/dashboard/myorders"]').click();

    // await page.route("https://rahulshettyacademy.com/api/ecom/user/get-cart-count/*",
    //     route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/user/get-cart-count/87848887438283847" })),
    //     await page.locator("button:has-text('View')").first().click();
    //     expect(await page.locator("p")).last().toHavetext("You are not authorize to view this order");
        await page.pause();
    
});