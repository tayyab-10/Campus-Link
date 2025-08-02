const Channel = require("../Model/ChannelModel");
const ChannelMember = require("../Model/ChannelMemberModel");
const catchAsyncError = require("../Middleware/catchAsyncErrors");
const mongoose = require("mongoose");

exports.createChannel = catchAsyncError(async (req, res, next) => {
  const { channelName, description, channelType, isPrivate } = req.body;
  const { societyId } = req.params;
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const [channel] = await Channel.create(
      [
        {
          channelName,
          description,
          channelType,
          societyId,
          isPrivate,
          dateOfCreation: Date.now(),
        },
      ],
      { session }
    );

    const [channelMember] = await ChannelMember.create(
      [
        {
          channelId: channel._id,
          userId: req.user._id,
          memberType: "admin",
        },
      ],
      { session }
    );

    await session.commitTransaction();

    res.status(200).json({
      success: true,
      data: {
        ...channel.toObject(),
        member: channelMember.toObject(),
      },
      message: "Channel created successfully!!!",
    });
  } catch (error) {
    // Abort only if the transaction is not yet committed
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    next(error);
  } finally {
    session.endSession();
  }
});


exports.getAllChannels = catchAsyncError(async (req, res, next) => {
  const { societyId } = req.params;
  const channels = await Channel.find({ societyId }).populate({
    path: "members",
    select: "name email avatar university",
  });
  res.status(200).json({
    success: true,
    data: channels,
    message: `All channels fetched for #${societyId} society successfully!!!`,
  });
});

exports.getChannel = catchAsyncError(async (req, res, next) => {
  const { channelId } = req.params;
  const channel = await Channel.findById(channelId).populate({
    path: "members",
    select: "name email avatar university",
  });
  res.status(200).json({
    success: true,
    data: channel,
    message: "Channel fetched successfully!!!",
  });
});

exports.getUserChannels = catchAsyncError(async (req, res, next) => {
  const userId = req.params.userId;

  const memberships = await ChannelMember.find({ userId });

  const channelIds = memberships.map((m) => m.channelId);

  const channels = await Channel.find({ _id: { $in: channelIds } });

  res.status(200).json({
    success: true,
    data: channels,
    message: "All channels fetched for this user successfully!",
  });
});