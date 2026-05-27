describe('end-to-end - Tasks', () => {

  // função reutilizável de criação de tarefa
  function createTask(title, summary, category) {
    cy.get('[data-cy="start-add-task-button"]').click()

    if (title) cy.get("#title").type(title)
    if (summary) cy.get("#summary").type(summary)
    if (category) cy.get("#category").select(category)

    cy.get('[type="submit"]').click()
  }

  beforeEach(() => {
    cy.visit("http://localhost:5173")
  })

  // testes
  it("Fluxo completo de adicao de tarefa", () => {

    createTask("Task 1", "Summary 1")
    cy.get(".task").should("have.length", 1)
  })

  it("Validacao do menu abrindo e fechando", () => {

    cy.get('[data-cy="start-add-task-button"]').click()
    cy.get(".modal").should("exist")
    cy.get('[type="button"]').click()
    cy.get(".modal").should("not.exist")
  })

  it("Adicionar uma tarefa com categoria urgente", () => {

    createTask("Task 1", "Sumarry 1", "urgent")
    cy.get(".task").should("have.length", 1)
    cy.get(".task-category").should("contain", "🚨")
  })

  it("Validar campos do formulario e mensagem de erro", () => {

    createTask("Task 1")
    cy.get(".error-message").contains("Please provide values for task title, summary and category!")
    cy.get('[type="button"]').click()
    cy.get(".task").should("not.exist")
  })

  it("Adicionar duas ou mais tarefas", () => {

    createTask("Task 1", "Summary 1")
    cy.get(".task").should("have.length", 1)

    createTask("Task 2", "Summary 2")
    cy.get(".task").should("have.length", 2)
  })

  it('Filtrar duas ou mais tarefas', () => {

    createTask("Task 1", "Summary 1", "urgent")
    cy.get(".task").should("have.length", 1)
    
    createTask("Task 1", "Summary 1", "low")
    cy.get(".task").should("have.length", 2)

    cy.get('#filter').select("low")
    cy.get(".task").should("have.length", 1)

    cy.get('#filter').select("urgent")
    cy.get(".task").should("have.length", 1)

    cy.get('#filter').select("all")
    cy.get(".task").should("have.length", 2)

    cy.get('#filter').select("moderate")
    cy.get('.task').should("not.exist")
  })
})