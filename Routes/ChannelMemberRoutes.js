const express=require("express");
const router=express.Router();
const { isAuthenticatedUser } = require("../Middleware/auth");
const { joinChannel, leaveChannel, getChannelMembers, getuserStatusInChannel, RemoveMemberfromChannel } = require("../Controllers/ChannelMemberController");

router.route("/join").post(isAuthenticatedUser("user"), joinChannel);

router.route("/leave").delete(isAuthenticatedUser("user"), leaveChannel);

router.route("/removeMember").delete(isAuthenticatedUser(["admin","lead"]), RemoveMemberfromChannel);

router.route("/:channelId").get(isAuthenticatedUser("user"), getChannelMembers);

router.route("/:channelId/:userId").get(isAuthenticatedUser("user"), getuserStatusInChannel);

module.exports = router;