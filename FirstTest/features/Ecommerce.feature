Feature: Ecommerce Validation
  @Regression
  Scenario Outline: Place an order and validate
    Given A login to ecommerce website with valid "<username>" and "<password>"
    When I add a product "<productName>" to the cart
    Then Verify "<productName>" is displayed in the cart
    When I enter shipping details and place the order 
    Then Verify order is placed successfully and order id is generated

    Examples:
     |username         |password          | productName        |
     |anshika@gmail.com|Iamking@000       | ADIDAS ORIGINAL    |
     |anshikaw@gmail.com|Learning@830$3mK3| ZARA COAT 3        |
     |anshikaw@gmail.com|Learning@830$3mK3| ADIDAS ORIGINAL        |
    

     @Validation
  Scenario: Login Error Validation 
    Given A login to ecommerce website with  "anshika@gmail.com" and "Iamking@000"
    Then Verify Error in given