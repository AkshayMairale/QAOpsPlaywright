const{test,expect}=require('@playwright/test');
test("More Validation",async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("https://www.google.com");
    // await page.goBack();
    // await page.goForward();
    // await page.bringToFront();
    await expect(page.locator("#displayed-text")).toBeVisible();;
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    page.on('dialog',dialog=>dialog.accept());
    await page.locator('//*[@id="confirmbtn"]').click();
//when we accept(Ok) the popup then we use accept() method and when we cancel the popup then we use dismiss()
    await page.locator('//*[@id="mousehover"]').hover();
    await page.locator("//*[text()='Top']").click();
    const storeIframe=page.frameLocator('//*[@name="iframe-name"]');
    await storeIframe.locator('li [href="lifetime-access"]:visible').click();
    const tectCheck=await storeIframe.locator(" .text h2").textContent();
    console.log(tectCheck);
    tectCheck.split(" ")[1];
   

});