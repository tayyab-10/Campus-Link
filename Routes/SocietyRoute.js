const express = require("express");
const router = express.Router();
const {
  createSociety,
  updateSociety,
  deleteSociety,
  addMemberToSociety,
  removeMemberFromSociety,
  getAllSocieties,
  getSocietyById,
  getMembersOfSociety,
  getSocietyByformId,
  getSocietiesOfUser,
  getSocietyByUserId,
  getAllSocietiesAdmin,
  addMemberByEmail,
} = require("../Controllers/SocietyController");
const { isAuthenticatedUser } = require("../Middleware/auth");
const { uploadFileToCloudinary } = require("../Middleware/cloudinary");

router
  .route("/createSociety")
  .post(
    isAuthenticatedUser("admin"),
    uploadFileToCloudinary("picture", "societies", false),
    createSociety
  );
router
  .route("/updateSociety/:societyId")
  .patch(
    isAuthenticatedUser("admin"),
    uploadFileToCloudinary("picture", "societies", false),
    updateSociety
  );
router
  .route("/deleteSociety/:societyId")
  .delete(isAuthenticatedUser("admin"), deleteSociety);
router
  .route("/getAllSocieties")
  .post(isAuthenticatedUser("user"), getAllSocieties);

router
  .route("/getAllSocietiesAdmin")
  .get(isAuthenticatedUser("admin"), getAllSocietiesAdmin);

router
  .route("/getSocietyById/:societyId")
  .get(isAuthenticatedUser("admin"), getSocietyById);
  router
  .route("/getSociety/:userId")
  .get(isAuthenticatedUser("admin"), getSocietyByUserId);
router.route("/getSocietyByformId/:formId").get(getSocietyByformId);
router
  .route("/getMembersOfSociety/:societyId")
  .get(isAuthenticatedUser("admin"), getMembersOfSociety);
router
  .route("/getUserSocieties/:userId")
  .get(isAuthenticatedUser("user"), getSocietiesOfUser);
router
  .route("/addMemberToSociety/:societyId/:userId")
  .post(isAuthenticatedUser("admin"), addMemberToSociety);

router.post("/addMember", isAuthenticatedUser(["admin","vice-president"]), addMemberByEmail);

router
  .route("/removeMemberFromSociety/:societyId/:userId")
  .delete(isAuthenticatedUser("admin"), removeMemberFromSociety);

module.exports = router;
