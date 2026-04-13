const DemoBlazeAuthPage = require("./demoblazeAuthPage");
const DemoBlazeCartPage = require("./demoblazeCartPage");
const DemoBlazeHomePage = require("./demoblazeHomePage");
const DemoBlazeOrderPage = require("./demoblazeOrderPage");
const DemoBlazeProductPage = require("./demoblazeProductPage");

class DemoBlazePageManager {
    constructor(page) {
        this.page = page;

        this.homePage = new DemoBlazeHomePage(page);
        this.authPage = new DemoBlazeAuthPage(page);
        this.productPage = new DemoBlazeProductPage(page);
        this.cartPage = new DemoBlazeCartPage(page);
        this.orderPage = new DemoBlazeOrderPage(page);
    }

    getHomePage() {
        return this.homePage;
    }

    getAuthPage() {
        return this.authPage;
    }

    getProductPage() {
        return this.productPage;
    }

    getCartPage() {
        return this.cartPage;
    }

    getOrderPage() {
        return this.orderPage;
    }
}

module.exports = DemoBlazePageManager;
