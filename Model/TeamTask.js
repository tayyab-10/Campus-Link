const mongoose = require("mongoose");

const TeamTaskSchema = new mongoose.Schema(
  {
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: function() {
        // If this is a VP task, teamId is not required
        // Convention: If assignedMembers contains only one member and that member is a VP, teamId is not required
        // You may want to adjust this logic based on your VP identification
        // For now, if assignedMembers is empty, require teamId
        return !(this.isVPTask === true);
      }
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    deadline: {
      type: Date,
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "low",
    },
    status: {
      type: String,
      enum: ["pending", "in progress", "completed","closed"],
      default: "pending",
    },
    assignedMembers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TeamMember",
        required: true,
      },
    ],
    isVPTask: {
      type: Boolean,
      default: false,
    },
    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    attachments: [
  {
    public_id: String,
    url: String,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    uploadedAt: {
      type: Date,
      default: Date.now,
    }
  }
]

  },
  { timestamps: true }
);

const TeamTask = mongoose.model("TeamTask", TeamTaskSchema);

module.exports = TeamTask;
