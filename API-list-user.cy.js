describe('GET - List Users', () => {
  it('should return a list of users on page 2', () => {
    cy.request('GET', 'https://reqres.in/api/users?page=2')
      .then((response) => {
        // Overenie status kódu
        expect(response.status).to.eq(200);

        // Overenie, že odpoveď obsahuje pole "data"
        expect(response.body).to.have.property('data');
        expect(response.body.data).to.be.an('array');

        // Overenie, že stránka je správna
        expect(response.body.page).to.eq(2);

        // Overenie, že pole "data" nie je prázdne
        expect(response.body.data.length).to.be.greaterThan(0);
      });
  });
});
