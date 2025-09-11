const express=require("express");
const router=express.Router();
const { isAuthenticatedUser } = require("../Middleware/auth");
const { joinChannel, leaveChannel, getChannelMembers, getuserStatusInChannel } = require("../Controllers/ChannelMemberController");

router.route("/join").post(isAuthenticatedUser("user"), joinChannel);

router.route("/leave").delete(isAuthenticatedUser("user"), leaveChannel);

router.route("/").delete(isAuthenticatedUser("user"), getChannelMembers);

router.route("/:channelId/:userId").get(isAuthenticatedUser("user"), getuserStatusInChannel);

module.exports = router;