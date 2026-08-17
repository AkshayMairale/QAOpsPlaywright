export class AKASH22 {
    constructor(page) {
        this.products = page.locator(".card-body");
        this.product = page.locator(".card-body b");
        this.cart = page.locator("[routerLink*='cart']");
    }

    async dashboard(productName) {
        await this.products.last().waitFor();
        const titles = await this.products.allTextContents();
        console.log(titles);

        const count = await this.products.count();
        for (let i = 0; i < count; ++i) {
            const title = await this.products.nth(i).locator("b").textContent();
            if (title && title.trim() === productName) {
                await this.products.nth(i).locator("text=Add To Cart").click();
                break;
            }
        }

        await this.cart.click();
    }
}
export default AKASH22;