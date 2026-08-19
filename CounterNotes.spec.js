const { test, expect } = require('@playwright/test');
test.setTimeout(90000);

// ============================================================
// APPLICATION CONFIGURATION
// ============================================================

const BASE_URL = 'https://stage.julianpie.com';

const LOGIN_URL = `${BASE_URL}/login`;

const COUNTER_NOTES_URL =
    `${BASE_URL}/counter-notes`;


// ============================================================
// HARDCODED LOGIN CREDENTIALS
// ============================================================

const VALID_EMAIL =
    'vaibhavshinde+a1@bitcot.com';

const VALID_PASSWORD =
    'Bitcot@123';


// ============================================================
// LOGIN FUNCTION
// ============================================================

async function loginToApplication(page) {

    console.log('Opening Julian Pie Login page...');

    await page.goto(
        LOGIN_URL,
        {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        }
    );

    const emailInput =
        page.getByPlaceholder(
            'Email address'
        );

    const passwordInput =
        page.getByPlaceholder(
            'Password'
        );

    const loginButton =
        page.getByRole(
            'button',
            {
                name: 'Login'
            }
        );

    await expect(
        emailInput
    ).toBeVisible({
        timeout: 15000
    });

    await expect(
        passwordInput
    ).toBeVisible();

    await emailInput.fill(
        VALID_EMAIL
    );

    await passwordInput.fill(
        VALID_PASSWORD
    );

    await loginButton.click();

    // Wait for login navigation/result
    await expect(
        page.locator('.page-title')
    ).toHaveText(
        /Dashboard/i,
        {
            timeout: 30000
        }
    );

    console.log(
        'Login successful - Dashboard loaded'
    );
}


// ============================================================
// OPEN COUNTER NOTES
// ============================================================

async function openCounterNotes(page) {

    console.log(
        'Opening Counter Notes page...'
    );

    await page.goto(
        COUNTER_NOTES_URL,
        {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        }
    );

    await expect(
        page
    ).toHaveURL(
        /counter-notes/,
        {
            timeout: 15000
        }
    );

    await expect(
        page.locator('.page-title')
    ).toHaveText(
        'Counter Notes',
        {
            timeout: 30000
        }
    );

    await expect(
        page.getByPlaceholder(
            'Search here...'
        )
    ).toBeVisible({
        timeout: 15000
    });

    console.log(
        'Counter Notes page loaded successfully'
    );
}


// ============================================================
// OPEN ADD NOTE MODAL
// ============================================================

async function openAddNoteModal(page) {

    const addNoteButton =
        page.getByRole(
            'button',
            {
                name:
                    'Add Note'
            }
        );


    await expect(
        addNoteButton
    ).toBeVisible();


    await addNoteButton.click();


    await expect(
        page.getByRole(
            'heading',
            {
                name:
                    'Add New Note'
            }
        )
    ).toBeVisible();
}


// ============================================================
// COUNTER NOTES REGRESSION SUITE
// ============================================================

