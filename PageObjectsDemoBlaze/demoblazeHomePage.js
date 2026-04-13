class DemoBlazeHomePage {
    constructor(page) {
        this.page = page;

        this.homeLink = page.getByRole('link', { name: 'Home' });
        this.loginLink = page.getByRole('link', { name: 'Log in' });
        this.signupLink = page.getByRole('link', { name: 'Sign up' });
        this.logoutLink = page.getByRole('link', { name: 'Log out' });
        this.userLabel = page.locator('#nameofuser');
    }

    async goto() {
        await this.page.goto('https://www.demoblaze.com/');
    }

    async clickLogin() {
        await this.loginLink.click();
    }

    async clickSignup() {
        await this.signupLink.click();
    }

    async clickLogout() {
        await this.logoutLink.click();
    }

    async goHome() {
        await this.homeLink.click();
    }
}

module.exports = DemoBlazeHomePage;
