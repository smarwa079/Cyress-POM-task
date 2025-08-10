/// <reference types="cypress"/>

const loginPageSelectors = require('../selectors/LoginPageSelectors.json');

class LoginActions {

    enterUsername(username) {
        cy.get(loginPageSelectors.usernameField).type(username);
        return this;
    }

    enterPassword(password) {
        cy.get(loginPageSelectors.passwordField).type(password);
        return this;
    }

    clickOnLoginButton() {
        cy.get(loginPageSelectors.loginButton).click();
        return this;
    }

    verifyErrorMessage(expectedMessage) {
        cy.get(loginPageSelectors.errorMessage).should('contain.text', expectedMessage);
        return this;
    }
}

export default LoginActions;