const express = require("express");
const router = express.Router();
const { isAuthenticatedUser } = require("../Middleware/auth");
const {
  createTeamTask,
  changeTaskStatus,
  uploadUserTaskFile,
  getCompletedTasksByTeam,
  getCompletedTasksPerMonth,
  getTasksCompletedPerMember,
  getCompletedTasksPerMember,
  getPendingTasksPerMember,
  getUserTasksPerSociety,
  getSocietyTasks,
  CreateVPTask
} = require("../Controllers/TaskController");
const {
  updateTeamTask,
  getAllTeamTasks,
  getUserTasks,
} = require("../Controllers/TaskController");
const { uploadFileToCloudinary } = require("../Middleware/cloudinary");

router
  .route("/createTask/:teamId/:userId")
  .post(isAuthenticatedUser("admin"), uploadFileToCloudinary("userTasks","SocietyTasks",false), createTeamTask);

router
  .route("/updateTask/:taskId")
  .put(isAuthenticatedUser("admin"), uploadFileToCloudinary("userTasks","SocietyTasks",false),updateTeamTask);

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
  
  router
  .route("/uploadAttachments/:taskId")
  .put(isAuthenticatedUser("admin"),uploadFileToCloudinary("userTasks","SocietyTasks",false) ,uploadUserTaskFile);
  
  router.get("/get-tasks/completed/:societyId", getCompletedTasksByTeam);

  router.get("/get-Month-tasks/completed/:societyId", getCompletedTasksPerMonth);

  router.get("/get-tasks-per-Member/completed/:societyId", getCompletedTasksPerMember);

  router.get("/get-tasks-per-Member/pending/:societyId", getPendingTasksPerMember);

  router.get("/:societyId", isAuthenticatedUser(["admin","vice-president"]), getSocietyTasks);

  router.post("/VPTask/:userId", isAuthenticatedUser("admin"), CreateVPTask);

  router.get("/get-usertasks-per-Society",  isAuthenticatedUser("user"),getUserTasksPerSociety);

module.exports = router;
