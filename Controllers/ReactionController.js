const Reaction = require('../Model/MessageReactions');
const Message = require('../Model/MessageModel');
const catchAsyncError = require('../Middleware/catchAsyncErrors');
const { getSocket } = require('../socket');

const Notification = require('../Model/NotificationModel');

exports.addOrUpdateReaction = catchAsyncError(async (req, res, next) => {
  const { messageId } = req.params;
  const { emoji } = req.body;
  const userId = req.user._id;

  // Check if message exists
  const message = await Message.findById(messageId);
  if (!message) {
    return res.status(404).json({
      success: false,
      message: 'Message not found'
    });
  }

  // Check if user already reacted to this message
  const existingReaction = await Reaction.findOne({
    messageId,
    userId
  });

  let reaction;
  let isAddOrUpdate = false;
  if (existingReaction) {
    // Update existing reaction if emoji is different
    if (existingReaction.emoji !== emoji) {
      existingReaction.emoji = emoji;
      reaction = await existingReaction.save();
      isAddOrUpdate = true;
    } else {
      // Remove reaction if same emoji is clicked again (toggle off)
      await Reaction.findByIdAndDelete(existingReaction._id);
      
      // Remove from message's reactions array
      await Message.findByIdAndUpdate(messageId, {
        $pull: { reactions: existingReaction._id }
      });

      // Emit reaction removal via Socket.IO
      const io = getSocket();
      io.to(message.channelId.toString()).emit('reactionRemoved', {
        messageId,
        userId: userId.toString(),
        reactionId: existingReaction._id.toString()
      });

      return res.status(200).json({
        success: true,
        data: null,
        message: 'Reaction removed successfully'
      });
    }
  } else {
    // Create new reaction
    reaction = await Reaction.create({
      messageId,
      userId,
      emoji
    });
    isAddOrUpdate = true;

    // Add to message's reactions array
    await Message.findByIdAndUpdate(messageId, {
      $addToSet: { reactions: reaction._id }
    });
  }

  // Populate user details for the reaction
  const populatedReaction = await Reaction.findById(reaction._id)
    .populate('userId', 'name avatar');

  // Emit reaction via Socket.IO
  const io = getSocket();
  io.to(message.channelId.toString()).emit('reactionAdded', {
    messageId,
    reaction: populatedReaction
  });

  // Send notification to message author if someone else reacts
  if (isAddOrUpdate && message.userId && message.userId.toString() !== userId.toString()) {
    await Notification.create({
      userId: message.userId,
      type: 'message_reaction',
      title: 'New Reaction on Your Message',
      message: `${req.user.name} reacted to your message with ${emoji}.`,
      data: { messageId, emoji, reactorId: userId },
      channelId: message.channelId
    });
  }

  res.status(200).json({
    success: true,
    data: populatedReaction,
    message: 'Reaction added successfully'
  });
});

exports.getMessageReactions = catchAsyncError(async (req, res, next) => {
  const { messageId } = req.params;

  const reactions = await Reaction.find({ messageId })
    .populate('userId', 'name avatar')
    .sort({ createdAt: 1 });

  res.status(200).json({
    success: true,
    data: reactions,
    message: 'Reactions fetched successfully'
  });
});