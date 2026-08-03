describe('Automation Test Store', () => {
   beforeEach(() => {
    cy.logIn('natiagab', 'natiagab3')
  })
  
//   it('Test Case 1:Login with Natia Account', () => {
//     // 1. Be sure that you logged in succesfully: My Account page is visible
//     cy.contains(' My Account').should('be.visible')
//     // 2. 'Welcome back Natia' is written:
//     cy.contains('Welcome back Natia').should('be.visible')
//   }
// )

  it('Test Case 2:Change account details', () => {

    // 1. In 'My Account' section click on 'Edit account details' button
    cy.contains('My Account').should('be.visible')
    cy.get('.side_account_list > :nth-child(3) > a').click()  

    //2. 'Your Personal Details' is visible
    cy.contains('Your Personal Details').should('be.visible')

    //3. Change Firsy Name, Last Name, E-Mail, Telephone and Fax on 'Your Personal Details' Page.
    cy.get('[name="firstname"]').clear().type('Salome')
    cy.get('[name="lastname"]').clear().type('Kala')
    cy.get(':nth-child(4) > .input-group > [name="email"]').clear().type('salomekala@gmail.com')
    cy.get('[name="telephone"]').clear().type(577123123)
    cy.get('[name="fax"]').clear().type(6000)

    //4. Click on 'Continue' button and check if changed are saved.
    cy.get('.col-md-12 > .btn-orange').click()

    //5. 'Success: Your account has been successfully updated.' should be written
    cy.get('.alert').should('contain', 'Success: Your account has been successfully updated.')
    // 6. Be sure that 'Welcome back Salome' is written.
    cy.contains('Welcome back Salome').should('be.visible')

  }
)
  it('Test Case 3: Change Password', () => {
  // 1. click on Change Password button
  cy.get('.side_account_list > :nth-child(4) > a').click()
  cy.contains('To update your password, please provide current and new password details').should('be.visible')

  //2. Write old password in "Current Password" field
  cy.get('[name="current_password"]').type('natiagab2')

  //3. Write new password in New Password field
  cy.get('[name="password"]').type('natiagab3')

//4. Confirm new password in New Password Confirm field
  cy.get('[name="confirm"]').type('natiagab3')

//5. Click on Continue button
cy.get('.col-md-12 > .btn-orange').click()

//6. Message 'Success: Your password has been successfully updated.' is visible
cy.get('.alert').should('contain', 'Success: Your password has been successfully updated.')

}
)

  it.only('Test Case 4: Change Old Address and Add New',() => {
    //1. click on 'Manage Address Book' button
    cy.get('.side_account_list > :nth-child(5) > a').click()

    //2. 'Address Book Entries' is visible
    cy.contains('Address Book Entries').should('be.visible')

    //3. Click on 'Edit' button
    cy.get('tr > .pull-right > .btn').click()

    //4. Change address in 'Address 1' field
    cy.get('[name="address_1"]').clear().type('Chavchavadze Str 2')

    //5. In 'Address 2' field write second address
    cy.get('[name="address_2"]').type('Shartava Str 10')

}
)
})

