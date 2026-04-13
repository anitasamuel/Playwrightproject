const { expect } = require("@playwright/test");

class DemoBlazeCartPage {
    constructor(page) {
        this.page = page;
        this.cartLink = page.locator('#cartur');
    }

    async openCart() {
        await this.cartLink.click();

        await this.page.waitForURL('**/cart.html', { timeout: 15000 });
        await this.page.waitForTimeout(3000);
    }

    async verifyCartLoaded() {
        await expect(this.page).toHaveURL(/cart\.html/);
    }

    async verifyProductsInCart(products) {
        for (const product of products) {
            const row = this.page.locator(`tr:has-text("${product}")`);
            await expect(row).toBeVisible({ timeout: 10000 });
        }
    }
}

module.exports = DemoBlazeCartPage;
