describe('SauceDemo - otvorenie stránky', () => {
  it('otvorí homepage a skontroluje prihlasovacie prvky', () => {
    // baseUrl je nastavené v cypress.config.js
    cy.visit('https://www.saucedemo.com/')
    
    // login invalid
    cy.get('input[name="user-name"]').type('standard_user');
    cy.get('input[name="password"]').type('wrong-password');

    cy.get('#login-button').click();
    cy.get('.error').should('have.text', 'Epic sadface: Username and password do not match any user in this service');


   
  })
})
