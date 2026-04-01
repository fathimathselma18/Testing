# Feature: Login Functionality
#   Scenario: Login with valid credentials
#     Given user is on login page
#     When user enters username
#     And User enters password
#     And user clicks on login button
#     Then User is logged inn successfully
#     And User is able to navigate to product
#   Scenario: Login with locker user credentials
#     Given user is on login page
#     When User enters locked username
#     And User enter password
#     And user clicks on login button
#     Then User gets an error message
#     And User is back on login page
#   Scenario: Login with performance_glitch  credentials
#     Given User is on login page
#     When User enters username as "performance_glitch_user"
#     And user enter password as "secret_sauce"
#     And user clicks on login button
#     Then user is logged in successfully
#     And User is able to navigate to product page
# Feature: login Functionality
#   Scenario Outline: Login with valid credentials
#     Given User is on login page
#     When User enters "<username>"
#     And user enter "<password>"
#     And user clicks on login button
#     Then user is logged in successfully
#     And User is able to navigate to product page
#     Examples:
#       | username                | password     |
#       | standard_user           | secret_sauce |
#       | performance_glitch_user | secret_sauce |
#       | problem_user            | secret_sauce |
#       | error_user              | secret_sauce |
#       | visual_user             | secret_sauce |
  # Scenario Outline: Login with valid credentials
  #   Given User is on login page
  #   When User enters <username> and enter <password>
  #     | username                | password     |
  #     | standard_user           | secret_sauce |
  #     | performance_glitch_user | secret_sauce |
  #     | problem_user            | secret_sauce |
  #     | error_user              | secret_sauce |
  #     | visual_user             | secret_sauce |
  #   And user clicks on login button
  #   Then user is logged in successfully
  #   And User is able to navigate to product page
