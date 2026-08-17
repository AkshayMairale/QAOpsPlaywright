const { test, expect, request } = require('@playwright/test');
const payload = { userEmail: 'akshaymairale56@gmail.com', userPassword: 'Akky#1234' };
const orderPayload = { orders: [{ country: 'Cuba', productOrderedId: '6960eac0c941646b7a8b3e68' }] };
let token;
let orderID1;

test.beforeAll(async () => {
  const apiContext = await request.newContext();
  const loginAPI = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login', {
    data: payload,
  });

  expect(loginAPI.ok()).toBeTruthy();
  const loginAPIJson = await loginAPI.json();
  console.log(loginAPIJson);
  token = loginAPIJson.token;
  console.log(token);

  const orderResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {
    data: orderPayload,
    headers: {
      Authorization: token,
      'Content-Type': 'application/json',
    },
  });

  const orderResponseJson = await orderResponse.json();
  orderID1 = orderResponseJson.orders[0];
});

test('Order placed', async ({ page }) => {
  await page.addInitScript((value) => {
    window.localStorage.setItem('token', value);
  }, token);

  await page.goto('https://rahulshettyacademy.com/client/');
  await page.locator('[routerlink="/dashboard/myorders"]').click();
  await page.locator('tbody').last().waitFor();

  const rows = page.locator('tbody tr');
  const rowCount = await rows.count();

  for (let i = 0; i < rowCount; i++) {
    const rowOrderID = await rows.nth(i).locator('th').textContent();
    if (orderID1.includes(rowOrderID)) {
      await rows.nth(i).locator('button').first().click();
      break;
    }
  }
});

