// controllers/channelController.js
const JoinRequest = require("../Model/ChannelJoinRequest");
const ChannelMember = require("../Model/ChannelMemberModel");
const Channel = require("../Model/ChannelModel");

exports.sendChannelJoinRequest = async (req, res) => {
  try {
    const { channelId } = req.params;
    const userId = req.user._id; // assuming authentication middleware adds this

    const channel = await Channel.findById(channelId);
    if (!channel) {
      return res.status(404).json({ message: "Channel not found" });
    }

    // Check if already a member
    if (channel.members.includes(userId)) {
      return res.status(400).json({ message: "Already a member" });
    }

    // If public, add directly
    if (!channel.isPrivate) {
      channel.members.push(userId);
      await channel.save();
      return res.status(200).json({ message: "Joined public channel" });
    }

    // Check if a request already exists
    const existingRequest = await JoinRequest.findOne({
      user: userId,
      channel: channelId,
      status: "pending",
    });

    if (existingRequest) {
      return res.status(400).json({ message: "Join request already sent" });
    }

    const request = new JoinRequest({
      user: userId,
      channel: channelId,
    });
    await request.save();

    return res.status(200).json({ message: "Join request sent" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getChannelJoinRequests = async (req, res) => {
  try {
    const channelId = req.params.channelId;
    const requests = await JoinRequest.find({ channel: channelId, status: "pending" })
      .populate("user", "name email avatar university");

    if (!requests.length) {
      return res.status(404).json({ message: "No join requests found" });
    }

    res.status(200).json({ success: true, data: requests });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}

exports.approveJoinRequest = async (req, res) => {
  try {
    const { requestId } = req.params;

    const request = await JoinRequest.findById(requestId).populate("channel");

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    if (request.status !== "pending") {
      return res.status(400).json({ message: "Request already processed" });
    }

    const channel = request.channel;

    if (!channel) {
      return res.status(404).json({ message: "Associated channel not found" });
    }

    if (channel.members.includes(request.user.toString())) {
      return res
        .status(400)
        .json({ message: "User already a member of the channel" });
    }

    // Approve the request
    request.status = "approved";
    await request.save();

    // Add user to channel members array in the Channel model
    channel.members.push(request.user);
    await channel.save();

    // Also save the user in the ChannelMember model
    const newChannelMember = new ChannelMember({
      userId: request.user,
      channelId: channel._id,
      role: "member", // optional field, adjust as needed
    });

    await newChannelMember.save();

    return res.status(200).json({
      message: "Join request approved",
      data: request,
    });
  } catch (error) {
    console.error("Error approving join request:", error);
    return res.status(500).json({ message: "Server error" });
  }
};


exports.rejectJoinRequest = async (req, res, next) => {
  try {
    const { requestId } = req.params;

    // Find the request
    const joinRequest = await JoinRequest.findById(requestId);
    if (!joinRequest) {
      return res.status(404).json({ success: false, message: "Join request not found" });
    }

    // Reject the request
    joinRequest.status = "rejected";
    await joinRequest.save();

    res.status(200).json({
      success: true,
      message: "Join request rejected",
      data: joinRequest,
    });

  } catch (error) {
    console.error("Error rejecting join request:", error);
    res.status(500).json({
      success: false,
      message: "Server error while rejecting join request",
    });
  }
};


