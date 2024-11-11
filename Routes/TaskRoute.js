const express = require("express");
const router = express.Router();
const { isAuthenticatedUser } = require("../Middleware/auth");
const {
  createTeamTask,
  changeTaskStatus,
} = require("../Controllers/TaskController");
const {
  updateTeamTask,
  getAllTeamTasks,
  getUserTasks,
} = require("../Controllers/TaskController");

router
  .route("/createTask/:teamId/:userId")
  .post(isAuthenticatedUser("admin"), createTeamTask);

router
  .route("/updateTask/:taskId")
  .put(isAuthenticatedUser("admin"), updateTeamTask);

router
  .route("/getTasks/:teamId")
  .get(isAuthenticatedUser("admin"), getAllTeamTasks);

router
  .route("/getTasks/:teamId/:status")
  .get(isAuthenticatedUser("admin"), getAllTeamTasks);

router
  .route("/getUserTasks/:userId")
  .get(isAuthenticatedUser("admin"), getUserTasks);

router
  .route("/getUserTasks/:userId/status")
  .post(isAuthenticatedUser("admin"), getUserTasks);

router
  .route("/changeTaskStatus/:taskId")
  .put(isAuthenticatedUser("admin"), changeTaskStatus);

module.exports = router;
