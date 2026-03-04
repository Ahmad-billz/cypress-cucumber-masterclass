import { When, Then, Given } from "@badeball/cypress-cucumber-preprocessor";
const homeSaucePage = require('../pages/homeSaucePage')

Given("A user open the login page", () => {
  cy.visit("/");         
});

When('A user enter the username {string}', (username) => {
  homeSaucePage.typeUsername(username)  
});

When('A user enters the password {string}', (password) => {
  homeSaucePage.typePassword(password)
});

When('A user clicks on Login Button', () => {
  homeSaucePage.clickLogin()
});

Then('A user will be logged in.', () => {
  cy.get('.inventory_list').should('be.visible');
});
Then('A user will be recieving a failed message.', () => {
  homeSaucePage.elements.errorMessage().should('have.text', 'Epic sadface: Sorry, this user has been locked out.');
});