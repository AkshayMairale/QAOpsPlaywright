class APIUTILSTWO {
    constructor(ApiContext, payload) {
        this.ApiContext = ApiContext;
        this.payload = payload;
    }

    async getToken() {
        const loginResponse = await this.ApiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", {
            data: this.payload
        });
        //expect(loginResponse.ok()).toBeTruthy();
        const loginResponseJson = await loginResponse.json();
        console.log(loginResponseJson);
        const token = loginResponseJson.token;
        console.log(token);
        return token;
    }

    async CreateOrder(orderPayload) {
        let response = {};
        response.token = await this.getToken();
        const orderPlacedAPI = await this.ApiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
            data: orderPayload,
            headers: {
                authorization: response.token,
                "content-type": "application/json"
            }
        });
        const orderPlacedJson = await orderPlacedAPI.json();
        const orderID = await orderPlacedJson.orders[0];
        console.log(orderID);
        response.orderID = orderID;
        return response;
    }
}

module.exports = {APIUTILSTWO};


