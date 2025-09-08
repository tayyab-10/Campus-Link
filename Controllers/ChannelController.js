const Channel = require("../Model/ChannelModel");
const ChannelMember = require("../Model/ChannelMemberModel");
const catchAsyncError = require("../Middleware/catchAsyncErrors");
const mongoose = require("mongoose");
const JoinRequest = require("../Model/ChannelJoinRequest");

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

  const channelMembers = await ChannelMember.find({
    channelId: { $in: channels.map((c) => c._id) },
  });

  // Get pending join request counts for all channels in parallel
  const joinRequestCounts = await JoinRequest.aggregate([
    { $match: { channel: { $in: channels.map(c => c._id) }, status: "pending" } },
    { $group: { _id: "$channel", count: { $sum: 1 } } }
  ]);
  const joinRequestCountMap = {};
  joinRequestCounts.forEach(jr => {
    joinRequestCountMap[jr._id.toString()] = jr.count;
  });

  // Map channels and attach extra membership data and joinRequestCount
  const enrichedChannels = channels.map((channel) => ({
    ...channel.toObject(),
    members: channelMembers
      .filter(
        (member) => member.channelId.toString() === channel._id.toString()
      )
      .map((member) => member.userId),
    joinRequestCount: joinRequestCountMap[channel._id.toString()] || 0
  }));
  res.status(200).json({
    success: true,
    data: enrichedChannels,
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
