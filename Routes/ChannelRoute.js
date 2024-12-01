const express = require("express");
const router = express.Router();
const {
  createChannel,
  getAllChannels,
  getChannel,
} = require("../Controllers/ChannelController");
const { isAuthenticatedUser } = require("../Middleware/auth");

router.route("/createChannel/:societyId")
  .post(isAuthenticatedUser("user"), createChannel);
router
  .route("/getAllChannels/:societyId")
  .get(isAuthenticatedUser("user"), getAllChannels);
router
  .route("/getChannel/:channelId")
  .get(isAuthenticatedUser("user"), getChannel);

  module.exports = router;