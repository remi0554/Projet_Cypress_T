class Taches {

  createTask(token, item = "Nouvelle tâche") {
    return cy.api({
      method: 'POST',
      url: 'https://qacart-todo.herokuapp.com/api/v1/tasks',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: {
        item,
        isCompleted: false
      }
    });
  }

  updateTask(token, taskId, data) {
    return cy.api({
      method: 'PUT',
      url: `https://qacart-todo.herokuapp.com/api/v1/tasks/${taskId}`,
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: data
    });
  }

  deleteTask(token, taskId) {
    return cy.api({
      method: 'DELETE',
      url: `https://qacart-todo.herokuapp.com/api/v1/tasks/${taskId}`,
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  }
}

export default Taches;