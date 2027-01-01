import LoginPage from "./LoginPage.js";
import DashboardPage from "./DashboardPage.js";
import CheckoutPage from "./CheckoutPage.js";
import PaymentdetailsPage from "./PaymentdetailsPage.js";
import OrderHistoryPage from "./OrderhistoryPage.js";


export default class POManager{
    constructor(page){
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.checkoutPage = new CheckoutPage(this.page);
        this.paymentDetailsPage = new PaymentdetailsPage(this.page);
        this.orderHistoryPage = new OrderHistoryPage(this.page);
    }

    getLoginPage(){
        return this.loginPage;
    }

    getDashboardPage(){
        return this.dashboardPage;
    }

    getCheckoutPage(){
        return this.checkoutPage;
    }

    getPaymentDetailsPage(){
        return this.paymentDetailsPage;
    }

    getOrderHistoryPage(){
        return this.orderHistoryPage;
    }
}