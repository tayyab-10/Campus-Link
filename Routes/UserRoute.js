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
} = require("../Controllers/userController");
const { uploadFileToCloudinary } = require("../Middleware/cloudinary");
const { isAuthenticatedUser } = require("../Middleware/auth");
const authLimiter  = require("../Middleware/authLimiter");

const router = express.Router();

router
  .route("/register")
  .post(
    uploadFileToCloudinary("avatar", "avatars", false),
    uploadFileToCloudinary("universityIdCard", "idCards", false, true),
    registerUser
  );

router.route("/signInUsingGoogle").patch( uploadFileToCloudinary("universityIdCard", "idCards", false, false),signInUsingGoogle);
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

module.exports = router;
