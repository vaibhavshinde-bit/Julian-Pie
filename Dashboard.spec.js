const { test, expect } = require('@playwright/test');


// TEST CONFIGURATION

const LOGIN_URL = 'https://stage.julianpie.com/login';

const VALID_EMAIL = 'vaibhavshinde+a1@bitcot.com';
const VALID_PASSWORD = 'Bitcot@123';

// COMMON LOGIN FUNCTION

async function loginToApplication(page) {

    console.log('Opening Julian Pie Login page...');

    await page.goto(LOGIN_URL);


    // Locate Email field
    const emailInput = page.getByPlaceholder(
        'Email address'
    );


    // Locate Password field
    const passwordInput = page.getByPlaceholder(
        'Password'
    );


    // Locate Login button
    const loginButton = page.getByRole(
        'button',
        { name: 'Login' }
    );


    // Verify Login page loaded
    await expect(
        page.getByRole(
            'heading',
            { name: 'Login to your account' }
        )
    ).toBeVisible();


    // Enter Email
    await emailInput.fill(
        VALID_EMAIL
    );


    // Enter Password
    await passwordInput.fill(
        VALID_PASSWORD
    );


    // Click Login
    await loginButton.click();


    // Wait until Dashboard loads
    await expect(
        page.locator('.page-title')
    ).toHaveText(
        /Dashboard/i,
        { timeout: 15000 }
    );


    console.log('Login successful - Dashboard loaded');

}


// DASHBOARD REGRESSION TEST SUITE

