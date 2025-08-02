// routes/channelRoutes.js
const express = require("express");
const router = express.Router();
const { sendChannelJoinRequest } = require("../Controllers/ChannelJointRequest");
const { isAuthenticatedUser } = require("../Middleware/auth");


router.post("/:channelId", isAuthenticatedUser("user"), sendChannelJoinRequest);

module.exports = router;
