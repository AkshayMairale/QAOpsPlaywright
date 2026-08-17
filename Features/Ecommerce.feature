Feature:Ecommerce Validation
@Regression
Scenario: Placeing the Order
Given given a login to Ecommerce Application with "akshaymairale56@gmail.com" and "Akky#1234"
When Add "ZARA COAT 3" to cart
Then verify the "ZARA COAT 3" is displayed in a cart

@Validations
Scenario Outline: Placing the Order
Given given a login to Ecommerce2 Application with "<username>" and "<password>"
Then  Verify the error message is displayed

Examples:
|                username                    |             password               |
|           akshaymairale56@gmail.com        |             Akky#1234               |
|           akshaymairale159@gmail.com       |             Akky#1234               |


