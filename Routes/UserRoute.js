const express = require("express");
const {
  registerUser,
  loginuser,
  logout,
  forgotPassword,
  resetPassword,
  signInUsingGoogle,
  getAllUsers,
  GetUserDetails,
  updateUser,
  getNotificationPreference,
  updateNotificationPreference,
  contactSupport,
  updateUserUniversity,
} = require("../Controllers/userController");
const { uploadFileToCloudinary } = require("../Middleware/cloudinary");
const { isAuthenticatedUser } = require("../Middleware/auth");
const authLimiter  = require("../Middleware/authLimiter");

const router = express.Router();

router
  .route("/register")
  .post(
    uploadFileToCloudinary("avatar", "avatars", false),
    registerUser
  );

router.route("/signInUsingGoogle").patch(signInUsingGoogle);
router
  .route("/updateUser")
  .patch(
    isAuthenticatedUser("user"),
    uploadFileToCloudinary("avatar", "avatars", false),
    updateUser
  );
router.route("/login").post(authLimiter,loginuser);
router.route("/logout").get(logout);
router.route("/userdetail").get(isAuthenticatedUser("user"), GetUserDetails);
router.route("/fetchUsers").get(getAllUsers);
router.route("/password/forgot").post(forgotPassword);
router.route("/password/reset/:token").put(resetPassword);

router.route("/updateUniversity").patch(isAuthenticatedUser("user"), updateUserUniversity);

// Get current preference
router.get('/notifications', isAuthenticatedUser("user"), getNotificationPreference);

// Update preference
router.patch('/notifications', isAuthenticatedUser("user"),updateNotificationPreference);

router.route("/contactSupport").post(contactSupport);

module.exports = router;
