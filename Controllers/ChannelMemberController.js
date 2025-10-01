const catchAsyncError = require("../Middleware/catchAsyncErrors");
const ChannelMember = require("../Model/ChannelMemberModel");
const { getSocket } = require("../socket");
const Channel = require("../Model/ChannelModel");
const withTransaction = require("../utiles/withTransaction");
const mongoose = require("mongoose");
const ErrorHandler = require("../utiles/Errorhandler");

exports.joinChannel = catchAsyncError(async (req, res, next) => {
  const { channelId, userId } = req.body;

  await withTransaction(async (session) => {
    const findMember = await ChannelMember.findOne({ channelId, userId });

    if (findMember) {
      throw new Error("User is already a member of this channel");
    }

    const channelMember = await ChannelMember.create(
      [
        {
          channelId,
          userId,
          memberType: "member",
        },
      ],
      { session }
    );

    await Channel.findByIdAndUpdate(
      channelId,
      { $addToSet: { members: userId } }, 
      { session }
    );
    const io = getSocket();
    io.to(channelId.toString()).emit("joinChannel", { userId, channelId });

    res.status(200).json({
      success: true,
      data: channelMember,
      message: "User joined the channel successfully!",
    });
  });
});


exports.getChannelMembers = catchAsyncError(async (req, res, next) => {
  const { channelId } = req.params;
  const channel = await ChannelMember.find({ channelId }).populate({
    path: "userId",
    select: "name email avatar university",
  });
  res.status(200).json({
    success: true,
    data: channel,
    message: "All channel memebers fetched successfully!!!",
  });
});

exports.leaveChannel = catchAsyncError(async (req, res, next) => {
  const { channelId, userId } = req.body;
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    await ChannelMember.deleteOne(
      {
        channelId,
        userId,
      },
      { session }
    );
    const io = getSocket();
    io.to(channelId.toString()).emit("leaveChannel", { userId, channelId });
    await session.commitTransaction();
    res.status(200).json({
      success: true,
      message: "Channel left successfully!!!",
    });
  } catch (error) {
    // If any error occurs, abort the transaction
    await session.abortTransaction();
    next(error); // Let `catchAsyncError` handle the error
  } finally {
    session.endSession(); // End the session whether successful or failed
  }
});

exports.RemoveMemberfromChannel = catchAsyncError(async (req, res, next) => {
  const { channelId, userId } = req.body;
  
  if (!channelId || !userId) {
    return next(new ErrorHandler("channelId and userId are required", 400));
  }
  try {
    await withTransaction(async (session) => {
      // Check if the member exists first
      const memberExists = await ChannelMember.findOne({
        channelId,
        userId
      }).session(session);
      
      if (!memberExists) {
        throw new ErrorHandler("Member not found in this channel", 404);
      }
      
      // Delete the member from ChannelMember collection
      await ChannelMember.deleteOne(
        {
          channelId,
          userId,
        },
        { session }
      );
      
      // Also remove the user from the Channel model's members array
      await Channel.findByIdAndUpdate(
        channelId,
        { $pull: { members: userId } },
        { session }
      );
      
      // Emit socket event
      const io = getSocket();
      io.to(channelId.toString()).emit("removeMember", { userId, channelId });
    });
    
    res.status(200).json({
      success: true,
      message: "Member removed from channel successfully!!!",
    });
    
  } catch (error) {
    next(error);
  }
});

exports.getuserStatusInChannel = catchAsyncError(async (req, res, next) => {
  const { channelId, userId } = req.params;

  const member = await ChannelMember.findOne({ channelId, userId });

  if (!member) {
    return res.status(404).json({ success: false, message: "User is not a member of this channel" });
  }

  res.status(200).json({ success: true, data: member});
});