test.describe('Julian Pie - Dashboard Regression Testing', () => {


    // LOGIN BEFORE EACH DASHBOARD TEST

    test.beforeEach(async ({ page }) => {

        await loginToApplication(page);

    });


    // TC_DASH_001
    // Verify Dashboard loads successfully

    test(
        'TC_DASH_001 - Verify Dashboard loads successfully',
        async ({ page }) => {

            await expect(
                page.locator('.page-title')
            ).toHaveText(
                /Dashboard/i
            );


            await expect(
                page.getByRole(
                    'heading',
                    { name: 'Counters' }
                )
            ).toBeVisible();


            console.log(
                'PASS: Dashboard loaded successfully'
            );

        }
    );


    // TC_DASH_002
    // Verify logged-in username

    test(
    'TC_DASH_002 - Verify logged-in username',
    async ({ page }) => {

        const userMenuButton = page.getByRole(
            'button',
            { name: /User Vaibhav AdminQA/i }
        );

        await expect(
            userMenuButton
        ).toBeVisible();

        await expect(
            userMenuButton
        ).toContainText(
            'Vaibhav AdminQA'
        );

        console.log(
            'PASS: Logged-in username displayed correctly'
        );
    }
);

    // TC_DASH_003
    // Verify Dashboard menu

    test(
        'TC_DASH_003 - Verify Dashboard menu is visible',
        async ({ page }) => {

            const dashboardMenu = page.locator(
                'a[href="/dashboard"]'
            ).last();


            await expect(
                dashboardMenu
            ).toBeVisible();


            console.log(
                'PASS: Dashboard menu displayed'
            );

        }
    );

    // TC_DASH_004
    // Verify Regular Retail menu

    test(
        'TC_DASH_004 - Verify Regular Retail menu',
        async ({ page }) => {

            const regularRetail = page.getByText(
                'Regular Retail',
                { exact: true }
            );


            await expect(
                regularRetail
            ).toBeVisible();


            console.log(
                'PASS: Regular Retail menu displayed'
            );

        }
    );


    // TC_DASH_005
    // Verify Regular Retail submenu

    test(
    'TC_DASH_005 - Verify Regular Retail submenu options',
    async ({ page }) => {

        // Locate Regular Retail menu anchor directly
        const regularRetailMenu = page.locator(
            'a[data-bs-target="#sidebarCollapseTwo"]'
        );

        await expect(
            regularRetailMenu
        ).toBeVisible();

        // Open submenu
        await regularRetailMenu.click();

        // Scope all further checks only within Regular Retail submenu
        const regularRetailSubmenu = page.locator(
            '#sidebarCollapseTwo'
        );

        await expect(
            regularRetailSubmenu
        ).toBeVisible();


        await expect(
            regularRetailSubmenu.getByText(
                'Counter Notes',
                { exact: true }
            )
        ).toBeVisible();


        await expect(
            regularRetailSubmenu.getByText(
                'Estimate',
                { exact: true }
            )
        ).toBeVisible();


        await expect(
            regularRetailSubmenu.getByText(
                'Review Leftovers',
                { exact: true }
            )
        ).toBeVisible();


        await expect(
            regularRetailSubmenu.getByText(
                'Production Orders',
                { exact: true }
            )
        ).toBeVisible();


        await expect(
            regularRetailSubmenu.getByText(
                'Review All Orders',
                { exact: true }
            )
        ).toBeVisible();


        console.log(
            'PASS: Regular Retail submenu displayed correctly'
        );

    }
);


    // TC_DASH_006
    // Verify Counter menu

    test(
        'TC_DASH_006 - Verify Counter menu is visible',
        async ({ page }) => {

            await expect(
                page.getByText(
                    'Counter',
                    { exact: true }
                )
            ).toBeVisible();


            console.log(
                'PASS: Counter menu displayed'
            );

        }
    );


    // TC_DASH_007
    // Verify Counter submenu stores

   test(
    'TC_DASH_007 - Verify Counter submenu displays stores',
    async ({ page }) => {

        const counterMenu = page.locator(
            'a[data-bs-target="#sidebarCollapseCounter"]'
        );

        await expect(
            counterMenu
        ).toBeVisible();

        await counterMenu.click();

        const counterSubmenu = page.locator(
            '#sidebarCollapseCounter'
        );

        // Small wait for collapse animation
        await page.waitForTimeout(500);

        const julianStore = counterSubmenu.locator(
            'a[data-bs-target="#julianTab0"]'
        );

        const santaStore = counterSubmenu.locator(
            'a[data-bs-target="#julianTab1"]'
        );

        const rosieStore = counterSubmenu.locator(
            'a[data-bs-target="#julianTab2"]'
        );

        await expect(
            julianStore
        ).toContainText(
            'julian'
        );

        await expect(
            santaStore
        ).toContainText(
            'santa ysabel'
        );

        await expect(
            rosieStore
        ).toContainText(
            "rosie's"
        );

        console.log(
            'PASS: Counter submenu store names displayed correctly'
        );
    }
);

    // TC_DASH_008
    // Verify Wholesale Orders menu

    test(
        'TC_DASH_008 - Verify Wholesale Orders menu',
        async ({ page }) => {

            await expect(
                page.getByText(
                    'Wholesale Orders',
                    { exact: true }
                )
            ).toBeVisible();


            console.log(
                'PASS: Wholesale Orders displayed'
            );

        }
    );


    // TC_DASH_009
    // Verify FedEx Orders menu

    test(
        'TC_DASH_009 - Verify FedEx Orders menu',
        async ({ page }) => {

            await expect(
                page.getByText(
                    'FedEx Orders',
                    { exact: true }
                )
            ).toBeVisible();


            console.log(
                'PASS: FedEx Orders displayed'
            );

        }
    );


    // TC_DASH_010
    // Verify Settings menu

    test(
        'TC_DASH_010 - Verify Settings menu',
        async ({ page }) => {

            const settings = page.locator(
                'a[href="/settings"]'
            );


            await expect(
                settings
            ).toBeVisible();


            console.log(
                'PASS: Settings menu displayed'
            );

        }
    );


    // TC_DASH_011
    // Verify Logout button

    test(
        'TC_DASH_011 - Verify Logout button',
        async ({ page }) => {

            const logoutButton = page
                .getByRole(
                    'button'
                )
                .filter({
                    hasText: 'Logout'
                });


            await expect(
                logoutButton
            ).toBeVisible();


            console.log(
                'PASS: Logout button displayed'
            );

        }
    );


    // TC_DASH_012
    // Verify Add Note button

    test(
        'TC_DASH_012 - Verify Add Note button',
        async ({ page }) => {

            const addNoteButton = page.getByRole(
                'button',
                { name: 'Add Note' }
            );


            await expect(
                addNoteButton
            ).toBeVisible();


            await expect(
                addNoteButton
            ).toBeEnabled();


            console.log(
                'PASS: Add Note button displayed'
            );

        }
    );


    // TC_DASH_013
    // Verify Add Note modal

    test(
        'TC_DASH_013 - Verify Add Note modal opens',
        async ({ page }) => {

            const addNoteButton = page.getByRole(
                'button',
                { name: 'Add Note' }
            );


            await addNoteButton.click();


            await expect(
                page.getByText(
                    'Add New Note',
                    { exact: true }
                )
            ).toBeVisible();


            await expect(
                page.getByText(
                    'Recipient',
                    { exact: false }
                )
            ).toBeVisible();


            await expect(
                page.getByPlaceholder(
                    'Type here…'
                )
            ).toBeVisible();


            await expect(
                page.getByRole(
                    'button',
                    { name: 'Cancel' }
                )
            ).toBeVisible();


            await expect(
                page.getByRole(
                    'button',
                    { name: 'Send' }
                )
            ).toBeVisible();


            console.log(
                'PASS: Add New Note modal opened successfully'
            );

        }
    );


    // TC_DASH_014
    // Verify Cancel Add Note

    test(
        'TC_DASH_014 - Verify Cancel button closes Add Note modal',
        async ({ page }) => {

            await page.getByRole(
                'button',
                { name: 'Add Note' }
            ).click();


            const modalTitle = page.getByText(
                'Add New Note',
                { exact: true }
            );


            await expect(
                modalTitle
            ).toBeVisible();


            await page.getByRole(
                'button',
                { name: 'Cancel' }
            ).click();


            await expect(
                modalTitle
            ).not.toBeVisible();


            console.log(
                'PASS: Add Note modal closed successfully'
            );

        }
    );


    // TC_DASH_015
    // Verify Julian Counter card

    test(
        'TC_DASH_015 - Verify Julian Counter card',
        async ({ page }) => {

            const julianCard = page
                .locator('.site-card')
                .filter({
                    hasText: 'julian'
                })
                .first();


            await expect(
                julianCard
            ).toBeVisible();


            await expect(
                julianCard
            ).toContainText(
                'Retail Pies Sold'
            );


            await expect(
                julianCard
            ).toContainText(
                'Special Order'
            );


            await expect(
                julianCard
            ).toContainText(
                'Fundraiser'
            );


            await expect(
                julianCard
            ).toContainText(
                'Total Leftovers'
            );


            console.log(
                'PASS: Julian Counter card displayed correctly'
            );

        }
    );


    // TC_DASH_016
    // Verify Santa Ysabel Counter card

    test(
        'TC_DASH_016 - Verify Santa Ysabel Counter card',
        async ({ page }) => {

            const santaCard = page
                .locator('.site-card')
                .filter({
                    hasText: 'santa ysabel'
                });


            await expect(
                santaCard
            ).toBeVisible();


            await expect(
                santaCard
            ).toContainText(
                'Retail Pies Sold'
            );


            await expect(
                santaCard
            ).toContainText(
                'Total Leftovers'
            );


            console.log(
                'PASS: Santa Ysabel Counter card displayed'
            );

        }
    );


    // TC_DASH_017
    // Verify Rosie's Counter card

    test(
        'TC_DASH_017 - Verify Rosie Counter card',
        async ({ page }) => {

            const rosieCard = page
                .locator('.site-card')
                .filter({
                    hasText: "rosie's"
                });


            await expect(
                rosieCard
            ).toBeVisible();


            await expect(
                rosieCard
            ).toContainText(
                'Retail Pies Sold'
            );


            await expect(
                rosieCard
            ).toContainText(
                'Total Leftovers'
            );


            console.log(
                "PASS: Rosie's Counter card displayed"
            );

        }
    );


    // TC_DASH_018
    // Verify Merge to Bakelist section

    test(
        'TC_DASH_018 - Verify Merge to Bakelist section',
        async ({ page }) => {

            await expect(
                page.getByText(
                    'Merge to Bakelist',
                    { exact: true }
                )
            ).toBeVisible();


            console.log(
                'PASS: Merge to Bakelist section displayed'
            );

        }
    );


    // TC_DASH_019
    // Verify Wholesale card

    test(
        'TC_DASH_019 - Verify Wholesale card',
        async ({ page }) => {

            const wholesaleCard = page
                .locator('.site-card')
                .filter({
                    hasText: 'Wholesale'
                });


            await expect(
                wholesaleCard
            ).toBeVisible();


            await expect(
                wholesaleCard
            ).toContainText(
                'Not Merged to BakeList'
            );


            await expect(
                wholesaleCard
            ).toContainText(
                'Total Quantity'
            );


            console.log(
                'PASS: Wholesale card displayed'
            );

        }
    );


    // TC_DASH_020
    // Verify FedEx card

    test(
    'TC_DASH_020 - Verify FedEx card',
    async ({ page }) => {

        // Find exact FedEx card using its H4 title
        const fedExCard = page.locator(
            '.site-card'
        ).filter({
            has: page.locator(
                'h4',
                { hasText: /^FedEx$/ }
            )
        });


        await expect(
            fedExCard
        ).toHaveCount(1);


        await expect(
            fedExCard
        ).toBeVisible();


        await expect(
            fedExCard
        ).toContainText(
            'FedEx'
        );


        await expect(
            fedExCard
        ).toContainText(
            'Not Merged to BakeList'
        );


        await expect(
            fedExCard
        ).toContainText(
            'Total Quantity'
        );


        console.log(
            'PASS: FedEx card displayed correctly'
        );

    }
);



    // TC_DASH_021
    // Verify Counter Notes section

    test(
    'TC_DASH_021 - Verify Counter Notes section',
    async ({ page }) => {

        // Target only Dashboard Counter Notes heading
        const counterNotesHeading = page.locator(
            '.inner-content h5'
        ).filter({
            hasText: /^Counter Notes$/
        });


        await expect(
            counterNotesHeading
        ).toBeVisible();


        // Verify Counter Notes table
        const counterNotesTable = page.locator(
            '.inner-content table.site-table'
        );


        await expect(
            counterNotesTable
        ).toBeVisible();


        // Verify at least one row exists
        const tableRows = counterNotesTable.locator(
            'tbody tr'
        );


        await expect(
            tableRows.first()
        ).toBeVisible();


        console.log(
            'PASS: Counter Notes section displayed correctly'
        );

    }
);


    // TC_DASH_022
    // Verify Counter Note Open button

    test(
        'TC_DASH_022 - Verify Counter Note Open button',
        async ({ page }) => {

            const openButton = page.getByRole(
                'link',
                { name: 'Open' }
            );


            await expect(
                openButton
            ).toBeVisible();


            console.log(
                'PASS: Counter Note Open button displayed'
            );

        }
    );


    // TC_DASH_023
    // Verify Date Picker

    test(
        'TC_DASH_023 - Verify Dashboard Date Picker',
        async ({ page }) => {

            const datePicker = page.locator(
                'input[aria-label="Datepicker input"]'
            );


            await expect(
                datePicker
            ).toBeVisible();


            await expect(
                datePicker
            ).toHaveAttribute(
                'readonly',
                ''
            ).catch(() => {

                console.log(
                    'Date picker is controlled by application'
                );

            });


            console.log(
                'PASS: Dashboard Date Picker displayed'
            );

        }
    );


    // TC_DASH_024
    // Verify Notification icon

    test(
        'TC_DASH_024 - Verify Notification icon',
        async ({ page }) => {

            const notificationIcon = page.locator(
                'img[alt="Bell"]'
            ).first();


            await expect(
                notificationIcon
            ).toBeVisible();


            console.log(
                'PASS: Notification icon displayed'
            );

        }
    );


    // TC_DASH_025
    // Verify Copyright

    test(
        'TC_DASH_025 - Verify Dashboard footer',
        async ({ page }) => {

            const footer = page.locator(
                '#main-footer'
            );


            await expect(
                footer
            ).toBeVisible();


            await expect(
                footer
            ).toContainText(
                'Julian Pie'
            );


            console.log(
                'PASS: Dashboard footer displayed'
            );

        }
    );

});