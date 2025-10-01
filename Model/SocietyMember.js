const mongoose = require('mongoose');

// Define the SocietyMember schema
const societyMemberSchema = new mongoose.Schema({
  societyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Society', // Reference to the Society model
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to the User model
    required: true,
  },
  interview: {
  invitedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  scheduled: {
    type: Boolean,
    default: false,
  },
  accepted: {
    type: Boolean,
    default: false,
  },
  emailSent: {
    type: Boolean,
    default: false,
  },
  date : { type: Date },
  time : { type: String },
  mode : { type: String, enum: ['in-person', 'online'] },
  location : { type: String }, // For offline interviews
  meetingLink : { type: String }, // For online interviews
},
status: {
  type: String,
  enum: ['pending', 'interview', 'approved', 'rejected','active'],
  default: 'pending',
},

  teamId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Team",
    // required: true,
  },
  role: {
    type: String,
    default: 'member', // Default role would be member
    enum: ['member', 'lead', 'admin','vice-president'], // Possible roles
  },
  dateOfJoining: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

module.exports = mongoose.model('SocietyMember', societyMemberSchema);
