/// <reference types="cypress"/>

const loginPageLocators = require('../../pages/locators/LoginPageLocators.json');

class LoginActions {

    enterUsername(username) {
        cy.get(loginPageLocators.usernameField).type(username);
        return this;
    }

    enterPassword(password) {
        cy.get(loginPageLocators.passwordField).type(password);
        return this;
    }

    clickOnLoginButton() {
        cy.get(loginPageLocators.loginButton).click();
        return this;
    }
    
    verifyErrorMessage(expectedMessage) {
        cy.get(loginPageLocators.errorMessage).should('contain.text', expectedMessage);
        return this;
    }
}

export default LoginActions;