# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SaucedoCodeOrderPlace.spec.js >> Order Placeed Successfully 3:Sauce Labs Bolt T-Shirt
- Location: tests\SaucedoCodeOrderPlace.spec.js:7:1

# Error details

```
Error: locator.textContent: Target page, context or browser has been closed
Call log:
  - waiting for locator('.inventory_item').nth(4).locator('.inventory_item_name')

```

# Test source

```ts
  1  | class SaudoCodeProductSelectionPage{
  2  | constructor(page){
  3  | this.productText=page.locator(".inventory_item");
  4  | this.SelectOption=page.locator(".product_sort_container");
  5  | this.CartLink=page.locator('.shopping_cart_link');
  6  | 
  7  | }
  8  | async productSelectionPage(productName){
  9  | const Count=await this.productText.count();
  10 | console.log(Count);
  11 | await this.SelectOption.selectOption("Name (Z to A)");
  12 | 
  13 | 
  14 | for(let i=0;i<Count;i++){
> 15 |     const producTitles=await this.productText.nth(i).locator('.inventory_item_name ').textContent();
     |                                                                                       ^ Error: locator.textContent: Target page, context or browser has been closed
  16 |  if(producTitles===productName){
  17 |     const cart = this.productText.nth(i).getByRole("button", { name: "Add to cart" });
  18 |     await cart.click();
  19 |     await this.CartLink.click();
  20 |     
  21 |  }
  22 |   }
  23 | 
  24 | 
  25 | 
  26 | 
  27 | 
  28 | }
  29 | 
  30 | }
  31 | module.exports={SaudoCodeProductSelectionPage};
```