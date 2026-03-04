Feature: Login Feature 

    Feature This feature is required for a user to Login

    Scenario: Success Login 
    Given A user open the login page
    When A user enter the username "standard_user"
    When A user enters the password "secret_sauce"
    When A user clicks on Login Button
    Then A user will be logged in.

    Scenario: Failed Login 
    Given A user open the login page
    When A user enter the username "locked_out_user"
    When A user enters the password "secret_sauce"
    When A user clicks on Login Button
    Then A user will be recieving a failed message.