const express = require("express");
const { createSocietyRequest, getAllPendingRequests, approveSocietyRequest, rejectSocietyRequest, deleteSocietyRequest } = require("../Controllers/SocietyRequestController");
const { isAuthenticatedUser } = require("../Middleware/auth");
const { uploadFileToCloudinary } = require("../Middleware/cloudinary");
const router = express.Router();

router.route("/createSocietyRequest").post(
  uploadFileToCloudinary("societybanner", "society_banners", false, true),
  uploadFileToCloudinary("presidentialProof", "presidentialProof", false, true),
    isAuthenticatedUser("user"),
    createSocietyRequest
  );
  

router.route("/getAllRequests").get(isAuthenticatedUser("creator"),getAllPendingRequests);

router.route("/approveSocietyRequset/:id").patch(isAuthenticatedUser("creator"),approveSocietyRequest);

router.route("/rejectSocietyRequset/:id").delete(isAuthenticatedUser("creator"),rejectSocietyRequest);

router.route("/deleteSocietyRequest/:id").delete(isAuthenticatedUser("creator"),deleteSocietyRequest);

module.exports = router;