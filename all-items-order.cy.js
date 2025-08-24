describe('SauceDemo - otvorenie stránky', () => {
  it('otvorí homepage a skontroluje prihlasovacie prvky', () => {
    // baseUrl je nastavené v cypress.config.js
    cy.visit('https://www.saucedemo.com/')
    
    // login valid
    cy.get('input[name="user-name"]').type('standard_user');
    cy.get('input[name="password"]').type('secret_sauce');

    // order Swag Labs
    cy.get('#login-button').click();
    cy.get('.app_logo').should('have.text', 'Swag Labs');

    // select all items
    cy.get('#add-to-cart-sauce-labs-backpack').click();
    cy.get('#add-to-cart-sauce-labs-bike-light').click();
    cy.get('#add-to-cart-sauce-labs-bolt-t-shirt').click();
    cy.get('#add-to-cart-sauce-labs-fleece-jacket').click();
    cy.get('#add-to-cart-sauce-labs-onesie').click();
     cy.contains('.inventory_item', 'Test.allTheThings() T-Shirt (Red)')
      .within(() => {
        cy.contains('Add to cart').click();
      });


    cy.get('.shopping_cart_link').click();
    cy.get('.inventory_item_name').should('have.text', 'Sauce Labs BackpackSauce Labs Bike LightSauce Labs Bolt T-ShirtSauce Labs Fleece JacketSauce Labs OnesieTest.allTheThings() T-Shirt (Red)');
    
    // checkout information
    cy.get('#checkout').click();
    cy.get('.title').should('have.text', 'Checkout: Your Information');

    // checkout inputs
    cy.get('input[name="firstName"]').type('Radamel');
    cy.get('input[name="lastName"]').type('Falcao');
    cy.get('input[name="postalCode"]').type('12345');
    cy.get('#continue').click();

    //checkout price total
    cy.get('.summary_value_label').should('have.text', 'SauceCard #31337Free Pony Express Delivery!');
    cy.get('.summary_total_label').should('have.text', 'Total: $140.34');
  
    cy.get('#finish').click();

    // complete
    cy.get('.complete-header').should('have.text', 'Thank you for your order!');
    cy.get('.complete-text').should('have.text', 'Your order has been dispatched, and will arrive just as fast as the pony can get there!');

    cy.get('#back-to-products').click()

   
  })
})
