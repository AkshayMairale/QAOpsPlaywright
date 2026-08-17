class APIUtils{

    constructor(apiContext,payload){
        this.apiContext=apiContext;
        this.payload=payload;

    }
   async getToken(){
        const login =await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{
            data: this.payload
          })
        //expect(login.ok()).toBeTruthy();
        const loginResponseJson=await login.json();
        console.log(loginResponseJson);
        const token=loginResponseJson.token;
        console.log(token);
        return token;

    }
    async createOrder(orderPayload){
        let response={};
        response.token=await this.getToken();
  const orderPlaced=await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{
  data:orderPayload,
  headers:{
    authorization:response.token,   
    "content-typ":"application/json"
  }
 
})
const orderPlacedJson= await orderPlaced.json();
const orderID=await orderPlacedJson.orders[0];
console.log(orderID);
response.orderID=orderID;
return response;

    }
    
}
module.exports={APIUtils};