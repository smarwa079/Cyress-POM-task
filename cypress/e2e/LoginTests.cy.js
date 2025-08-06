/// <reference types="cypress"/>

import LoginPageActions from '../../pages/actions/LoginPageActions.js';

const loginActions = new LoginPageActions();

let validloginData,
    invalidUsernameData,
    invalidPasswordData;

describe('Validate Login Functionality', () => {

    beforeEach(() => {
        cy.visit('/');
    });

    before(() => {
        cy.fixture('LoginData').then((data) => {
            validloginData = data.validLogin;
            invalidUsernameData = data.invalidUsername;
            invalidPasswordData = data.invalidPassword;
        });
    })

    it('Login with valid creditentials', () => {
        loginActions
            .enterUsername(validloginData.username)
            .enterPassword(validloginData.password)
            .clickOnLoginButton();

        cy.url().should('include', '/inventory.html');
    });

    it('Login with invalid username', () => {
        loginActions
            .enterUsername(invalidUsernameData.username)
            .enterPassword(validloginData.password)
            .clickOnLoginButton()
            .verifyErrorMessage('Username and password do not match any user in this service');
    });

    it('Login with invalid password', () => {
        loginActions
            .enterUsername(validloginData.username)
            .enterPassword(invalidPasswordData.password)
            .clickOnLoginButton()
            .verifyErrorMessage('Username and password do not match any user in this service');
    });

    it('Login with empty username', () => {
        loginActions
            .enterPassword(validloginData.password)
            .clickOnLoginButton()
            .verifyErrorMessage('Username is required');
    });

    it('Login with empty password', () => {
        loginActions
            .enterUsername(validloginData.username)
            .clickOnLoginButton()
            .verifyErrorMessage('Password is required');
    });

    it('Login with empty username and password', () => {
        loginActions
            .clickOnLoginButton()
            .verifyErrorMessage('Username and password are required');
    });
});