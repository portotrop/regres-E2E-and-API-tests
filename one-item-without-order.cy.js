describe('SauceDemo - otvorenie stránky', () => {
  it('otvorí homepage a skontroluje prihlasovacie prvky', () => {
    // baseUrl je nastavené v cypress.config.js
    cy.visit('https://www.saucedemo.com/')
    
    // login valid
    cy.get('input[name="user-name"]').type('problem_user');
    cy.get('input[name="password"]').type('secret_sauce');

    // order Swag Labs
    cy.get('#login-button').click();
    cy.get('.app_logo').should('have.text', 'Swag Labs');

    // check item info without order with problem user
    cy.get('a[id="item_4_img_link"]').click();
    cy.get('#back-to-products').click();

  })
})
