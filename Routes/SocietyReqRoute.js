const express = require("express");
const { createSocietyRequest, getAllPendingRequests, approveSocietyRequest, rejectSocietyRequest } = require("../Controllers/SocietyRequestController");
const { isAuthenticatedUser } = require("../Middleware/auth");
const { uploadFileToCloudinary } = require("../Middleware/cloudinary");
const router = express.Router();

router.route("/createSocietyRequest").post(
    uploadFileToCloudinary("societybanner", "society_banners", false, true),
  uploadFileToCloudinary("universityCard", "university_cards", false, true),
    createSocietyRequest
  );
  

router.route("/getAllRequests").post(isAuthenticatedUser("admin"),getAllPendingRequests);

router.route("/approveSocietyRequset").post(isAuthenticatedUser("admin"),approveSocietyRequest);

router.route("/rejectSocietyRequset").post(isAuthenticatedUser("admin"),rejectSocietyRequest);

module.exports = router;