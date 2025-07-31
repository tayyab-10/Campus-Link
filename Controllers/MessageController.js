const Message = require("../Model/MessageModel");
const catchAsyncError = require("../Middleware/catchAsyncErrors");
const mongoose = require("mongoose");
const { getSocket } = require("../socket");
const { sendNotificationToUsers } = require("../utiles/notification");
const ChannelMember = require("../Model/ChannelMemberModel");
exports.sendMessage = catchAsyncError(async (req, res, next) => {
  const { text } = req.body;
  const { channelId } = req.params;
  const session = await mongoose.startSession(); // Start the session
  console.log(req.body);
  try {
    session.startTransaction(); // Explicitly start the transaction
    const newMessage = await Message.create(
      [
        {
          channelId,
          text,
          userId: req.user._id,
          dateOfCreation: Date.now(),
          attachments:
            req.filesUploaded &&
            req.filesUploaded.length > 0 &&
            req.filesUploaded.map((file) => ({
              public_id: file.public_id,
              url: file.url,
              name: file?.name,
            })),
        },
      ],
      { session }
    );

    const populatedMessage = await Message.findById(newMessage[0]._id)
      .populate("userId", "name email avatar university")
      .session(session) // Use the same session to read the uncommitted changes
      .exec();

    console.log(populatedMessage, newMessage[0]._id);

    // Emit message to the channel via Socket.IO
    const io = getSocket();
    io.to(channelId.toString()).emit("newMessage", {
      channelId: channelId,
      message: populatedMessage,
    });

    await session.commitTransaction(); // Commit the transaction
    // Notify all channel members except the sender
    const channelMembers = await ChannelMember.find({ channelId });
    const notifyUserIds = channelMembers
      .map(m => m.userId.toString())
      .filter(uid => uid !== req.user._id.toString());
    // Get societyId from channel
    let societyId = null;
    if (notifyUserIds.length > 0) {
      const Channel = require("../Model/ChannelModel");
      const channel = await Channel.findById(channelId);
      societyId = channel ? channel.societyId : null;
      await sendNotificationToUsers({
        userIds: notifyUserIds,
        societyId,
        type: 'message',
        title: 'New Message',
        message: `You have a new message in a channel you are part of!`,
        data: { channelId, messageId: populatedMessage._id }
      });
    }
    res.status(200).json({
      success: true,
      data: populatedMessage,
      message: "Message sent successfully!!!",
    });
  } catch (error) {
    // If any error occurs, abort the transaction
    await session.abortTransaction();
    next(error); // Pass the error to the error handler
  } finally {
    session.endSession(); // End the session
  }
});

exports.getMessages = catchAsyncError(async (req, res, next) => {
  const { channelId } = req.params;
  const messages = await Message.find({ channelId }).populate({
    path: "userId",
    select: "name email avatar university",
  });
  res.status(200).json({
    success: true,
    data: messages,
    message: "All messages fetched successfully!!!",
  });
});

exports.deleteMessage = catchAsyncError(async (req, res, next) => {
  const { messageId } = req.params;
  const message = await Message.findById(messageId);
  if (!message) {
    return res.status(404).json({ message: "Message not found" });
  }
  const io = getSocket();
  console.log(message.channelId);
  io.to(message.channelId.toString()).emit("messageDeleted", { messageId });

  await Message.deleteOne({ _id: messageId });

  res.status(200).json({
    success: true,
    message: "Message deleted successfully",
  });
});

exports.updateMessage = catchAsyncError(async (req, res, next) => {
  const { messageId } = req.params;
  const message = await Message.findById(messageId);
  if (!message) {
    return res.status(404).json({ message: "Message not found" });
  }

  message.text = req.body.text;
  message.attachments =
    req.filesUploaded && req.filesUploaded.length > 0
      ? req.filesUploaded.map((file) => ({
          public_id: file.public_id,
          url: file.url,
          name: file?.name,
        }))
      : message.attachments;

  await message.save();

  // Emit the updated message via Socket.io
  const io = getSocket();

  io.to(message.channelId.toString()).emit("messageUpdated", { message });

  res.status(200).json({
    success: true,
    data: message,
    message: "Message updated successfully",
  });
});
