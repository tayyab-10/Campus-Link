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
    isAuthenticatedUser("admin"),
    uploadFileToCloudinary("attachment", "attachments", true),
    sendMessage
  );
router.route("/getMessages/:channelId").get(getMessages);
router
  .route("/updateMessage/:messageId")
  .patch(
    isAuthenticatedUser("admin"),
    uploadFileToCloudinary("attachment", "attachments", true),
    updateMessage
  );
router
  .route("/deleteMessage/:messageId")
  .delete(isAuthenticatedUser("admin"), deleteMessage);

module.exports = router;
