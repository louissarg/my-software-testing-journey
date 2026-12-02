describe("Debugging Lesson", () => {
  it("learns to debug like a pro", () => {
    cy.log("STEP 1: going to the todo app");
    cy.visit("https://example.cypress.io/todo");

    cy.log("STEP 2: checking the title is there");
    cy.contains("todo").should("exist");

    cy.log("STEP 3: Checking a todo item");
    cy.get(".todo-list li").first().should("contain", "Pay electric bill");

    cy.log("Step 4: Testing timeout - waiting longer");
    cy.get(".todo-list", { timeout: 10000 }).should("be visible");

    cy.log("STEP 5: ALL done! I debugged it!");
  });
});
