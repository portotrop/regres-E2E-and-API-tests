describe('NEGATÍVNY TEST – GET /api/users/23', () => {
  it('should return 404 Not Found for a non-existent user', () => {
    // 1️ Pošli GET požiadavku na neexistujúceho používateľa
    cy.request({
      method: 'GET',
      url: 'https://reqres.in/api/users/23',
      failOnStatusCode: false // Cypress nezastaví test pri chybe
    }).then((response) => {

      // 2️ Over, že odpoveď má status 404
      expect(response.status).to.eq(404);

      // 3️ Over, že telo odpovede je prázdne (API vráti {})
      expect(response.body).to.deep.equal({});

      // 4️ Over, že neexistuje žiadne pole "data" (nevracia žiadne údaje o používateľovi)
      expect(response.body).to.not.have.property('data');

      // 5️ Pridaj log pre lepšiu čitateľnosť výstupu
      cy.log('API správne vrátilo 404 pre neexistujúceho používateľa');
    });
  });
});
