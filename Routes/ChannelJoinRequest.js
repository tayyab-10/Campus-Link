// routes/channelRoutes.js
const express = require("express");
const router = express.Router();
const { sendChannelJoinRequest, getChannelJoinRequests, approveJoinRequest, rejectJoinRequest } = require("../Controllers/ChannelJointRequest");
const { isAuthenticatedUser } = require("../Middleware/auth");


router.post("/:channelId", isAuthenticatedUser("user"), sendChannelJoinRequest);

router.get("/:channelId", isAuthenticatedUser("user"), getChannelJoinRequests);

router.put("/:requestId", isAuthenticatedUser("user"),approveJoinRequest);

router.delete("/requestId",isAuthenticatedUser("user"),rejectJoinRequest)


module.exports = router;
