Feature: Product Functionality

  Background: user is logged in
    Given user is on login page
    When user enters username
    And user enters password
    And clicks on login button
    Then user is logged in successfully

  Scenario: Adding a product to cart
    Given user is logged in
    When user clicks on product
    Then the product description is available
    When user clicks on add to cart button
    Then the product is added to the cart
    When user clicks on cart menu
    Then the cart is opened
    And user is able to view the added product

  Scenario: View a product description
    Given user is logged in
    When user clicks on a product
    Then the product description is available
    And user is able to see the entire product description
