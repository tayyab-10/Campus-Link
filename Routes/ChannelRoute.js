const express = require("express");
const router = express.Router();
const {
  createChannel,
  getAllChannels,
  getChannel,
  getUserChannels,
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

router.get("/get-user-Channel/:userId", isAuthenticatedUser("user"), getUserChannels);

module.exports = router;