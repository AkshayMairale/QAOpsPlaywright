Feature:Ecommerce Validation
@Validations
Scenario: Placeing the Order
Given given a login to Ecommerce2 Application with "<username>" and "<password>"
Then  Verify the error message is displayed

Examples:
|                username                    |             password                |
|           akshaymairale56@gmail.com        |             Akky#1234               |
|           akshaymairale159@gmail.com       |             Akky#1234               |
