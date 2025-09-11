const Message = require("../Model/MessageModel");
const catchAsyncError = require("../Middleware/catchAsyncErrors");
const mongoose = require("mongoose");
const { getSocket } = require("../socket");
const { sendNotificationToUsers } = require("../utiles/notification");
const ChannelMember = require("../Model/ChannelMemberModel");
const Channel = require("../Model/ChannelModel");

const ErrorResponse = require("../utiles/Errorhandler");
// Helper function to determine file type
const determineFileType = (file) => {
  // First check if type is already provided
  if (file.type) return file.type;

  // Fallback to checking filename extension
  const filename = file.originalname || file.name || "";
  const extension = filename.split(".").pop().toLowerCase();

  switch (extension) {
    case "mp3":
      return "audio/mpeg";
    case "wav":
      return "audio/wav";
    case "ogg":
      return "audio/ogg";
    case "webm":
      return "audio/webm";
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "png":
      return "image/png";
    case "gif":
      return "image/gif";
    case "pdf":
      return "application/pdf";
    default:
      return "application/octet-stream";
  }
};

exports.sendMessage = catchAsyncError(async (req, res, next) => {
  const { text } = req.body;
  const { channelId } = req.params;
  const userId = req.user._id;
  const session = await mongoose.startSession();

  const channel = await Channel.findById(channelId);
  if (!channel) {
    return next(new ErrorResponse("Channel not found", 404));
  }
  const member = await ChannelMember.findOne({
    channelId,
    userId,
  });
  if (!member) {
    return next(new ErrorResponse("You are not a member of this channel", 403));
  }
  try {
    session.startTransaction();

    // Process attachments with proper type detection
    let attachments = [];

    if (req.filesUploaded?.attachments) {
      // From cloudinary middleware
      attachments = req.filesUploaded.attachments.map((file) => ({
        public_id: file.public_id,
        url: file.url,
        name: file.originalname || file.name || "file",
        type: determineFileType(file),
      }));
    } else if (req.files?.attachments) {
      // Fallback for local testing
      console.warn("Using raw files instead of cloudinary uploads");
      attachments = req.files.attachments.map((file) => ({
        public_id: `temp-${Date.now()}`,
        url: URL.createObjectURL(file),
        name: file.originalname || file.name || "file",
        type: file.mimetype || determineFileType(file),
      }));
    }

    const newMessage = await Message.create(
      [
        {
          channelId,
          text: text || "",
          userId: req.user._id,
          dateOfCreation: Date.now(),
          attachments,
        },
      ],
      { session }
    );

    const populatedMessage = await Message.findById(newMessage[0]._id)
      .populate("userId", "name email avatar university")
      .session(session);

    // Emit socket event with complete message data
    const io = getSocket();
    io.to(channelId.toString()).emit("newMessage", {
      channelId,
      message: populatedMessage,
    });

    await session.commitTransaction();

    // Notification logic
    const channelMembers = await ChannelMember.find({ channelId });
    const notifyUserIds = channelMembers
      .map((m) => m.userId.toString())
      .filter((uid) => uid !== req.user._id.toString());

    if (notifyUserIds.length > 0) {
      const channel = await Channel.findById(channelId);
      const societyId = channel ? channel.societyId : null;

      await sendNotificationToUsers({
        userIds: notifyUserIds,
        societyId,
        type: "message",
        title: "New Message",
        message: `You have a new message in a channel you are part of!`,
        data: {
          channelId,
          messageId: populatedMessage._id,
          hasAudio: attachments.some((a) => a.type.includes("audio")),
        },
      });
    }

    res.status(200).json({
      success: true,
      data: populatedMessage,
      message: "Message sent successfully!",
    });
  } catch (error) {
    await session.abortTransaction();
    console.error("Error in sendMessage:", error);
    next(error);
  } finally {
    session.endSession();
  }
});

exports.getMessages = catchAsyncError(async (req, res, next) => {
  const { channelId } = req.params;
  const messages = await Message.find({ channelId })
    .populate({
      path: "userId",
      select: "name email avatar university",
    })
    .sort({ createdAt: 1 }); // Ensure chronological order

  // Ensure all attachments have type information
  const enhancedMessages = messages.map((message) => ({
    ...message.toObject(),
    attachments: message.attachments.map((attachment) => ({
      ...attachment.toObject(),
      type: attachment.type || determineFileType(attachment),
    })),
  }));

  res.status(200).json({
    success: true,
    data: enhancedMessages,
    message: "All messages fetched successfully!",
  });
});

const withTransaction = require("../utiles/withTransaction");
exports.deleteMessage = catchAsyncError(async (req, res, next) => {
  await withTransaction(async (session) => {
    const { messageId } = req.params;
    const message = await Message.findById(messageId).session(session);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    const io = getSocket();
    io.to(message.channelId.toString()).emit("messageDeleted", { messageId });

    await Message.deleteOne({ _id: messageId }).session(session);

    res.status(200).json({
      success: true,
      message: "Message deleted successfully",
    });
  });
});

exports.updateMessage = catchAsyncError(async (req, res, next) => {
  const { messageId } = req.params;
  const message = await Message.findById(messageId);

  if (!message) {
    return res.status(404).json({
      success: false,
      message: "Message not found",
    });
  }

  message.text = req.body.text || message.text;

  // Handle attachments update with type information
  if (req.filesUploaded?.attachments) {
    message.attachments = req.filesUploaded.attachments.map((file) => ({
      public_id: file.public_id,
      url: file.url,
      name: file.originalname || file.name || "file",
      type: determineFileType(file),
    }));
  }

  await withTransaction(async (session) => {
    const { messageId } = req.params;
    const message = await Message.findById(messageId).session(session);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    message.text = req.body.text || message.text;

    // Handle attachments update with type information
    if (req.filesUploaded?.attachments) {
      message.attachments = req.filesUploaded.attachments.map((file) => ({
        public_id: file.public_id,
        url: file.url,
        name: file.originalname || file.name || "file",
        type: determineFileType(file),
      }));
    }

    await message.save({ session });

    // Emit updated message with complete data
    const io = getSocket();
    io.to(message.channelId.toString()).emit("messageUpdated", {
      message: {
        ...message.toObject(),
        attachments: message.attachments.map((attachment) => ({
          ...attachment.toObject(),
          type: attachment.type || determineFileType(attachment),
        })),
      },
    });

    res.status(200).json({
      success: true,
      message: "Message updated successfully",
      updatedMessage: message,
    });
  });

  // Emit updated message with complete data
  const io = getSocket();
  io.to(message.channelId.toString()).emit("messageUpdated", {
    message: {
      ...message.toObject(),
      attachments: message.attachments.map((attachment) => ({
        ...attachment.toObject(),
        type: attachment.type || determineFileType(attachment),
      })),
    },
  });

  res.status(200).json({
    success: true,
    data: message,
    message: "Message updated successfully",
  });
});
