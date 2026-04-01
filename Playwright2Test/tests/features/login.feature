@loginfeature
Feature: Login Functionality

  @regression @sanity @validUser
  Scenario: Login with valid credentials
    Given user is on login page
    When user enters username
    And user enters password
    And user clicks on login button
    Then user is logged in successfully
    And user is able to navigate to product page

  @regression @lockedUser
  Scenario: Login with locked user credentials
    Given user is on login page
    When user enters locked username
    And user enter password
    And user clciks on login button
    Then user gets an error message
    And user is back on login page

  @regression @invalidUser
  Scenario: Login with invalid user credentials
    Given user is back on login page
    When user enters invalid username
    And user enter invalid password
    And user clicks on login button
    Then user gets an error message as no user
