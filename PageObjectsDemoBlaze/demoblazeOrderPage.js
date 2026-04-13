const { expect } = require('@playwright/test');

class DemoBlazeOrderPage {
    constructor(page) {
        this.page = page;

        this.placeOrderBtn = page.getByRole('button', { name: 'Place Order' });
        this.orderModal = page.locator('#orderModal');

        this.name = page.getByRole('textbox', { name: 'Name:' });
        this.country = page.getByRole('textbox', { name: 'Country:' });
        this.city = page.getByRole('textbox', { name: 'City:' });
        this.card = page.getByRole('textbox', { name: 'Credit card:' });
        this.month = page.getByRole('textbox', { name: 'Month:' });
        this.year = page.getByRole('textbox', { name: 'Year:' });

        this.purchaseBtn = page.locator('button:has-text("Purchase")');
        this.successMessage = page.getByRole('heading', { name: 'Thank you for your purchase!' });
        this.okBtn = page.getByRole('button', { name: 'OK' });
        this.closeBtn = page.locator('#orderModal button.btn-secondary');
    }

    async placeOrder(details) {
        await this.placeOrderBtn.click();
        await this.orderModal.waitFor();

        await this.name.fill(details.name);
        await this.country.fill(details.country);
        await this.city.fill(details.city);
        await this.card.fill(details.card);
        await this.month.fill(details.month);
        await this.year.fill(details.year);

        await this.purchaseBtn.click();

        await expect(this.successMessage).toBeVisible({ timeout: 15000 });
        await this.okBtn.click();
        await this.closeBtn.click();
    }
}

module.exports = DemoBlazeOrderPage;
