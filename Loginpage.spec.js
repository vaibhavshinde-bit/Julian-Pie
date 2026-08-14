const { test, expect } = require('@playwright/test');

// TEST CONFIGURATION

const LOGIN_URL = 'https://stage.julianpie.com/login';

const VALID_EMAIL = 'vaibhavshinde+a1@bitcot.com';
const VALID_PASSWORD = 'Bitcot@123';

// JULIAN PIE - LOGIN REGRESSION SUITE

test.describe('Julian Pie - Login Regression Testing', () => {

    // COMMON SETUP
    // Runs before every test case

    test.beforeEach(async ({ page }) => {

        await page.goto(LOGIN_URL);

        // Verify Login page loaded successfully
        await expect(
            page.getByRole('heading', {
                name: 'Login to your account'
            })
        ).toBeVisible();

    });

    // TC_LOGIN_001
    // Verify Login Page UI

    test('TC_LOGIN_001 - Verify Login page UI elements', async ({ page }) => {

        const logo = page.locator(
            "div.logo_wrapper img[alt='logo']"
        );

        const emailInput = page.getByPlaceholder(
            'Email address'
        );

        const passwordInput = page.getByPlaceholder(
            'Password'
        );

        const forgotPassword = page.getByRole(
            'link',
            { name: 'Forgot Password ?' }
        );

        const loginButton = page.getByRole(
            'button',
            { name: 'Login' }
        );


        await expect(logo).toBeVisible();

        await expect(emailInput).toBeVisible();

        await expect(emailInput).toBeEditable();

        await expect(passwordInput).toBeVisible();

        await expect(passwordInput).toBeEditable();

        await expect(forgotPassword).toBeVisible();

        await expect(loginButton).toBeVisible();

        await expect(loginButton).toBeEnabled();

    });

    // TC_LOGIN_002
    // Verify Email Field

    test('TC_LOGIN_002 - Verify Email field accepts valid email', async ({ page }) => {

        const emailInput = page.getByPlaceholder(
            'Email address'
        );

        await emailInput.fill(VALID_EMAIL);

        await expect(emailInput).toHaveValue(
            VALID_EMAIL
        );

    });

    // TC_LOGIN_003
    // Verify Password Field

    test('TC_LOGIN_003 - Verify Password field accepts password', async ({ page }) => {

        const passwordInput = page.getByPlaceholder(
            'Password'
        );

        await passwordInput.fill(
            VALID_PASSWORD
        );

        await expect(passwordInput).toHaveValue(
            VALID_PASSWORD
        );

    });

    // TC_LOGIN_004
    // Verify Password Masking

    test('TC_LOGIN_004 - Verify Password is masked by default', async ({ page }) => {

        const passwordInput = page.getByPlaceholder(
            'Password'
        );

        await passwordInput.fill(
            VALID_PASSWORD
        );

        await expect(passwordInput).toHaveAttribute(
            'type',
            'password'
        );

    });

    // TC_LOGIN_005
    // Verify Show / Hide Password

    test('TC_LOGIN_005 - Verify Show and Hide Password functionality', async ({ page }) => {

        const passwordInput = page.getByPlaceholder(
            'Password'
        );

        const eyeIcon = page.locator(
            '.show-hide-icons'
        );

        await passwordInput.fill(
            VALID_PASSWORD
        );


        // Password should initially be hidden

        await expect(passwordInput).toHaveAttribute(
            'type',
            'password'
        );


        // Click Eye icon

        await eyeIcon.click();


        // Password should now be visible

        await expect(passwordInput).toHaveAttribute(
            'type',
            'text'
        );


        // Click Eye icon again

        await eyeIcon.click();

        // Password should be hidden again

        await expect(passwordInput).toHaveAttribute(
            'type',
            'password'
        );

    });

    // TC_LOGIN_006
    // Blank Email + Blank Password
    // NEGATIVE TEST

    test('TC_LOGIN_006 - Verify login with blank Email and Password', async ({ page }) => {

        const loginButton = page.getByRole(
            'button',
            { name: 'Login' }
        );

        await loginButton.click();

        // Login should NOT succeed

        await expect(page).toHaveURL(
            /login/
        );

    });

    // TC_LOGIN_007
    // Blank Email
    // NEGATIVE TEST

    test('TC_LOGIN_007 - Verify login with blank Email', async ({ page }) => {

        const passwordInput = page.getByPlaceholder(
            'Password'
        );

        const loginButton = page.getByRole(
            'button',
            { name: 'Login' }
        );


        await passwordInput.fill(
            VALID_PASSWORD
        );

        await loginButton.click();


        // User should remain on Login page

        await expect(page).toHaveURL(
            /login/
        );

    });

    // TC_LOGIN_008
    // Blank Password
    // NEGATIVE TEST

    test('TC_LOGIN_008 - Verify login with blank Password', async ({ page }) => {

        const emailInput = page.getByPlaceholder(
            'Email address'
        );

        const loginButton = page.getByRole(
            'button',
            { name: 'Login' }
        );


        await emailInput.fill(
            VALID_EMAIL
        );

        await loginButton.click();


        // User should remain on Login page

        await expect(page).toHaveURL(
            /login/
        );

    });

    // TC_LOGIN_009
    // Invalid Email Format
    // NEGATIVE TEST

    test('TC_LOGIN_009 - Verify invalid Email format', async ({ page }) => {

        const emailInput = page.getByPlaceholder(
            'Email address'
        );

        const passwordInput = page.getByPlaceholder(
            'Password'
        );

        const loginButton = page.getByRole(
            'button',
            { name: 'Login' }
        );


        await emailInput.fill(
            'invalidemail'
        );

        await passwordInput.fill(
            VALID_PASSWORD
        );

        await loginButton.click();


        // Login should NOT succeed

        await expect(page).toHaveURL(
            /login/
        );

    });

    // TC_LOGIN_010
    // Invalid Email + Valid Password
    // NEGATIVE TEST

    test('TC_LOGIN_010 - Verify invalid Email with valid Password', async ({ page }) => {

        const emailInput = page.getByPlaceholder(
            'Email address'
        );

        const passwordInput = page.getByPlaceholder(
            'Password'
        );

        const loginButton = page.getByRole(
            'button',
            { name: 'Login' }
        );


        await emailInput.fill(
            'invaliduser@bitcot.com'
        );

        await passwordInput.fill(
            VALID_PASSWORD
        );

        await loginButton.click();


        // Wait for Login API response/UI update

        await page.waitForTimeout(1500);


        // Login should fail

        await expect(page).toHaveURL(
            /login/
        );

    });

    // TC_LOGIN_011
    // Valid Email + Invalid Password
    // NEGATIVE TEST

    test('TC_LOGIN_011 - Verify valid Email with invalid Password', async ({ page }) => {

    const emailInput = page.getByPlaceholder('Email address');

    const passwordInput = page.getByPlaceholder('Password');

    const loginButton = page.getByRole(
        'button',
        { name: 'Login' }
    );


    // Enter valid email
    await emailInput.fill(
        'vaibhavshinde+a1@bitcot.com'
    );


    // Enter invalid password
    await passwordInput.fill(
        'WrongPassword@123'
    );


    // Click Login
    await loginButton.click();


    // Wait for application response
    await page.waitForTimeout(3000);


    // Print URL for debugging
    console.log(
        'Current URL after invalid password:',
        page.url()
    );


    // Print visible page text
    console.log(
        'Page content:',
        await page.locator('body').innerText()
    );


    // User should NOT successfully login
    await expect(
        page.getByPlaceholder('Email address')
    ).toBeVisible();


    console.log(
        'PASS: Login rejected for invalid password'
    );

});

    // TC_LOGIN_012
    // Invalid Email + Invalid Password
    // NEGATIVE TEST

    test('TC_LOGIN_012 - Verify invalid Email and invalid Password', async ({ page }) => {

        const emailInput = page.getByPlaceholder(
            'Email address'
        );

        const passwordInput = page.getByPlaceholder(
            'Password'
        );

        const loginButton = page.getByRole(
            'button',
            { name: 'Login' }
        );


        await emailInput.fill(
            'invaliduser@bitcot.com'
        );

        await passwordInput.fill(
            'WrongPassword@123'
        );

        await loginButton.click();


        await page.waitForTimeout(1500);


        // Login should fail

        await expect(page).toHaveURL(
            /login/
        );

    });

    // TC_LOGIN_013
    // Forgot Password Link

    test('TC_LOGIN_013 - Verify Forgot Password link', async ({ page }) => {

        const forgotPassword = page.getByRole(
            'link',
            { name: 'Forgot Password ?' }
        );


        await expect(forgotPassword).toBeVisible();


        await expect(forgotPassword).toHaveAttribute(
            'href',
            '/forgot-password'
        );

    });

    // TC_LOGIN_014
    // Forgot Password Navigation

    test('TC_LOGIN_014 - Verify Forgot Password navigation', async ({ page }) => {

        const forgotPassword = page.getByRole(
            'link',
            { name: 'Forgot Password ?' }
        );


        await forgotPassword.click();


        await expect(page).toHaveURL(
            /forgot-password/
        );

    });

    // TC_LOGIN_015
    // Verify Login using Enter Key
    // POSITIVE TEST

    test('TC_LOGIN_015 - Verify Login using Enter key', async ({ page }) => {

        const emailInput = page.getByPlaceholder(
            'Email address'
        );

        const passwordInput = page.getByPlaceholder(
            'Password'
        );


        await emailInput.fill(
            VALID_EMAIL
        );

        await passwordInput.fill(
            VALID_PASSWORD
        );


        // Submit using keyboard

        await passwordInput.press(
            'Enter'
        );


        // Wait until user leaves Login page

        await expect(page).not.toHaveURL(
            /\/login/
        );

    });

    // TC_LOGIN_016
    // VALID LOGIN
    // MAIN POSITIVE REGRESSION TEST

    test('TC_LOGIN_016 - Verify successful Login with valid credentials', async ({ page }) => {

        const emailInput = page.getByPlaceholder(
            'Email address'
        );

        const passwordInput = page.getByPlaceholder(
            'Password'
        );

        const loginButton = page.getByRole(
            'button',
            { name: 'Login' }
        );


        // Enter valid Email

        await emailInput.fill(
            VALID_EMAIL
        );


        // Enter valid Password

        await passwordInput.fill(
            VALID_PASSWORD
        );


        // Click Login

        await loginButton.click();


        // VALIDATION
        // User should successfully leave Login page

        await expect(page).not.toHaveURL(
            /\/login/
        );


        console.log(
            'PASS: User logged in successfully'
        );

        console.log(
            'Redirected URL:',
            page.url()
        );

    });

});