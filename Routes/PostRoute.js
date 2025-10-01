const express = require("express");
const router = express.Router();
const {
  createPost,
  getSocietyPosts,
  toggleLike,
  deletePost,
  addComment,
  deleteComment,
  sharePost,
  getSinglePost,
} = require("../Controllers/PostController");
const { isAuthenticatedUser } = require("../Middleware/auth");
const { uploadFileToCloudinary } = require("../Middleware/cloudinary");

// Create a post (with pictures and threads)
router.post(
  "/",
  isAuthenticatedUser(["admin", "lead"]),
  uploadFileToCloudinary("pictures", "post_pictures", true),
  uploadFileToCloudinary("threads", "post_threads", true),
  createPost
);

// Get all posts for a society
router.get(
  "/society/:societyId",
  isAuthenticatedUser(["admin", "lead"]),
  getSocietyPosts
);

// Like/unlike a post
router.patch(
  "/:postId/like",
  isAuthenticatedUser(["admin", "lead"]),
  toggleLike
);

// Delete a post
router.delete(
  "/:postId",
  isAuthenticatedUser(["admin", "lead"]),
  deletePost
);

// Add a comment
router.post(
  "/:postId/comment",
  isAuthenticatedUser(["admin", "lead"]),
  addComment
);

// Delete a comment
router.delete(
  "/:postId/comment/:commentId",
  isAuthenticatedUser(["admin", "lead"]),
  deleteComment
);

// Share a post
router.post(
  "/:postId/share",
  isAuthenticatedUser(["admin", "lead"]),
  sharePost
);

router.get("/:postId", isAuthenticatedUser(), getSinglePost);

module.exports = router;
