/// <reference types="cypress"/>

import LoginPage from '../../pages/LoginPage.js';

const loginPage = new LoginPage();

let validloginData,
    invalidUsernameData,
    invalidPasswordData;

describe('Validate Login Functionality', () => {

    beforeEach(() => {
        cy.visit('/');
    });

    before(() => {
        cy.fixture('LoginData').then((data) => {
            validloginData = data.LoginPageData.validLogin;
            invalidUsernameData = data.LoginPageData.invalidUsername;
            invalidPasswordData = data.LoginPageData.invalidPassword;
        });
    })

    it('Login with valid creditentials', () => {
        loginPage
            .enterUsername(validloginData.username)
            .enterPassword(validloginData.password)
            .clickOnLoginButton();

        cy.url().should('include', '/inventory.html');
    });

    it('Login with invalid username', () => {
        loginPage
            .enterUsername(invalidUsernameData.username)
            .enterPassword(validloginData.password)
            .clickOnLoginButton()
            .verifyErrorMessage('Username and password do not match any user in this service');
    });

    it('Login with invalid password', () => {
        loginPage
            .enterUsername(validloginData.username)
            .enterPassword(invalidPasswordData.password)
            .clickOnLoginButton()
            .verifyErrorMessage('Username and password do not match any user in this service');
    });

    it('Login with empty username', () => {
        loginPage
            .enterPassword(validloginData.password)
            .clickOnLoginButton()
            .verifyErrorMessage('Username is required');
    });

    it('Login with empty password', () => {
        loginPage
            .enterUsername(validloginData.username)
            .clickOnLoginButton()
            .verifyErrorMessage('Password is required');
    });

    it('Login with empty username and password', () => {
        loginPage
            .clickOnLoginButton()
            .verifyErrorMessage('Username and password are required');
    });
});