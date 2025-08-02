// controllers/channelController.js
const JoinRequest = require("../Model/ChannelJoinRequest");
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
