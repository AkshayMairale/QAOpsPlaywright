const {LoginPage2} = require('./LoginPage2');
const {DashboardPage2} = require('./DashboardPage2');
const {CheckoutPage2} = require('./CheckoutPage2');

class POManager2 {
    constructor(page) {
        this.page = page;
        this.loginPage2 = new LoginPage2(this.page);
        this.dashboardPage2 = new DashboardPage2(this.page);
        this.checkoutPage2 = new CheckoutPage2(this.page);
    }

    getLogin() {
        return this.loginPage2;
    }

    getDashboard() {
        return this.dashboardPage2;
    }

    getCheckout() {
        return this.checkoutPage2;
    }
}

module.exports = {POManager2};