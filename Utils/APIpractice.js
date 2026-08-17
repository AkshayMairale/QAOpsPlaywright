class APIpractice{
constructor(APIContext,LoginPayload){
    this.APIContext=APIContext;
    this.LoginPayload=LoginPayload;

}
    async getToken(LoginPayload){
        const LoginResponse=await this.APIContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{
            data:payload
         })
        expect(LoginResponse.ok()).toBeTruthy();
             const LoginResponseInJason=await LoginResponse.json();
             console.log(LoginResponseInJason);
             token=LoginResponseInJason.token;
            console.log(token);
            return token;


    }
    async createOrder(OrderPayload){
        let response={};
        response.token=await this.getToken();
const OrderResponse= await this.APIContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{
 data:OrderPayload,
 headers:{
    "Authorization":response.token,
    "content-type":"content-type"
 }
    })
    const OrederResponseJson =await OrderResponse.json();
    console.log(OrederResponseJson);
    OrderID= await OrederResponseJson.Orders[0];
    console.log(orderID)
    response.OrderID=OrderID;

    }




}
module.exports={APIpractice};