import AuthApi from "../API/02_API";
import Taches from "../API/03_API";

const authApi = new AuthApi();
const taches = new Taches();

describe('Taches API test suite', () => {

  let token;

  beforeEach(() => {
    return authApi.tryAuth('test@test.com', 'Test@1234')
      .then(response => {
        expect(response.status).to.eq(200);
        token = response.body.access_token;
      });
  });

// TEST 1: Création de tache +++++++++++++++++

  it("Création de tache", () => {

    taches.createTask(token, "Tache1").then(response => {

      // verify creation success
      expect(response.status).to.eq(201);

      // verify response body
      expect(response.body).to.have.property('item', 'Tache1');
      expect(response.body).to.have.property('isCompleted', false);
      expect(response.body).to.have.property('_id');

    });

  });

// TEST 2: Modification de tache +++++++++++++++++

  it("Modification de tache", () => {

    let taskId;

    // Création

    taches.createTask(token, "Tache à mettre à jour")
      .then(response => {
        taskId = response.body._id;

        // Modification
        return taches.updateTask(token, taskId, {
          item: "Updated task",
          isCompleted: true
        });
      })
      .then(response => {

        //  verifier modification
        expect(response.status).to.eq(200);

        //  confirmation de mofification
        expect(response.body.item).to.eq("Updated task");
        expect(response.body.isCompleted).to.eq(true);

      });

  });

// TEST 3: Suppression de tache +++++++++++++++++

  it("should delete a task", () => {

    let taskId;

    // création
    taches.createTask(token, "Task to delete")
      .then(response => {
        taskId = response.body._id;

    // suppression
        return taches.deleteTask(token, taskId);
      })
      .then(response => {

    // confirmer la suppression
        expect(response.status).to.eq(200);

      });

  });

});