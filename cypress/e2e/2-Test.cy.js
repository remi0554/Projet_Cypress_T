import AuthApi from "../API/02_API";
import Taches from "../API/03_API";

const authApi = new AuthApi();
const taches = new Taches();

describe('Taches API test suite', () => {

  let token;
  let taskId;

  beforeEach(() => {
    return authApi.tryAuth('test@test.com', 'Test@1234')
      .then(response => {
        expect(response.status).to.eq(200);
        token = response.body.access_token;
      });
  });

  it("Operations _Create, Update, Delete_", () => {

// Création tache
    taches.createTask(token, "Test task").then(response => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('item', 'Test task');
      expect(response.body).to.have.property('isCompleted', false);

      taskId = response.body._id;

// Modification tache
      return taches.updateTask(token, taskId, {
        item: "Updated task",
        isCompleted: true
      });
    })
    .then(response => {
      expect(response.status).to.eq(200);
      expect(response.body.item).to.eq("Updated task");
      expect(response.body.isCompleted).to.eq(true);

// Suppression tache
      return taches.deleteTask(token, taskId);
    })
    .then(response => {
      expect(response.status).to.eq(200);
    });

  });

});