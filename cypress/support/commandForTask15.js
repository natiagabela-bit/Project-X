Cypress.Commands.add ('signUp',(name,email) => {

// 1. Launch browser
// 2. Navigate to url 'http://automationexercise.com'
// 3. Verify that home page is visible successfully
// 4. Click on 'Signup / Login' button
cy.visit('https://automationexercise.com/')
cy.contains('Signup / Login').click()
// 5. Verify 'New User Signup!' is visible
cy.contains('New User Signup!').should('be.visible')
// 6. Enter name and email address
cy.get ('[data-qa="signup-name"]').type(name)
cy.get ('[data-qa="signup-email"]').type(email)
})

Cypress.Commands.add ('logIn',(email,password) => {
 // 1. Launch browser
// 2. Navigate to url 'http://automationexercise.com'
// 3. Verify that home page is visible successfully
// 4. Click on 'Signup / Login' button
cy.visit('https://automationexercise.com/')
cy.contains('Signup / Login').click()

// 5. Verify 'Login to your account' is visible
cy.contains('Login to your account').should('be.visible')

})