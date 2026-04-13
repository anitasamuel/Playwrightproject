const { test, expect } = require('@playwright/test');
const DemoBlazePageManager = require('../PageObjectsDemoBlaze/demoblazePageManager');


// ---------- 1. SIGNUP EXISTING USER ----------
test('Signup with existing user', async ({ page }) => {
    const pm = new DemoBlazePageManager(page);
    const home = pm.getHomePage();
    const auth = pm.getAuthPage();

    await home.goto();
    await home.clickSignup();
    await auth.signup('anitasamuel', 'ani12345', 'This user already exist.');
});

// ---------- 2. SIGNUP CLOSE ----------
test('Signup and close', async ({ page }) => {
    const pm = new DemoBlazePageManager(page);
    const home = pm.getHomePage();
    const auth = pm.getAuthPage();

    await home.goto();
    await home.clickSignup();
    await auth.signupAndClose('anitasamuel', 'ani12345');
});

// ---------- 3. VALID LOGIN ----------
test('Valid login', async ({ page }) => {
    const pm = new DemoBlazePageManager(page);
    const home = pm.getHomePage();
    const auth = pm.getAuthPage();

    await home.goto();
    await home.clickLogin();
    await auth.login('anitasamuel', 'ani12345');

    await expect(home.userLabel).toHaveText(/Welcome/, { timeout: 10000 });
});

// ---------- 4. INVALID USERNAME ----------
test('Invalid username with valid password', async ({ page }) => {
    const pm = new DemoBlazePageManager(page);
    const home = pm.getHomePage();
    const auth = pm.getAuthPage();

    await home.goto();
    await home.clickLogin();
    await auth.loginWithError('anitahsamuel', 'ani12345', 'User does not exist.');
});

// ---------- 5. INVALID PASSWORD ----------
test('Valid username with invalid password', async ({ page }) => {
    const pm = new DemoBlazePageManager(page);
    const home = pm.getHomePage();
    const auth = pm.getAuthPage();

    await home.goto();
    await home.clickLogin();
    await auth.loginWithError('anitasamuel', 'ani123456', 'Wrong password.');
});

// ---------- 6. INVALID USERNAME & PASSWORD ----------
test('Invalid username and invalid password', async ({ page }) => {
    const pm = new DemoBlazePageManager(page);
    const home = pm.getHomePage();
    const auth = pm.getAuthPage();

    await home.goto();
    await home.clickLogin();
    await auth.loginWithError('anitahsamuel', 'ani123456', 'User does not exist.');
});

// ---------- 7. PURCHASE PRODUCT ----------
test('Purchase product - Laptop', async ({ page }) => {
    const pm = new DemoBlazePageManager(page);
    const home = pm.getHomePage();
    const auth = pm.getAuthPage();
    const product = pm.getProductPage();
    const cart = pm.getCartPage();
    const order = pm.getOrderPage();

    await home.goto();
    await home.clickLogin();
    await auth.login('anitasamuel', 'ani12345');

    await product.selectProduct('Sony vaio i7');
    await product.addToCart();

    await cart.openCart();
    await cart.verifyCartLoaded();

    await order.placeOrder({
        name: 'Anita Samuel',
        country: 'India',
        city: 'Kayamkulam',
        card: '12353633773',
        month: '07',
        year: '2027'
    });
});

// ---------- 8. PURCHASE PHONE ----------
test('Purchase Nokia Lumia 1520 phone', async ({ page }) => {
    const pm = new DemoBlazePageManager(page);
    const home = pm.getHomePage();
    const auth = pm.getAuthPage();
    const product = pm.getProductPage();
    const cart = pm.getCartPage();
    const order = pm.getOrderPage();

    await home.goto();
    await home.clickLogin();
    await auth.login('anitasamuel', 'ani12345');

    await home.goHome();
    await product.selectCategory('Phones');
    await product.selectProduct('Nokia lumia 1520');
    await product.addToCart();

    await cart.openCart();
    await cart.verifyCartLoaded();

    await order.placeOrder({
        name: 'Anita Samuel',
        country: 'India',
        city: 'Kayamkulam',
        card: '12353633773',
        month: '07',
        year: '2027'
    });
});

// ---------- 9. PURCHASE MONITOR ----------
test('Purchase Apple monitor 24', async ({ page }) => {
    const pm = new DemoBlazePageManager(page);
    const home = pm.getHomePage();
    const auth = pm.getAuthPage();
    const product = pm.getProductPage();
    const cart = pm.getCartPage();
    const order = pm.getOrderPage();

    await home.goto();
    await home.clickLogin();
    await auth.login('anitasamuel', 'ani12345');

    await home.goHome();
    await product.selectCategory('Monitors');
    await product.selectProduct('Apple monitor 24');
    await product.addToCart();

    await cart.openCart();
    await cart.verifyCartLoaded();

    await order.placeOrder({
        name: 'Anita Samuel',
        country: 'India',
        city: 'Kayamkulam',
        card: '12353633773',
        month: '07',
        year: '2027'
    });
});

// ---------- 10. LOGIN & LOGOUT ----------
test('Valid login and logout', async ({ page }) => {
    const pm = new DemoBlazePageManager(page);
    const home = pm.getHomePage();
    const auth = pm.getAuthPage();

    await home.goto();
    await home.clickLogin();
    await auth.login('anitasamuel', 'ani12345');

    await expect(home.userLabel).toHaveText(/Welcome/, { timeout: 10000 });

    await home.clickLogout();
});

