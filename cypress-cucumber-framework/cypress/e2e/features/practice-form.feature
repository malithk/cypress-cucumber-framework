Feature: Practice Form Automation

  Scenario Outline: Submit practice form with valid data from CSV
    Given I navigate to the practice forms page
    And I read test data from CSV file "test-data.csv"
    When I fill the form with data from row <row>
    And I click the submit button
    Then the form should be submitted successfully

    Examples:
      | row |
      | 0   |
      | 1   |
      | 2   |

  Scenario: Clear form data
    Given I navigate to the practice forms page
    And I read test data from CSV file "test-data.csv"
    When I fill the form with data from row 0
    And I click the clear button
    Then the form should be cleared