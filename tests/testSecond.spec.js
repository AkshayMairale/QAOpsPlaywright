import { test, expect } from '@playwright/test';
import { promises } from 'node:dns';

test('First playwright test', async ({ page }) => {

  //const context = await browser.newContext();
  //const page = await context.newPage();
  await page.goto("https://rahulshettyacademy.com/client");
  console.log(await page.title());
  await page.locator('#userEmail').fill("anshika@gmail.com");
  await page.locator('#userPassword').fill("Iamking@000");
  await page.locator('//*[@type="submit"]').click();
  //await page.waitForLoadState('networkidle');
  await page.locator(".card-body b").last().waitFor();
  await page.locator(".card-body b").last().textContent();
  const ATTTestContents=await page.locator(".card-body b").allTextContents();
  console.log(ATTTestContents);

});



test("Dropdown Selector", async({page}) => {
await page.goto("https://rahulshettyacademy.com/loginpagePractise");
  console.log(await page.title());
  await page.locator('//*[@name="username"]').fill("anshika@gmail.com");
  await page.locator('//*[@name="password"]').fill("Iamking@000");
  await page.locator(".radiotextsty").last().click();
  await page.locator('//*[@type="button"]').last().click();
  const checkassertion= await page.locator(".radiotextsty").last().isChecked();
  console.log(checkassertion);
  await expect(page.locator(".radiotextsty").last()).toBeChecked();
  const dropdown=await page.locator('select.form-control');
  await dropdown.selectOption("Teacher");
  await page.locator('//*[@id="terms"]').click();//Or we can used toBeChecked() or unChecked()
  await page.locator('//*[@id="signInBtn"]').click();
  const partialLinkText=page.locator("[href*='documents-request']");
  await expect(partialLinkText).toHaveAttribute("class","blinkingText");
  await page.pause();

});

test("Child windows handle",async({browser})=>{

  const context=await browser.newContext();
  const page= await context.newPage();
  await page.goto("https://rahulshettyacademy.com/loginpagePractise");
  await page.locator('//*[@name="username"]').fill("anshika@gmail.com");
  await page.locator('//*[@name="password"]').fill("Iamking@000");
  const newLinkText=page.locator("[href*='documents-request']");
  //newLinkText.click();
  //await page.pause();
  //await expect(newLinkText).toHaveAttribute("class","blinkingText");

  const [NewPageObject]=await Promise.all([
  context.waitForEvent('page'),
  newLinkText.click(),
  ])
   const printText=await NewPageObject.locator(".red").textContent();
   console.log(printText);
   const Split=printText.split("@")[1];
   //const domainName=Split[1].split(" ")[0];
   console.log(Split);
   console.log(await page.locator('//*[@name="username"]').inputValue());
   console.log(await page.locator('//*[@name="password"]').inputValue());
   page.pause();


});


                    
                  