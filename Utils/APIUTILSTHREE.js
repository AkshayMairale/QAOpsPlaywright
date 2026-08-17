    class APIUTILSTHREE{
    constructor(apiContext,payload){
        this.apiContext=apiContext;
        this.payload=payload;
    }
    async getToken(){
    const apiResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{
            data:this.payload
        });
        //expect(apiResponse.ok()).toBeTruthy();
        const apiResponseJsron=await apiResponse.json();
        console.log(apiResponseJsron);
        const token=await apiResponseJsron.token;
        console.log(token);
        return token;
    }
    async createOrder(orderPayload){
        let response={};
        response.token=await this.getToken();
        const orderResponse=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{

        data:orderPayload,
        headers:{
            authorization:response.token,
            "content-type":"application/json"
        }
        });
        const orderResponsejson=await orderResponse.json();
        const orderID=await orderResponsejson.orders[0];
        console.log(orderID);
        response.orderID=orderID;
        return response;
    }

    }
    module.exports={APIUTILSTHREE};
