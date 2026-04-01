Feature: search Functionality
  # Scenario: To validate the search Functionality with valid source and destination
  #   Given user is on bus search page
  #   When user fills the source
  #   And user fills the destination
  #   And user selects the date
  #   # And user clicks on search button
  #   Then user should be redirected to list of available bus 
  # Scenario: To validate the search functionality without destination
  #   Given user is on bus search page
  #   And user fills the source
  #   And user selects the date
  #   And user clicks on search button
  #   Then user will get an error message
  # Scenario: To validate the search functionality without source
  #   Given user is on bus search page
  #   And user fills the destination
  #   And user selects the date
  #   And user clicks on search button
  #   Then user will get an error message
  # Scenario: To validate the search functionality without date
  #   Given user is on bus search page
  #   And user fills the source
  #   And user fills the destination
  #   And user clicks on search button
  #   Then user will get an error message

  Scenario: To validate the search functionality without source and destination
    Given user is on bus search page
    And user selects the date
    And user clicks on search button
    Then user will get an error message