test.describe(
    'Julian Pie - Counter Notes Regression Testing',
    () => {


        // ====================================================
        // LOGIN BEFORE EACH TEST
        // ====================================================

        test.beforeEach(
            async ({ page }) => {

                await loginToApplication(
                    page
                );

                await openCounterNotes(
                    page
                );

            }
        );


        // ====================================================
        // TC_CN_001
        // Verify Counter Notes Page
        // ====================================================

        test(
            'TC_CN_001 - Verify Counter Notes page loads',
            async ({ page }) => {

                await expect(
                    page.locator(
                        '.page-title'
                    )
                ).toHaveText(
                    'Counter Notes'
                );


                await expect(
                    page.getByPlaceholder(
                        'Search here...'
                    )
                ).toBeVisible();


                await expect(
                    page.getByRole(
                        'button',
                        {
                            name:
                                'Add Note'
                        }
                    )
                ).toBeVisible();

            }
        );


        // ====================================================
        // TC_CN_002
        // Verify Search Field
        // ====================================================

        test(
            'TC_CN_002 - Verify Search field',
            async ({ page }) => {

                const searchInput =
                    page.getByPlaceholder(
                        'Search here...'
                    );


                await expect(
                    searchInput
                ).toBeVisible();


                await expect(
                    searchInput
                ).toBeEditable();


                await searchInput.fill(
                    'Julian'
                );


                await expect(
                    searchInput
                ).toHaveValue(
                    'Julian'
                );

            }
        );


        // ====================================================
        // TC_CN_003
        // Search Negative
        // ====================================================

        test(
            'TC_CN_003 - Verify invalid Search does not break page',
            async ({ page }) => {

                const searchInput =
                    page.getByPlaceholder(
                        'Search here...'
                    );


                await searchInput.fill(
                    'NoSuchNote123456'
                );


                await page.waitForTimeout(
                    1000
                );


                await expect(
                    page.locator(
                        'table.site-table'
                    )
                ).toBeVisible();

            }
        );


        // ====================================================
        // TC_CN_004
        // Verify Recipient Filter
        // ====================================================

        test(
            'TC_CN_004 - Verify Recipients filter',
            async ({ page }) => {

                const recipientFilter =
                    page.locator(
                        '.multiselect-wrapper[aria-placeholder="Recipients"]'
                    );


                await expect(
                    recipientFilter
                ).toBeVisible();


                await recipientFilter.click();


                await expect(
                    recipientFilter
                ).toHaveAttribute(
                    'aria-expanded',
                    'true'
                );

            }
        );


        // ====================================================
        // TC_CN_005
        // Verify Recipient List
        // ====================================================

        test(
            'TC_CN_005 - Verify recipient options are displayed',
            async ({ page }) => {

                const recipientFilter =
                    page.locator(
                        '.multiselect-wrapper[aria-placeholder="Recipients"]'
                    );


                await recipientFilter.click();


                const recipientOptions =
                    page.locator(
                        '.filter-wrapper .multiselect-option'
                    );


                await expect(
                    recipientOptions.first()
                ).toBeVisible();


                expect(
                    await recipientOptions.count()
                ).toBeGreaterThan(0);

            }
        );


        // ====================================================
        // TC_CN_006
        // Verify Recipient Selection
        // ====================================================

        test(
            'TC_CN_006 - Verify recipient can be selected',
            async ({ page }) => {

                const recipientFilter =
                    page.locator(
                        '.multiselect-wrapper[aria-placeholder="Recipients"]'
                    );


                await recipientFilter.click();


                const julianRecipient =
                    page.locator(
                        '.filter-wrapper .multiselect-option[aria-label="julian"]'
                    );


                await expect(
                    julianRecipient
                ).toBeVisible();


                await julianRecipient.click();


                await expect(
                    page.locator(
                        'table.site-table'
                    )
                ).toBeVisible();

            }
        );


        // ====================================================
        // TC_CN_007
        // Verify Date Selector
        // ====================================================

        test(
            'TC_CN_007 - Verify Date selector',
            async ({ page }) => {

                const datePicker =
                    page.locator(
                        'input[aria-label="Datepicker input"]'
                    );


                await expect(
                    datePicker
                ).toBeVisible();


                await expect(
                    datePicker
                ).not.toHaveValue('');

            }
        );


        // ====================================================
        // TC_CN_008
        // Verify Date Picker Opens
        // ====================================================

        test(
            'TC_CN_008 - Verify Date picker opens',
            async ({ page }) => {

                const datePicker =
                    page.locator(
                        'input[aria-label="Datepicker input"]'
                    );


                await datePicker.click();


                await expect(
                    page.locator(
                        '.dp__menu'
                    )
                ).toBeVisible();

            }
        );


        // ====================================================
        // TC_CN_009
        // Verify All Notes
        // ====================================================

        test(
            'TC_CN_009 - Verify All Notes tab',
            async ({ page }) => {

                const allNotes =
                    page.locator(
                        'a[href="/counter-notes"]'
                    ).filter({
                        hasText:
                            'All Notes'
                    });


                await expect(
                    allNotes
                ).toBeVisible();


                await expect(
                    allNotes
                ).toHaveClass(
                    /theme-primary/
                );

            }
        );


        // ====================================================
        // TC_CN_010
        // Verify All Alerts
        // ====================================================

        test(
            'TC_CN_010 - Verify All Alerts navigation',
            async ({ page }) => {

                const allAlerts =
                    page.locator(
                        'a[href="/alerts-notes"]'
                    );


                await expect(
                    allAlerts
                ).toBeVisible();


                await allAlerts.click();


                await expect(
                    page
                ).toHaveURL(
                    /alerts-notes/
                );

            }
        );


        // ====================================================
        // TC_CN_011
        // Verify Table Header
        // ====================================================

        test(
            'TC_CN_011 - Verify Counter Notes table headers',
            async ({ page }) => {

                const table =
                    page.locator(
                        'table.site-table'
                    );


                await expect(
                    table
                ).toBeVisible();


                await expect(
                    table.locator(
                        'th'
                    ).filter({
                        hasText:
                            'Received From'
                    })
                ).toBeVisible();


                await expect(
                    table.locator(
                        'th'
                    ).filter({
                        hasText:
                            'Note'
                    })
                ).toBeVisible();


                await expect(
                    table.locator(
                        'th'
                    ).filter({
                        hasText:
                            'Time'
                    })
                ).toBeVisible();

            }
        );


        // ====================================================
        // TC_CN_012
        // Add Note Modal
        // ====================================================

        test(
            'TC_CN_012 - Verify Add New Note modal opens',
            async ({ page }) => {

                await openAddNoteModal(
                    page
                );


                await expect(
                    page.getByPlaceholder(
                        'Type here…'
                    )
                ).toBeVisible();


                await expect(
                    page.getByRole(
                        'button',
                        {
                            name:
                                'Cancel'
                        }
                    )
                ).toBeVisible();


                await expect(
                    page.getByRole(
                        'button',
                        {
                            name:
                                'Send'
                        }
                    )
                ).toBeVisible();

            }
        );


        // ====================================================
        // TC_CN_013
        // Negative - Blank Add Note
        // ====================================================

        test(
            'TC_CN_013 - Verify validation for blank Add Note',
            async ({ page }) => {

                await openAddNoteModal(
                    page
                );


                await page.getByRole(
                    'button',
                    {
                        name:
                            'Send'
                    }
                ).click();


                const errors =
                    page.locator(
                        '.modal .text-danger'
                    );


                expect(
                    await errors.count()
                ).toBeGreaterThan(0);


                await expect(
                    page.getByRole(
                        'heading',
                        {
                            name:
                                'Add New Note'
                        }
                    )
                ).toBeVisible();

            }
        );


        // ====================================================
        // TC_CN_014
        // Verify Recipient Dropdown in Add Note
        // ====================================================

        test(
            'TC_CN_014 - Verify Add Note recipient dropdown',
            async ({ page }) => {

                await openAddNoteModal(
                    page
                );


                const modal =
                    page.locator(
                        '.modal'
                    ).filter({
                        hasText:
                            'Add New Note'
                    });


                const recipientButton =
                    modal.locator(
                        '.custom-site-select button'
                    ).first();


                await recipientButton.click();


                await expect(
                    modal.getByText(
                        'Select All',
                        {
                            exact:
                                true
                        }
                    )
                ).toBeVisible();

            }
        );


        // ====================================================
        // TC_CN_015
        // Cancel Add Note
        // ====================================================

        test(
            'TC_CN_015 - Verify Cancel closes Add Note modal',
            async ({ page }) => {

                await openAddNoteModal(
                    page
                );


                const title =
                    page.getByRole(
                        'heading',
                        {
                            name:
                                'Add New Note'
                        }
                    );


                await page.getByRole(
                    'button',
                    {
                        name:
                            'Cancel'
                    }
                ).click();


                await expect(
                    title
                ).not.toBeVisible();

            }
        );


        // ====================================================
        // TC_CN_016
        // Close Add Note
        // ====================================================

        test(
            'TC_CN_016 - Verify Close icon closes Add Note modal',
            async ({ page }) => {

                await openAddNoteModal(
                    page
                );


                await page.getByRole(
                    'button',
                    {
                        name:
                            'Close'
                    }
                ).click();


                await expect(
                    page.getByRole(
                        'heading',
                        {
                            name:
                                'Add New Note'
                        }
                    )
                ).not.toBeVisible();

            }
        );


        // ====================================================
        // TC_CN_017
        // Open Existing Note
        // ====================================================

        test(
            'TC_CN_017 - Verify existing Note popup',
            async ({ page }) => {

                const rows =
                    page.locator(
                        'table.site-table tbody tr.hand-pointer'
                    );


                if (
                    await rows.count() === 0
                ) {

                    test.skip(
                        true,
                        'No note available for current date'
                    );

                }


                await rows.first().click();


                await expect(
                    page.getByRole(
                        'heading',
                        {
                            name:
                                'Note'
                        }
                    )
                ).toBeVisible();


                await expect(
                    page.getByRole(
                        'button',
                        {
                            name:
                                'Forward'
                        }
                    )
                ).toBeVisible();


                await expect(
                    page.getByRole(
                        'button',
                        {
                            name:
                                'Reply'
                        }
                    )
                ).toBeVisible();

            }
        );


        // ====================================================
        // TC_CN_018
        // Reply
        // ====================================================

        test(
            'TC_CN_018 - Verify Reply Note functionality',
            async ({ page }) => {

                const rows =
                    page.locator(
                        'table.site-table tbody tr.hand-pointer'
                    );


                if (
                    await rows.count() === 0
                ) {

                    test.skip(
                        true,
                        'No note available'
                    );

                }


                await rows.first().click();


                await page.getByRole(
                    'button',
                    {
                        name:
                            'Reply'
                    }
                ).click();


                await expect(
                    page.getByRole(
                        'heading',
                        {
                            name:
                                'Reply Note'
                        }
                    )
                ).toBeVisible();


                const textarea =
                    page.locator(
                        '.modal textarea[maxlength="255"]'
                    );


                await expect(
                    textarea
                ).toBeVisible();


                await expect(
                    textarea
                ).toHaveAttribute(
                    'maxlength',
                    '255'
                );

            }
        );


        // ====================================================
        // TC_CN_019
        // Forward
        // ====================================================

        test(
            'TC_CN_019 - Verify Forward Note functionality',
            async ({ page }) => {

                const rows =
                    page.locator(
                        'table.site-table tbody tr.hand-pointer'
                    );


                if (
                    await rows.count() === 0
                ) {

                    test.skip(
                        true,
                        'No note available'
                    );

                }


                await rows.first().click();


                await page.getByRole(
                    'button',
                    {
                        name:
                            'Forward'
                    }
                ).click();


                await expect(
                    page.getByRole(
                        'heading',
                        {
                            name:
                                'Forward Note'
                        }
                    )
                ).toBeVisible();


                await expect(
                    page.getByRole(
                        'button',
                        {
                            name:
                                'Send'
                        }
                    )
                ).toBeVisible();

            }
        );


        // ====================================================
        // TC_CN_020
        // Verify Footer
        // ====================================================

        test(
            'TC_CN_020 - Verify Footer',
            async ({ page }) => {

                const footer =
                    page.locator(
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

            }

            
        );// ====================================================
// TC_CN_021
// Verify Search Clear
// ====================================================

test(
    'TC_CN_021 - Verify Search field can be cleared',
    async ({ page }) => {

        const searchInput =
            page.getByPlaceholder(
                'Search here...'
            );

        await searchInput.fill(
            'Julian'
        );

        await expect(
            searchInput
        ).toHaveValue(
            'Julian'
        );

        await searchInput.clear();

        await expect(
            searchInput
        ).toHaveValue('');

        console.log(
            'PASS: Search field cleared successfully'
        );
    }
);


// ====================================================
// TC_CN_022
// Search using Special Characters
// NEGATIVE
// ====================================================

test(
    'TC_CN_022 - Verify special characters in Search',
    async ({ page }) => {

        const searchInput =
            page.getByPlaceholder(
                'Search here...'
            );

        await searchInput.fill(
            '@#$%^&*()'
        );

        await page.waitForTimeout(
            1000
        );

        // Application should remain stable
        await expect(
            page.locator(
                '.page-title'
            )
        ).toHaveText(
            'Counter Notes'
        );

        await expect(
            page.locator(
                'table.site-table'
            )
        ).toBeVisible();

        console.log(
            'PASS: Special character search did not break application'
        );
    }
);


// ====================================================
// TC_CN_023
// Search with Long Text
// NEGATIVE
// ====================================================

test(
    'TC_CN_023 - Verify long Search input does not break page',
    async ({ page }) => {

        const searchInput =
            page.getByPlaceholder(
                'Search here...'
            );

        const longSearchText =
            'A'.repeat(200);

        await searchInput.fill(
            longSearchText
        );

        await expect(
            searchInput
        ).toHaveValue(
            longSearchText
        );

        await page.waitForTimeout(
            800
        );

        await expect(
            page.locator(
                'table.site-table'
            )
        ).toBeVisible();

        console.log(
            'PASS: Long search input handled'
        );
    }
);


// ====================================================
// TC_CN_024
// Verify Recipient Filter Contains Expected Recipients
// STABLE VERSION FOR FULL REGRESSION RUN
// ====================================================

test(
    'TC_CN_024 - Verify recipient filter contains expected recipients',
    async ({ page }) => {

        // ====================================================
        // STEP 1: Locate Recipients combobox directly
        // ====================================================

        const recipientCombobox = page.locator(
            '.filter-wrapper .multiselect-wrapper[aria-placeholder="Recipients"]'
        );

        await expect(
            recipientCombobox
        ).toBeVisible({
            timeout: 15000
        });


        // ====================================================
        // STEP 2: Wait until recipient data is available
        // ====================================================

        const recipientContainer = recipientCombobox.locator(
            '..'
        );

        const recipientOptions = recipientContainer.locator(
            '.multiselect-option'
        );


        // Wait until API has populated at least one recipient
        await expect
            .poll(
                async () => {
                    return await recipientOptions.count();
                },
                {
                    timeout: 20000,
                    message:
                        'Waiting for recipient options to load'
                }
            )
            .toBeGreaterThan(0);


        // ====================================================
        // STEP 3: Open Recipient dropdown
        // ====================================================

        await recipientCombobox.click();


        // ====================================================
        // STEP 4: Verify combobox is expanded
        // ====================================================

        await expect(
            recipientCombobox
        ).toHaveAttribute(
            'aria-expanded',
            'true',
            {
                timeout: 10000
            }
        );


        // ====================================================
        // STEP 5: Locate only this dropdown
        // ====================================================

        const recipientDropdown =
            recipientContainer.locator(
                '.multiselect-dropdown'
            );


        await expect(
            recipientDropdown
        ).toBeVisible({
            timeout: 15000
        });


        // ====================================================
        // STEP 6: Wait again for visible recipient options
        // ====================================================

        await expect
            .poll(
                async () => {

                    return await recipientDropdown
                        .locator(
                            '[role="option"]'
                        )
                        .count();

                },
                {
                    timeout: 20000,
                    message:
                        'Waiting for visible recipient list'
                }
            )
            .toBeGreaterThan(0);


        // ====================================================
        // STEP 7: Verify Julian
        // ====================================================

        const julianOption =
            recipientDropdown.locator(
                '[role="option"][aria-label="julian"]'
            );


        await expect(
            julianOption
        ).toBeVisible({
            timeout: 15000
        });


        // ====================================================
        // STEP 8: Verify Santa Ysabel
        // ====================================================

        const santaOption =
            recipientDropdown.locator(
                '[role="option"][aria-label="santa ysabel"]'
            );


        await expect(
            santaOption
        ).toBeVisible({
            timeout: 15000
        });


        // ====================================================
        // STEP 9: Verify Rosie's
        // ====================================================

        const rosieOption =
            recipientDropdown.locator(
                `[role="option"][aria-label="rosie's"]`
            );


        await expect(
            rosieOption
        ).toBeVisible({
            timeout: 15000
        });


        // ====================================================
        // STEP 10: Verify minimum recipient count
        // ====================================================

        const totalRecipients =
            await recipientDropdown
                .locator(
                    '[role="option"]'
                )
                .count();


        expect(
            totalRecipients
        ).toBeGreaterThanOrEqual(3);


        console.log(
            `PASS: Recipient filter loaded ${totalRecipients} recipients`
        );

    }
);


// ====================================================
// TC_CN_025
// Verify Date Range Value
// ====================================================

test(
    'TC_CN_025 - Verify date picker displays date range',
    async ({ page }) => {

        const datePicker =
            page.locator(
                'input[aria-label="Datepicker input"]'
            );

        const dateValue =
            await datePicker.inputValue();

        expect(
            dateValue.length
        ).toBeGreaterThan(0);

        expect(
            dateValue
        ).toContain('-');

        console.log(
            'PASS: Date range displayed:',
            dateValue
        );
    }
);


// ====================================================
// TC_CN_026
// Verify Record Not Found or Note Data
// ====================================================

test(
    'TC_CN_026 - Verify notes list handles data and empty state',
    async ({ page }) => {

        const table =
            page.locator(
                'table.site-table'
            );

        const noteRows =
            table.locator(
                'tbody tr.hand-pointer'
            );

        const recordNotFound =
            table.getByText(
                'Record Not Found',
                {
                    exact: true
                }
            );

        if (
            await noteRows.count() > 0
        ) {

            await expect(
                noteRows.first()
            ).toBeVisible();

            console.log(
                'PASS: Notes available'
            );

        } else {

            await expect(
                recordNotFound
            ).toBeVisible();

            console.log(
                'PASS: Empty state displayed correctly'
            );
        }
    }
);


// ====================================================
// TC_CN_027
// Verify Note Row Structure
// ====================================================

test(
    'TC_CN_027 - Verify existing note row displays sender note and time',
    async ({ page }) => {

        const rows =
            page.locator(
                'table.site-table tbody tr.hand-pointer'
            );

        if (
            await rows.count() === 0
        ) {

            test.skip(
                true,
                'No notes available for current date'
            );
        }

        const firstRow =
            rows.first();

        const cells =
            firstRow.locator(
                'td'
            );

        expect(
            await cells.count()
        ).toBeGreaterThanOrEqual(3);

        await expect(
            cells.nth(0)
        ).not.toHaveText('');

        await expect(
            cells.nth(1)
        ).not.toHaveText('');

        await expect(
            cells.nth(2)
        ).not.toHaveText('');

        console.log(
            'PASS: Note row contains sender, message and time'
        );
    }
);


// ====================================================
// TC_CN_028
// Cancel Existing Note Popup
// ====================================================

test(
    'TC_CN_028 - Verify Cancel closes existing Note popup',
    async ({ page }) => {

        const rows =
            page.locator(
                'table.site-table tbody tr.hand-pointer'
            );

        if (
            await rows.count() === 0
        ) {

            test.skip(
                true,
                'No note available'
            );
        }

        await rows.first().click();

        const noteHeading =
            page.getByRole(
                'heading',
                {
                    name: 'Note'
                }
            );

        await expect(
            noteHeading
        ).toBeVisible();

        await page.getByRole(
            'button',
            {
                name: 'Cancel'
            }
        ).click();

        await expect(
            noteHeading
        ).not.toBeVisible();

        console.log(
            'PASS: Note popup closed using Cancel'
        );
    }
);


// ====================================================
// TC_CN_029
// Close Existing Note using X
// ====================================================

test(
    'TC_CN_029 - Verify Close icon closes Note popup',
    async ({ page }) => {

        const rows =
            page.locator(
                'table.site-table tbody tr.hand-pointer'
            );

        if (
            await rows.count() === 0
        ) {

            test.skip(
                true,
                'No note available'
            );
        }

        await rows.first().click();

        await expect(
            page.getByRole(
                'heading',
                {
                    name: 'Note'
                }
            )
        ).toBeVisible();

        await page.getByRole(
            'button',
            {
                name: 'Close'
            }
        ).click();

        await expect(
            page.getByRole(
                'heading',
                {
                    name: 'Note'
                }
            )
        ).not.toBeVisible();

        console.log(
            'PASS: Note popup closed using X'
        );
    }
);


// ====================================================
// TC_CN_030
// Reply - Character Limit
// ====================================================

test(
    'TC_CN_030 - Verify Reply message has 255 character limit',
    async ({ page }) => {

        const rows =
            page.locator(
                'table.site-table tbody tr.hand-pointer'
            );

        if (
            await rows.count() === 0
        ) {

            test.skip(
                true,
                'No note available'
            );
        }

        await rows.first().click();

        await page.getByRole(
            'button',
            {
                name: 'Reply'
            }
        ).click();

        const textarea =
            page.locator(
                '.modal textarea[maxlength="255"]'
            );

        await expect(
            textarea
        ).toBeVisible();

        await expect(
            textarea
        ).toHaveAttribute(
            'maxlength',
            '255'
        );

        console.log(
            'PASS: Reply has 255 character limit'
        );
    }
);


// ====================================================
// TC_CN_031
// Reply - 255 Character Warning
// ====================================================

test(
    'TC_CN_031 - Verify Reply displays 255 character warning',
    async ({ page }) => {

        const rows =
            page.locator(
                'table.site-table tbody tr.hand-pointer'
            );

        if (
            await rows.count() === 0
        ) {

            test.skip(
                true,
                'No note available'
            );
        }

        await rows.first().click();

        await page.getByRole(
            'button',
            {
                name: 'Reply'
            }
        ).click();

        const textarea =
            page.locator(
                '.modal textarea[maxlength="255"]'
            );

        await textarea.fill(
            'A'.repeat(255)
        );

        await expect(
            page.getByText(
                /255 character limit/i
            )
        ).toBeVisible();

        console.log(
            'PASS: Reply character warning displayed'
        );
    }
);


// ====================================================
// TC_CN_032
// Reply - More Than 255 Characters
// NEGATIVE
// ====================================================

test(
    'TC_CN_032 - Verify Reply does not accept more than 255 characters',
    async ({ page }) => {

        const rows =
            page.locator(
                'table.site-table tbody tr.hand-pointer'
            );

        if (
            await rows.count() === 0
        ) {

            test.skip(
                true,
                'No note available'
            );
        }

        await rows.first().click();

        await page.getByRole(
            'button',
            {
                name: 'Reply'
            }
        ).click();

        const textarea =
            page.locator(
                '.modal textarea[maxlength="255"]'
            );

        await textarea.fill(
            'B'.repeat(300)
        );

        const enteredText =
            await textarea.inputValue();

        expect(
            enteredText.length
        ).toBeLessThanOrEqual(255);

        console.log(
            'PASS: Reply restricted to maximum 255 characters'
        );
    }
);


// ====================================================
// TC_CN_033
// Forward - Recipient Required
// NEGATIVE
// ====================================================

test(
    'TC_CN_033 - Verify Forward requires Recipient',
    async ({ page }) => {

        const rows =
            page.locator(
                'table.site-table tbody tr.hand-pointer'
            );

        if (
            await rows.count() === 0
        ) {

            test.skip(
                true,
                'No note available'
            );
        }

        await rows.first().click();

        await page.getByRole(
            'button',
            {
                name: 'Forward'
            }
        ).click();

        await expect(
            page.getByRole(
                'heading',
                {
                    name: 'Forward Note'
                }
            )
        ).toBeVisible();

        await page.getByRole(
            'button',
            {
                name: 'Send'
            }
        ).click();

        const modalErrors =
            page.locator(
                '.modal .text-danger'
            );

        expect(
            await modalErrors.count()
        ).toBeGreaterThan(0);

        console.log(
            'PASS: Forward requires recipient'
        );
    }
);


// ====================================================
// TC_CN_034
// Forward Recipient Dropdown
// ====================================================

test(
    'TC_CN_034 - Verify Forward Recipient dropdown',
    async ({ page }) => {

        const rows =
            page.locator(
                'table.site-table tbody tr.hand-pointer'
            );

        if (
            await rows.count() === 0
        ) {

            test.skip(
                true,
                'No note available'
            );
        }

        await rows.first().click();

        await page.getByRole(
            'button',
            {
                name: 'Forward'
            }
        ).click();

        const modal =
            page.locator(
                '.modal'
            ).filter({
                hasText:
                    'Forward Note'
            });

        const recipientDropdown =
            modal.locator(
                '.custom-site-select button'
            ).first();

        await recipientDropdown.click();

        await expect(
            modal.getByText(
                'Select All',
                {
                    exact: true
                }
            )
        ).toBeVisible();

        console.log(
            'PASS: Forward recipient dropdown opened'
        );
    }
);


// ====================================================
// TC_CN_035
// Add Note - Message Required
// NEGATIVE TEST
// ====================================================

test(
    'TC_CN_035 - Verify Message is mandatory in Add Note',
    async ({ page }) => {

        // ====================================================
        // STEP 1: Open Add Note modal
        // ====================================================

        await openAddNoteModal(page);


        // ====================================================
        // STEP 2: Locate visible Add Note modal
        // ====================================================

        const modal = page.locator(
            '.modal.show'
        );

        await expect(
            modal
        ).toBeVisible();


        await expect(
            modal.getByRole(
                'heading',
                {
                    name: 'Add New Note'
                }
            )
        ).toBeVisible();


        // ====================================================
        // STEP 3: Open Recipient dropdown
        // ====================================================

        const recipientButton =
            modal.locator(
                '.custom-site-select .dropdown-toggle'
            );

        await expect(
            recipientButton
        ).toBeVisible();


        await recipientButton.click();


        // ====================================================
        // STEP 4: Verify dropdown opened
        // ====================================================

        await expect(
            recipientButton
        ).toHaveAttribute(
            'aria-expanded',
            'true',
            {
                timeout: 10000
            }
        );


        const recipientDropdown =
            modal.locator(
                '.custom-site-select .dropdown-menu'
            );


        await expect(
            recipientDropdown
        ).toBeVisible({
            timeout: 10000
        });


        // ====================================================
        // STEP 5: Select Julian Recipient
        //
        // FIX:
        // Locate visible Julian label instead of getByRole()
        // ====================================================

        const julianRecipient =
            recipientDropdown
                .locator(
                    'label.check_container'
                )
                .filter({
                    hasText: 'julian'
                })
                .first();


        await expect(
            julianRecipient
        ).toBeVisible({
            timeout: 10000
        });


        await julianRecipient.click();


        // ====================================================
        // STEP 6: Verify Julian checkbox is selected
        // ====================================================

        const julianCheckbox =
            julianRecipient.locator(
                'input[type="checkbox"]'
            );


        await expect(
            julianCheckbox
        ).toBeChecked({
            timeout: 10000
        });


        // ====================================================
        // STEP 7: Keep Message blank intentionally
        // ====================================================

        const messageField =
            modal.getByPlaceholder(
                'Type here…'
            );


        await expect(
            messageField
        ).toBeVisible();


        await expect(
            messageField
        ).toHaveValue('');


        // ====================================================
        // STEP 8: Click Send
        // ====================================================

        await modal.getByRole(
            'button',
            {
                name: 'Send'
            }
        ).click();


        // ====================================================
        // STEP 9: Verify Message mandatory validation
        // ====================================================

        const validationError =
            modal.getByText(
                'Notes is required.',
                {
                    exact: true
                }
            );


        await expect(
            validationError
        ).toBeVisible({
            timeout: 10000
        });


        // ====================================================
        // STEP 10: Modal should remain open
        // ====================================================

        await expect(
            modal
        ).toBeVisible();


        console.log(
            'PASS: Notes is required validation displayed successfully'
        );

    }
);

// ====================================================
// TC_CN_036
// Add Note - Recipient Required
// NEGATIVE
// ====================================================

test(
    'TC_CN_036 - Verify Recipient is mandatory in Add Note',
    async ({ page }) => {

        await openAddNoteModal(
            page
        );

        await page.getByPlaceholder(
            'Type here…'
        ).fill(
            'Regression test message'
        );

        await page.getByRole(
            'button',
            {
                name: 'Send'
            }
        ).click();

        const errors =
            page.locator(
                '.modal .text-danger'
            );

        expect(
            await errors.count()
        ).toBeGreaterThan(0);

        console.log(
            'PASS: Add Note Recipient validation displayed'
        );
    }
);


// ====================================================
// TC_CN_037
// Select All Recipients
// ====================================================

test(
    'TC_CN_037 - Verify Select All recipients option',
    async ({ page }) => {

        // Open Add Note modal
        await openAddNoteModal(page);

        const modal = page.locator(
            '.modal.show'
        );

        await expect(
            modal
        ).toBeVisible();


        // ====================================================
        // Open Recipient dropdown
        // ====================================================

        const recipientDropdownButton =
            modal.locator(
                '.custom-site-select .dropdown-toggle'
            );

        await expect(
            recipientDropdownButton
        ).toBeVisible();

        await recipientDropdownButton.click();


        // Wait until dropdown is open
        await expect(
            recipientDropdownButton
        ).toHaveAttribute(
            'aria-expanded',
            'true',
            {
                timeout: 10000
            }
        );


        const recipientDropdown =
            modal.locator(
                '.custom-site-select .dropdown-menu'
            );

        await expect(
            recipientDropdown
        ).toBeVisible();


        // ====================================================
        // Click Select All
        // ====================================================

        const selectAllMenuItem =
            recipientDropdown
                .getByRole('menuitem')
                .filter({
                    hasText: 'Select All'
                });

        await expect(
            selectAllMenuItem
        ).toBeVisible();

        await selectAllMenuItem.click();


        // ====================================================
        // Verify Select All checkbox
        // ====================================================

        const selectAllCheckbox =
            recipientDropdown.locator(
                'input[true-value="1"]'
            );

        await expect(
            selectAllCheckbox
        ).toBeChecked({
            timeout: 10000
        });


        // ====================================================
        // Verify individual recipient checkboxes are selected
        // ====================================================

        const recipientCheckboxes =
            recipientDropdown.locator(
                'input[type="checkbox"][value]'
            );

        const recipientCount =
            await recipientCheckboxes.count();

        expect(
            recipientCount
        ).toBeGreaterThan(0);


        // Verify first few recipients are checked
        const verifyCount =
            Math.min(
                recipientCount,
                3
            );

        for (
            let i = 0;
            i < verifyCount;
            i++
        ) {

            await expect(
                recipientCheckboxes.nth(i)
            ).toBeChecked();

        }


        console.log(
            `PASS: Select All selected ${recipientCount} recipients`
        );

    }
);

// ====================================================
// TC_CN_038
// Pagination UI
// ====================================================

test(
    'TC_CN_038 - Verify Pagination controls',
    async ({ page }) => {

        const pagination =
            page.locator(
                '.pagination-wrapper-bottom'
            );

        await expect(
            pagination
        ).toBeVisible();

        await expect(
            pagination
        ).toContainText(
            'Total:'
        );

        await expect(
            pagination.getByText(
                '«',
                {
                    exact: true
                }
            )
        ).toBeVisible();

        await expect(
            pagination.getByText(
                '»',
                {
                    exact: true
                }
            )
        ).toBeVisible();

        console.log(
            'PASS: Pagination controls displayed'
        );
    }
);


// ====================================================
// TC_CN_039
// Verify Pagination Limit Options
// ====================================================

test(
    'TC_CN_039 - Verify pagination page-size options',
    async ({ page }) => {

        const paginationSelect =
            page.locator(
                '.pagination-wrapper-bottom .multiselect-wrapper'
            );

        await paginationSelect.click();

        const pageSizeOptions =
            page.locator(
                '.pagination-wrapper-bottom .multiselect-option'
            );

        await expect(
            pageSizeOptions.first()
        ).toBeVisible();

        await expect(
            page.locator(
                '.pagination-wrapper-bottom [aria-label="5"]'
            )
        ).toBeVisible();

        await expect(
            page.locator(
                '.pagination-wrapper-bottom [aria-label="25"]'
            )
        ).toBeVisible();

        await expect(
            page.locator(
                '.pagination-wrapper-bottom [aria-label="100"]'
            )
        ).toBeVisible();

        console.log(
            'PASS: Pagination page-size options displayed'
        );
    }
);


// ====================================================
// TC_CN_040
// Verify Regular Retail / Counter Notes active state
// ====================================================

test(
    'TC_CN_040 - Verify Counter Notes menu is active',
    async ({ page }) => {

        const counterNotesMenu =
            page.locator(
                'a[href="/counter-notes"]'
            ).filter({
                has: page.locator('p')
            }).first();

        await expect(
            counterNotesMenu
        ).toHaveClass(
            /sub-active/
        );

        console.log(
            'PASS: Counter Notes sidebar menu active'
        );
    }
);

    }
);