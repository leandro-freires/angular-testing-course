describe('template spec', () => {

  beforeEach(() => {
    cy.intercept('GET', '/api/courses', { fixture: 'courses.json' }).as('findAllCourses');
    cy.visit('/');
    cy.contains('All Courses');
    cy.wait('@findAllCourses');
  });

  it('should display a list of courses', () => {
    cy.get('.mdc-card').should('have.length', 9);
  });

  it('should display Advanced tab content', () => {
    cy.get('.mdc-tab').should('have.length', 2);
    cy.get('.mdc-tab').last().click();
    cy.get('.mat-mdc-tab-body-active .mat-mdc-card-title').its('length').should('be.gt', 1);
    cy.get('.mat-mdc-tab-body-active .mat-mdc-card-title').first().contains('Angular Security Course');
  });
})
