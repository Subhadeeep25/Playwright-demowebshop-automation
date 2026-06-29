export class AddProducts {
    constructor(page) {
        this.page = page;
        this.addToCartButton = page.locator('[value="Add to cart"]').first();
        this.searchField = page.locator('#small-searchterms');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.shoppingCartLink = page.locator('span.cart-label:has-text("Shopping cart")');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async searchProduct(productName) {
        await this.searchField.click();
        await this.searchField.fill(productName);
        await this.searchField.press('Enter');
        //await this.page.getByText(productName, { exact: true }).click();
    }

    async navigateToCart() {
        await this.shoppingCartLink.click();
    }

}