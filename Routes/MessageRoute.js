const express = require("express");
const {
  sendMessage,
  getMessages,
  deleteMessage,
  updateMessage,
} = require("../Controllers/MessageController");

const { uploadFileToCloudinary } = require("../Middleware/cloudinary");
const { isAuthenticatedUser} = require("../Middleware/auth");
const router = express.Router();

router
  .route("/sendMessage/:channelId")
  .post(
    isAuthenticatedUser("user"),
    uploadFileToCloudinary("attachments", "attachments", true),
    sendMessage
  );
router.route("/getMessages/:channelId").get(getMessages);
router
  .route("/updateMessage/:messageId")
  .patch(
    isAuthenticatedUser("user"),
    uploadFileToCloudinary("attachments", "attachments", true),
    updateMessage
  );
router
  .route("/deleteMessage/:messageId")
  .delete(isAuthenticatedUser("user"), deleteMessage);

module.exports = router;
