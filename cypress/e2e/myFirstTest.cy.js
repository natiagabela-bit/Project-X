// describe('Automation Exercise Test', () => {
//   it('passes', () => {
//     // 1. Launch browser
// // 2. Navigate to url 'http://automationexercise.com'
// // 3. Verify that home page is visible successfully
// // 4. Click on 'Signup / Login' button
// cy.visit('https://automationexercise.com/')
// cy.contains('Signup / Login').click()

// // 5. Verify 'New User Signup!' is visible
// cy.contains('New User Signup!').should('be.visible')

// // 6. Enter name and email address
// cy.get ('[data-qa="signup-name"]').type("userTest")
// cy.get ('[data-qa="signup-email"]').type("userTest24@gmail.com")

// // 7. Click 'Signup' button
// cy.get('[data-qa="signup-button"]').click()

// // 8. Verify that 'ENTER ACCOUNT INFORMATION' is visible
// cy.contains('Enter Account Information').should('be.visible')

// // 9. Fill details: Title, Name, Email, Password, Date of birth
// cy.get('#id_gender2').click()
// cy.get ('[data-qa="name"]').clear().type('Natia')
// cy.get ('[data-qa="password"]').type(123)
// cy.get('[data-qa="days"]').select(17)
// cy.get('[data-qa="months"]').select('August')
// cy.get('[data-qa="years"]').select('1996')

// // 10. Select checkbox 'Sign up for our newsletter!'
// cy.get('[name="newsletter"]').click()

// // 11. Select checkbox 'Receive special offers from our partners!'
// cy.get('[name="optin"]').click()

// // 12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number
// cy.get('[data-qa="first_name"]').type('ნათია')
// cy.get('[data-qa="last_name"]').type('გაბელაია')
// cy.get('[data-qa="company"]').type('სმარტ აკადემია')
// cy.get('[data-qa="address"]').type('რუსთაველის 10')
// cy.get('[data-qa="address2"]').type('ჭავჭავაძის 2')
// cy.get('[data-qa="country"]').select('Canada')
// cy.get('[data-qa="state"]').type('Canada')
// cy.get('[data-qa="city"]').type('Toronto')
// cy.get('[data-qa="zipcode"]').type(54321)
// cy.get('[data-qa="mobile_number"]').type('+775 85 95 19')

// // 13. Click 'Create Account button'
// cy.get('[data-qa="create-account"]').click()

// // 14. Verify that 'ACCOUNT CREATED!' is visible
// cy.contains('Account Created!').should('be.visible')

// // 15. Click 'Continue' button
// // cy.get('[data-qa="continue-button"]').click()

// // 16. Verify that 'Logged in as username' is visible
// // cy.contains('Logged in as').should('be.visible')

// // 17. Click 'Delete Account' button
// // cy.get('[href="/delete_account"]').click()

// // 18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
// // cy.contains('Account Deleted!').should('be.visible')
// // cy.get('[data-qa="continue-button"]').click()  

        
//   })
// })

//testCase2
// describe('Automation Exercise Test', () => {
//   it('passes', () => {
//     // 1. Launch browser
// // 2. Navigate to url 'http://automationexercise.com'
// // 3. Verify that home page is visible successfully
// // 4. Click on 'Signup / Login' button
// cy.visit('https://automationexercise.com/')
// cy.contains('Signup / Login').click()

// 5. Verify 'Login to your account' is visible
// cy.contains('Login to your account').should('be.visible')

// // // 6. Enter correct email address and password
// cy.get('[data-qa="login-email"]').type("userTest24@gmail.com")
// cy.get('[data-qa="login-password"]').type(123)

// // // 7. Click 'login' button
// cy.get('[data-qa="login-button"]').click()

// // 8. Verify that 'Logged in as username' is visible
// cy.contains(' Logged in as ').should('be.visible')

// // 9. Click 'Delete Account' button
// // cy.get('[href="/delete_account"]').click()

// // 10. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button
// // cy.contains('Account Deleted!').should('be.visible')
// // cy.get('[data-qa="continue-button"]').click()  

//   })
// })

//testCase3
// describe('Automation Exercise Test', () => {
//   it('passes', () => {
//     // 1. Launch browser
// // 2. Navigate to url 'http://automationexercise.com'
// // 3. Verify that home page is visible successfully
// // 4. Click on 'Signup / Login' button
// cy.visit('https://automationexercise.com/')
// cy.contains('Signup / Login').click()

// // 5. Verify 'Login to your account' is visible
// cy.contains('Login to your account').should('be.visible')

// // 6. Enter incorrect email address and password
// cy.get('[data-qa="login-email"]').type("userTest25@gmail.com")
// cy.get('[data-qa="login-password"]').type(1234)

// // 7. Click 'login' button
// cy.get('[data-qa="login-button"]').click()

// // 8. Verify error 'Your email or password is incorrect!' is visible
// cy.contains('Your email or password is incorrect!').should('be.visible')

//   })
// })

//testCase4
// describe('Automation Exercise Test', () => {
//   it('passes', () => {
//     // 1. Launch browser
// // 2. Navigate to url 'http://automationexercise.com'
// // 3. Verify that home page is visible successfully
// // 4. Click on 'Signup / Login' button
// cy.visit('https://automationexercise.com/')
// cy.contains('Signup / Login').click()

// // 5. Verify 'Login to your account' is visible
// cy.contains('Login to your account').should('be.visible')

// // // 6. Enter correct email address and password
// cy.get('[data-qa="login-email"]').type("userTest24@gmail.com")
// cy.get('[data-qa="login-password"]').type(123)

// // // 7. Click 'login' button
// cy.get('[data-qa="login-button"]').click()

// // 8. Verify that 'Logged in as username' is visible
// cy.contains(' Logged in as ').should('be.visible')

// // 9. Click 'Logout' button
// cy.get('.shop-menu > .nav > :nth-child(4) > a').click()


// // 10. Verify that user is navigated to login page
// cy.get('.login-form > h2').should('be.visible')

//   })
// })

//testCase5
describe('Automation Exercise Test', () => {
  it('passes', () => {
    // 1. Launch browser
// 2. Navigate to url 'http://automationexercise.com'
// 3. Verify that home page is visible successfully
// 4. Click on 'Signup / Login' button
cy.visit('https://automationexercise.com/')
cy.contains('Signup / Login').click()

// 5. Verify 'New User Signup!' is visible
cy.get('.signup-form > h2').should('be.visible')

// 6. Enter name and already registered email address
cy.get('[data-qa="signup-name"]').type('Natia')
cy.get('[data-qa="signup-email"]').type("userTest24@gmail.com")

// 7. Click 'Signup' button
cy.get('[data-qa="signup-button"]').click()

// 8. Verify error 'Email Address already exist!' is visible
cy.contains('Email Address already exist!').should('be.visible')

  })
})

