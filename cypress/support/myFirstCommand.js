Cypress.Commands.add ('logIn',(loginname, password) => {
// 1. Launch browser
// 2. Navigate to url 'https://automationteststore.com'
// 3. Verify that home page is visible successfully
// 4. Click on 'Signup / Login' button
cy.visit('https://automationteststore.com/')
cy.contains('Login or register').click() 

// 5.Verify 'I am a new customer.' and 'Returning Customer' is visible
cy.contains('I am a new customer.').should('be.visible')
cy.contains('Returning Customer').should('be.visible')
// 6. Write registered username and password and Log in to your registered account:
cy.get('[name="loginname"]').type(loginname)
cy.get('[name="password"]').type(password)
cy.get('#loginFrm > fieldset > .btn').click()

})