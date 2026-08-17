const{test,expect}=require('@playwright/test');
const { title } = require('node:process');
let webContext;
test.beforeAll( async({browser})=>{
const context= await browser.newContext();
const page   =await context.newPage();
await page.goto("https://rahulshettyacademy.com/client");
  console.log(await page.title());
  await page.locator('#userEmail').fill("anshika@gmail.com");
  await page.locator('#userPassword').fill("Iamking@000");
  await page.locator('//*[@type="submit"]').click();
  await page.waitForLoadState('networkidle');
  await context.storageState({path:'state.json'});
  webContext=await browser.newContext({storageState:'state.json'});

});

test('First playwright test', async () => {
const productName="ZARA COAT 3";
const page=await webContext.newPage();
await page.goto("https://rahulshettyacademy.com/client");
const products=page.locator(".card-body");
  //const context = await browser.newContext();
  //const page = await context.newPage();
  
  await page.locator(".card-body b").last().waitFor();
  const titles =await page.locator(".card-body").allTextContents();
  await console.log(titles);
  const Count=await products.count();
  for(let i=0;i< Count; ++i){
    const title = await products.nth(i).locator("b").textContent();
    if(title.trim() === productName){
      await products.nth(i).locator("text=Add To Cart").click();
      break;
    }
  }
  await page.locator("[routerLink*='cart']").click();
  await page.locator("div li").nth(1).waitFor();
  await page.locator(`text=${productName}`).waitFor();
  await page.locator("text=Checkout").click();
  const isvisible=await page.locator(`h3:has-text('${productName}')`).isVisible();
  //expect(isvisible).toBeTruthy();
 
  //await page.locator('[placeholder="Select Country"]').pressSequentially("India");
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
  
  }   
);
test('First playwright test2', async () => {
const productName="ZARA COAT 3";
const page=await webContext.newPage();
await page.goto("https://rahulshettyacademy.com/client");
console.log(title);

});