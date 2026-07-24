const Post = require("../Model/PostModel");
const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const ErrorHandler = require("../utiles/Errorhandler");
const Notification = require("../Model/NotificationModel");
const { getSocket } = require("../socket");
const User = require("../Model/userModel");
const SocietyMember = require("../Model/SocietyMember");

// Helper: Only allow admin or lead
async function checkRole(user, societyId) {
  if (!user || !societyId) return false;
  const member = await SocietyMember.findOne({ userId: user._id, societyId });
  return member && (member.role === "admin" || member.role === "lead" || member.role === "president" || member.role === "vice-president");
}
// Helper to notify all users of a society
async function notifySocietyUsers(societyId, notification) {
  const members = await SocietyMember.find({ societyId });
  const userIds = members.map(m => m.userId);
  const notifications = userIds.map(userId => ({ ...notification, userId, societyId }));
  await Notification.insertMany(notifications);
}

// Helper to notify all leads and admins of a society
async function notifyLeadsAndAdmins(societyId, notification) {
  const members = await SocietyMember.find({ societyId, role: { $in: ["lead", "admin"] } });
  const userIds = members.map(m => m.userId);
  const notifications = userIds.map(userId => ({ ...notification, userId, societyId }));
  await Notification.insertMany(notifications);
}

// Create a new post
exports.createPost = catchAsyncErrors(async (req, res, next) => {

  const { societyId, content } = req.body;
  const userId = req.user._id;

  if (!checkRole(req.user, societyId)) {
    return next(new ErrorHandler("Not authorized", 403));
  }

  const pictures = [];
  const threads = [];

  if (req.filesUploaded && req.filesUploaded.pictures) {
    const files = Array.isArray(req.filesUploaded.pictures)
      ? req.filesUploaded.pictures
      : [req.filesUploaded.pictures];
    files.forEach(file => {
      pictures.push({ public_id: file.public_id, url: file.url });
    });
  }
  if (req.filesUploaded && req.filesUploaded.threads) {
    const files = Array.isArray(req.filesUploaded.threads)
      ? req.filesUploaded.threads
      : [req.filesUploaded.threads];
    files.forEach(file => {
      threads.push({ public_id: file.public_id, url: file.url });
    });
  }

  const post = await Post.create({
    societyId,
    userId,
    content,
    pictures,
    threads,
  });

  // Notify all users of the society
  await notifySocietyUsers(societyId, {
    type: "event",
    title: "New Post in Society",
    message: `${req.user.name} posted: ${content.substring(0, 50)}...`,
    data: { postId: post._id },
  });

  res.status(201).json({
    success: true,
    post,
    message: "Post created successfully",
  });
});

// Get all posts for a society
exports.getSocietyPosts = catchAsyncErrors(async (req, res, next) => {
  const { societyId } = req.params;
  const posts = await Post.find({ societyId })
    .populate("userId", "name email avatar role")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    posts,
  });
});

// Like or unlike a post
exports.toggleLike = catchAsyncErrors(async (req, res, next) => {
 
  const { postId } = req.params;
  const userId = req.user._id;
  const userName = req.user.name;
  const userAvatar = req.user.avatar;

  const post = await Post.findById(postId);
  if (!post) return next(new ErrorHandler("Post not found", 404));

  // Check if already liked
  const likeIndex = post.likes.findIndex(like => like.user.toString() === userId.toString());
  let action = "";
  if (likeIndex === -1) {
    post.likes.push({ user: userId, userName, userAvatar });
    action = "liked";
  } else {
    post.likes.splice(likeIndex, 1);
    action = "unliked";
  }
  await post.save();

  // Notify leads and admins only on like
  if (action === "liked") {
    await notifyLeadsAndAdmins(post.societyId, {
      type: "like",
      title: "New Like on Post",
      message: `${userName} liked a post`,
      data: { postId: post._id },
    });
  }

  // Emit socket event for real-time update
  try {
    const io = getSocket();
    io.emit("postLikeUpdate", { postId, likes: post.likes });
  } catch (err) {
    // Socket not initialized, ignore
  }
  res.status(200).json({
    success: true,
    likes: post.likes,
    message: likeIndex === -1 ? "Liked" : "Unliked",
  });
});

