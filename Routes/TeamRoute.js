const express = require("express");
const router = express.Router();
const { isAuthenticatedUser } = require("../Middleware/auth");
const { uploadFileToCloudinary } = require("../Middleware/cloudinary");
const {
  deleteTeam,
  getAllTeams,
  getTeamById,
  getAllTeamMembers,
  createTeamMember,
  deleteTeamMember,
  createTeam,
  updateTeam,
  getUserConnectedTeams,
} = require("../Controllers/TeamController");

router
  .route("/createTeam/:societyId")
  .post(
    isAuthenticatedUser("admin"),
    uploadFileToCloudinary("picture", "teams", false),
    createTeam
  );

router
  .route("/updateTeam/:teamId")
  .put(
    isAuthenticatedUser("admin"),
    uploadFileToCloudinary("picture", "teams", false),
    updateTeam
  );
router
  .route("/deleteTeam/:teamId")
  .delete(isAuthenticatedUser("admin"), deleteTeam);
router
  .route("/getAllTeams/:societyId")
  .get(isAuthenticatedUser("admin"), getAllTeams);
router
  .route("/getTeamById/:teamId")
  .get(isAuthenticatedUser("admin"), getTeamById);
router
  .route("/getMembersOfTeam/:teamId")
  .get(isAuthenticatedUser("admin"), getAllTeamMembers);
router
  .route("/addMemberToTeam/:teamId/:userId")
  .post(isAuthenticatedUser("admin"), createTeamMember);
router
  .route("/removeMemberFromTeam/:teamId/:userId")
  .delete(isAuthenticatedUser("admin"), deleteTeamMember);
router
  .route("/get-User-Connected-teams/:userId")
  .get(isAuthenticatedUser("user"), getUserConnectedTeams);


module.exports = router;
