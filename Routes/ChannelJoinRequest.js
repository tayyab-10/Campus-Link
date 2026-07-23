// routes/channelRoutes.js
const express = require("express");
const router = express.Router();
const { sendChannelJoinRequest, getChannelJoinRequests, approveJoinRequest, rejectJoinRequest } = require("../Controllers/ChannelJointRequest");
const { isAuthenticatedUser } = require("../Middleware/auth");


router.post("/:channelId", isAuthenticatedUser("user"), sendChannelJoinRequest);

router.get("/:channelId", isAuthenticatedUser(["lead","admin"]), getChannelJoinRequests);

router.put("/:requestId", isAuthenticatedUser(["lead","admin"]),approveJoinRequest);

router.delete("/:requestId",isAuthenticatedUser(["lead","admin"]),rejectJoinRequest)


module.exports = router;
