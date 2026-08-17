import{test,expect} from  '@playwright/test';
import { promises } from 'node:dns';
test("Login Check Functionlity", async({page})=> {
const email="akshaymairale56@gmail.com";
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await page. locator('//*[@id="userEmail"]').fill(email);
await page. locator('//*[@formcontrolname="userPassword"]').fill("Akky#1234");
await page. locator('//*[@type="submit"]').click();
await page.locator('//*[@style="float: right;"]').first().click();
await page.locator('//*[@class="btn btn-custom"]').nth(2).click();
const printText=await page.locator("//*[text()='ADIDAS ORIGINAL']").textContent();
console.log(printText);
await page.getByRole('button',{name:"Buy Now"}).click();
//await page.locator("//*[text()='Buy Now']").click();
await page. locator('//*[@type="text"]').nth(0).clear();
await page. locator('//*[@type="text"]').nth(0).fill("4542 99312223 9292 2293");
const selectOptionFromDropdown=await page.locator('//*[@class="input ddl"]').nth(0);
selectOptionFromDropdown.selectOption("08");
const selectOptionFromDropdown1=await page.locator('//*[@class="input ddl"]').nth(1);
selectOptionFromDropdown1.selectOption("05");
await page. locator('//*[@class="input txt"]').nth(0).fill("123");
await page. locator('//*[@class="input txt"]').nth(1).fill("Akshay Mairale");
await page. locator('//*[@name="coupon"]').fill("rahulshettyacademy");
await page.locator('//*[text()="Apply Coupon"]').click();
await page.locator('//*[text()="Place Order "]').click();
expect(await page.locator('//*[text()="akshaymairale56@gmail.com"]')).toHaveText(email);
await page.locator('[placeholder="Select Country"]').type("ind",{delay:100});
 const dropdown=page.locator('.ta-results');
 await dropdown.waitFor({ state: 'visible' });
 const optionsCount=await dropdown.locator("button").count();
 for(let i=0; i<optionsCount;++i)
  {
  const optionText=await dropdown.locator("button").nth(i).textContent();
  if(optionText.trim()==="India")
    {
    await dropdown.locator("button").nth(i).click();
    break;
  }
 }   
await page.locator('//*[text()="Place Order "]').click()

});
