Feature: Ecommerce Error Validation
  @Validation
  Scenario: Login Error Validation 
    Given A login to ecommerce website with  "anshika@gmail.com" and "Iamking@000"
    Then Verify Error in given
    
    