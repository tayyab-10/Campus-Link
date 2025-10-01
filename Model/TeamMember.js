const mongoose = require("mongoose");

const TeamMemberSchema = new mongoose.Schema({
  teamId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Team",
    required: true,
  },
  societyMemberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SocietyMember",
    required: true,
  },
  role: {
    type: String,
    enum: ["lead", "colead", "member"],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});


const TeamMember = mongoose.model("TeamMember", TeamMemberSchema);

module.exports = TeamMember;
