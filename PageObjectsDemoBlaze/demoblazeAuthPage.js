const { expect } = require('@playwright/test');

class DemoBlazeAuthPage {
    constructor(page) {
        this.page = page;

        this.signupUsername = page.getByRole('textbox', { name: 'Username:' });
        this.signupPassword = page.getByRole('textbox', { name: 'Password:' });
        this.signupCloseBtn = page.locator('#signInModal button.btn-secondary');
        this.signupBtn = page.getByRole('button', { name: 'Sign up' });

        this.loginUsername = page.locator('#loginusername');
        this.loginPassword = page.locator('#loginpassword');
        this.loginBtn = page.getByRole('button', { name: 'Log in' });
        this.loginCloseBtn = page.locator('#logInModal button.btn-secondary');
    }

    async signup(username, password, expectedMsg) {
        await this.signupUsername.fill(username);
        await this.signupPassword.fill(password);

        const [dialog] = await Promise.all([
            this.page.waitForEvent('dialog'),
            this.signupBtn.click()
        ]);
        if (expectedMsg) {
            expect(dialog.message()).toContain(expectedMsg);
        }

        await dialog.accept();
        await this.signupCloseBtn.click();
    }

    async signupAndClose(username, password) {
        await this.signupUsername.fill(username);
        await this.signupPassword.fill(password);
        await this.signupCloseBtn.click();
    }

    async login(username, password) {
        await this.loginUsername.fill(username);
        await this.loginPassword.fill(password);
        await this.loginBtn.click();
    }

    async loginWithError(username, password, expectedMsg) {
        await this.loginUsername.fill(username);
        await this.loginPassword.fill(password);

        const [dialog] = await Promise.all([
            this.page.waitForEvent('dialog'),
            this.loginBtn.click()
        ]);
        if (expectedMsg) {
            expect(dialog.message()).toContain(expectedMsg);
        }
        await dialog.accept();
        await this.loginCloseBtn.click();
    }
}

module.exports = DemoBlazeAuthPage;
