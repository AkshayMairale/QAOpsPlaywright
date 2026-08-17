# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SaucedoCodeOrderPlace.spec.js >> Order Placeed Successfully 2:Sauce Labs Bike Light
- Location: tests\SaucedoCodeOrderPlace.spec.js:7:1

# Error details

```
Test timeout of 50000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 50000ms exceeded.
Call log:
  - waiting for locator('.inventory_item').nth(5).locator('.inventory_item_name')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e11]: Swag Labs
        - generic [ref=e14]: "1"
      - generic [ref=e16]: Your Cart
    - generic [ref=e18]:
      - generic [ref=e19]:
        - generic [ref=e20]: QTY
        - generic [ref=e21]: Description
        - generic [ref=e22]:
          - generic [ref=e23]: "1"
          - generic [ref=e24]:
            - link "Sauce Labs Bike Light" [ref=e25] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e26]: Sauce Labs Bike Light
            - generic [ref=e27]: A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.
            - generic [ref=e28]:
              - generic [ref=e29]: $9.99
              - button "Remove" [ref=e30] [cursor=pointer]
      - generic [ref=e31]:
        - button "Go back Continue Shopping" [ref=e32] [cursor=pointer]:
          - img "Go back" [ref=e33]
          - text: Continue Shopping
        - button "Checkout" [ref=e34] [cursor=pointer]
  - contentinfo [ref=e35]:
    - list [ref=e36]:
      - listitem [ref=e37]:
        - link "Twitter" [ref=e38] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e39]:
        - link "Facebook" [ref=e40] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e41]:
        - link "LinkedIn" [ref=e42] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e43]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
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
     |                                                                                       ^ Error: locator.textContent: Test timeout of 50000ms exceeded.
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