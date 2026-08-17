
import { test, expect } from '@playwright/test';

test('First playwright test', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://www.google.com");
  console.log(await page.title());

});


//Locators
//CSS selectors and Xpath
//CSS selector=tagName#idName or #idName
//tagName.class or .class or [class="className"] if class is present


test('Second Playwright Test', async ({ page }) => {

//const userName=page.locator("#username"); we can use it.
//   const context = await browser.newContext();
//   const page = await context.newPage();
  const ALLTextContent= page.locator("[style*='block']")
  await page.goto("https://uatportal.tourasuae.com/login");
  console.log(await page.title());
  //await expect(page).toHaveTitle("");
  await page.locator("#username").fill("aksha9521");
  await page.locator("#name").fill("Safexpay@12345678900");
  await page.getByRole('button',{name:'Login'}).click();
  await page.waitForTimeout(3000);
  await page.locator("#username").fill("aksha952");
  await page.locator("#name").fill("Safexpay@1234567890");
  await page.getByRole('button',{name:'Login'}).click();
  await page.locator("[style*='block']").first().textContent();
  await page.locator("[style*='block']").nth(0).textContent();
  console.log(await ALLTextContent.allTextContents());
  const allTestAvailable=await ALLTextContent.allTextContents();
  console.log(allTestAvailable);
  //await expect(page.locator("[style*='block']")).nth(1).toContainText('SJIHDWIUD');
  await page.locator("#otp_0").fill("1"); 
  await page.locator("#otp_1").fill("2");
  await page.locator("#otp_2").fill("3");
  await page.locator("#otp_3").fill("4"); 
  await page.getByRole('button', { name: 'Submit OTP' }).click(); 

  
});

//Both method is used for find the elements on web page
//Locator() is a general perpose selector method, we can pass CSS selectors, XPath, text,it gives you full flexibility, but also more responsibility to choose stable selectors,You're targeting elements without good accessibility attributes
//GetByRole()

// Why .fill() instead of .type()?
// .fill() clears the field first and enters text cleanly ✨
// Faster and more reliable
// Recommended by Playwright docs
// .type() simulates real keyboard typing (character-by-character) and is rarely needed
