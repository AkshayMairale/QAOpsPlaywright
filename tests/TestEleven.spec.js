import { test, expect, request } from '@playwright/test';

const loginPayload = { userEmail: 'akshaymairale56@gmail.com', userPassword: 'Akky#1234' };
let token = '';

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  const loginApiResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login', { data: loginPayload });
  expect(loginApiResponse.ok()).toBeTruthy();
  const loginApiResponseJson = await loginApiResponse.json();
  token = loginApiResponseJson.token;
  console.log(token);
});

test('First playwright test', async ({ page }) => {
  // set auth token before page loads
const productName = 'ZARA COAT 3';
  await page.addInitScript(value => {
    window.localStorage.setItem('token', value);
  }, token);
  await page.goto('https://rahulshettyacademy.com/client/');
  const products = page.locator('.card-body');
  //const context = await browser.newContext();
  //const page = await context.newPage();

  //await page.waitForLoadState('networkidle');
  await page.locator('.card-body b').last().waitFor();
  const titles = await page.locator('.card-body').allTextContents();
  console.log(titles);
  const Count=await products.count();
  for (let i = 0; i < Count; ++i) {
    const title = await products.nth(i).locator('b').textContent();
    if (title && title.trim() === productName) {
      await products.nth(i).locator("text=Add To Cart").click();
      break;
    }
  }
  await page.locator("[routerLink*='cart']").click();
  await page.locator("div li").nth(1).waitFor();
  await page.locator(`text=${productName}`).waitFor();
  await page.locator("text=Checkout").click();
  const isvisible = await page.locator(`h3:has-text("${productName}")`).isVisible();
  expect(isvisible).toBeTruthy();

  await page.locator('[placeholder="Select Country"]').type('ind', { delay: 100 });
  const dropdown = page.locator('.ta-results');
  await dropdown.waitFor({ state: 'visible' });
  const optionsCount = await dropdown.locator('button').count();
  for (let i = 0; i < optionsCount; ++i) {
    const optionText = await dropdown.locator('button').nth(i).textContent();
    if (optionText && optionText.trim() === 'India') {
      await dropdown.locator('button').nth(i).click();
      break;
    }
  }
});
