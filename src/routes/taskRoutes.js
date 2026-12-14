const express = require("express");
const controller = require("../controllers/taskController");
const validateTaskBody = require("../middleware/validateTask");

const router = express.Router();

router.route("/")
  .post(validateTaskBody(), controller.createTask)
  .get(controller.getTasks);

router.route("/:id")
  .get(controller.getTaskById)
  .put(validateTaskBody(), controller.updateTask)
  .patch(validateTaskBody({ partial: true }), controller.updateTask)
  .delete(controller.deleteTask);

module.exports = router;
