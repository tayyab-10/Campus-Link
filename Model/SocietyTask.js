// const mongoose = require("mongoose");

// const SocietyTaskSchema = new mongoose.Schema(
//   {
//     societyId: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Society",
//       required: true,
//     },
//     title: {
//       type: String,
//       required: true,
//     },
//     description: {
//       type: String,
//       required: true,
//     },
//     deadline: Date,
//     priority: {
//       type: String,
//       enum: ["low", "medium", "high"],
//       default: "low",
//     },
//     status: {
//       type: String,
//       enum: ["pending", "in progress", "completed"],
//       default: "pending",
//     },
//     assignedTeam: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Team",
//       required: true,
//     },
//     assignedBy: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "User",
//       required: true,
//     },
//     attachments: [
//   {
//     public_id: String,
//     url: String
//   }
// ]

//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("SocietyTask", SocietyTaskSchema);