// Delete a post
exports.deletePost = catchAsyncErrors(async (req, res, next) => {
  const { postId } = req.params;
  const userId = req.user._id;
  const post = await Post.findById(postId);

  if (!post) return next(new ErrorHandler("Post not found", 404));
  if (!(await checkRole(req.user, post.societyId))) {
    return next(new ErrorHandler("Not authorized", 403));
  }

  // Check if user is post owner or admin in society
  const member = await SocietyMember.findOne({ userId: userId, societyId: post.societyId });
  const isAdmin = member && (member.role === "admin" || member.role === "president");
  if (post.userId.toString() !== userId.toString() && !isAdmin) {
    return next(new ErrorHandler("Not authorized", 403));
  }

  await post.deleteOne();

  res.status(200).json({
    success: true,
    message: "Post deleted successfully",
  });
});

// Add a comment to a post
exports.addComment = catchAsyncErrors(async (req, res, next) => {

  const { postId } = req.params;
  const { text } = req.body;
  const userId = req.user._id;
  const userName = req.user.name;
  const userAvatar = req.user.avatar;

  const post = await Post.findById(postId);
  if (!post) return next(new ErrorHandler("Post not found", 404));

  post.comments.push({ user: userId, userName, userAvatar, text });
  await post.save();

  // Notify leads and admins
  await notifyLeadsAndAdmins(post.societyId, {
    type: "comment",
    title: "New Comment on Post",
    message: `${userName} commented: ${text.substring(0, 50)}...`,
    data: { postId: post._id },
  });

  // Emit socket event for real-time update
  try {
    const io = getSocket();
    io.emit("postCommentUpdate", { postId, comments: post.comments });
  } catch (err) {
    // Socket not initialized, ignore
  }
  res.status(200).json({
    success: true,
    comments: post.comments,
    message: "Comment added successfully",
  });
});

// Delete a comment from a post
exports.deleteComment = catchAsyncErrors(async (req, res, next) => {

  const { postId, commentId } = req.params;
  const userId = req.user._id;

  const post = await Post.findById(postId);
  if (!post) return next(new ErrorHandler("Post not found", 404));

  // Find the comment index
  const commentIndex = post.comments.findIndex(c => c._id.toString() === commentId);
  if (commentIndex === -1) return next(new ErrorHandler("Comment not found", 404));
  const comment = post.comments[commentIndex];
  // Check if user is comment owner or admin in society
  const member = await SocietyMember.findOne({ userId: userId, societyId: post.societyId });
  const isAdmin = member && (member.role === "admin" || member.role === "president");
  if (comment.user.toString() !== userId.toString() && !isAdmin) {
    return next(new ErrorHandler("Not authorized", 403));
  }

  post.comments.splice(commentIndex, 1);
  await post.save();

  res.status(200).json({
    success: true,
    message: "Comment deleted successfully",
  });
});

// Share a post
exports.sharePost = catchAsyncErrors(async (req, res, next) => {

  const { postId } = req.params;
  const userId = req.user._id;

  const post = await Post.findById(postId);
  if (!post) return next(new ErrorHandler("Post not found", 404));

  post.shares.push({ user: userId });
  await post.save();

  // Notify leads and admins
  await notifyLeadsAndAdmins(post.societyId, {
    type: "share",
    title: "New Share on Post",
    message: `${req.user.name} shared a post`,
    data: { postId: post._id },
  });

  res.status(200).json({
    success: true,
    shares: post.shares,
    message: "Post shared successfully",
  });
});


exports.getSinglePost = catchAsyncErrors(async (req, res, next) => {
  const { postId } = req.params;

  if (!postId) {
    return res.status(400).json({ success: false, message: "Post ID is required" });
  }

  const post = await Post.findById(postId)
    .populate("userId", "name email avatar university")
    .lean();

  if (!post) {
    return res.status(404).json({ success: false, message: "Post not found" });
  }

  res.status(200).json({
    success: true,
    post,
    message: "Post fetched successfully",
  });
});