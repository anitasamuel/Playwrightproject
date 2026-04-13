class DemoBlazeProductPage {
    constructor(page) {
        this.page = page;
        this.productsContainer = page.locator('#tbodyid');
    }

    async selectCategory(categoryName) {
        const categoryLink = this.page.getByRole('link', { name: categoryName });
        await categoryLink.waitFor({ state: 'visible', timeout: 15000 });
        await categoryLink.click();
        await this.productsContainer.waitFor({ state: 'visible', timeout: 15000 });
    }

    async selectProduct(productName) {
        await this.productsContainer.waitFor({ state: 'visible', timeout: 15000 });
        const productLink = this.page.locator(`a:has-text("${productName}")`);
        await productLink.first().waitFor({ state: 'visible', timeout: 15000 });
        await productLink.first().click();
    }

    async addToCart() {
        const addBtn = this.page.getByText('Add to cart');
        await addBtn.waitFor({ state: 'visible', timeout: 10000 });
        await addBtn.click();
    }
}

module.exports = DemoBlazeProductPage;
