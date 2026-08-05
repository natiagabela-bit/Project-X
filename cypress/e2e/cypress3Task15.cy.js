import userData from '..//fixtures/fixtureForTask15.json'

describe('Automation Exercise Test', () => {
  it('Test Case 1: Register User', () => {
//     // 1. Launch browser
// // 2. Navigate to url 'http://automationexercise.com'
// // 3. Verify that home page is visible successfully
// // 4. Click on 'Signup / Login' button

// // 5. Verify 'New User Signup!' is visible

// 6. Enter name and email address
cy.signUp(userData.userName,userData.email)

//7. lick 'Signup' button
cy.get('[data-qa="signup-button"]').click()

//8. choose Mrs in Title field.
cy.get('#id_gender2').click()

//9. Enter Password in Password field.
cy.get ('[data-qa="password"]').type(userData.password)

//10. In Date of Birth field choose 10.20.2000
cy.get('[data-qa="days"]').select(userData.day)
cy.get('[data-qa="months"]').select(userData.month)
cy.get('[data-qa="years"]').select(userData.year)

//11. select "sign up for our newsletter" and "Receive special offers from our partners! checkboxes.
cy.get('[name="newsletter"]').click()
cy.get('[name="optin"]').click()

//12. In Address Information fill fields: First name, Last name, Company, Address, Country, State, City, Zipcode, Mobile Number.
cy.get('[data-qa="first_name"]').type(userData.first_name)
cy.get('[data-qa="last_name"]').type(userData.last_name)
cy.get('[data-qa="company"]').type(userData.company)
cy.get('[data-qa="address"]').type(userData.address)
cy.get('[data-qa="address2"]').type(userData.address2)
cy.get('[data-qa="country"]').select(userData.country)
cy.get('[data-qa="state"]').type(userData.state)
cy.get('[data-qa="city"]').type(userData.city)
cy.get('[data-qa="zipcode"]').type(userData.zipcode)
cy.get('[data-qa="mobile_number"]').type(userData.mobile_number)

//13. Click on Create Account button.
cy.get('[data-qa="create-account"]').click()
  })

  it('Test Case 2: Login User with correct email and password', () => {
    cy.logIn(userData.email,userData.password)

 // 6. Enter correct email address and password
 cy.get('[data-qa="login-email"]').type(userData.email)
 cy.get('[data-qa="login-password"]').type(userData.password)

// 7. Click 'login' button
cy.get('[data-qa="login-button"]').click()

// 8. Verify that 'Logged in as' is visible
cy.contains('Logged in as').should('be.visible')
  })

it.only('Test Case 3: Login User with correct email and password', () => {
    cy.logIn(userData.email,userData.password)

// 6. Enter incorrect email address and password
cy.get('[data-qa="login-email"]').type(userData.incorrectemail)
cy.get('[data-qa="login-password"]').type(userData.incorrectpassword)

// 7. Click 'login' button
cy.get('[data-qa="login-button"]').click()

// 8. Verify error 'Your email or password is incorrect!' is visible
cy.contains('Your email or password is incorrect!').should('be.visible')

})

})
