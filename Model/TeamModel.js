const mongoose = require("mongoose");

const TeamSchema = new mongoose.Schema({
  societyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Society",
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
    maxLength: [20, "Name cannot exceed 20 characters"],
    minLength: [4, "Name should have more than 4 characters"],
  },
  slug: {
    type: String,
    unique: true,
    lowercase: true,
  },
  picture: {
    type: String,
    default: "default-team-avatar.png",
  },
  description: {
    type: String,
    maxLength: [500, "Description cannot exceed 500 characters"],
    default: "",
  },
  category: {
    type: String,
    enum: ["technical", "cultural", "sports", "academic", "social", "other"],
    required: true,
  },
  status: {
    type: String,
    enum: ["active", "inactive", "archived"],
    default: "active",
  },
  members: [{
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    role: {
      type: String,
      enum: ["leader", "co-leader", "member", "mentor"],
      default: "member",
    },
    joinedAt: {
      type: Date,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      default: true,
    }
  }],
  socialLinks: {
    website: String,
    facebook: String,
    twitter: String,
    instagram: String,
    linkedin: String,
    github: String,
  },
  contactEmail: {
    type: String,
    trim: true,
    lowercase: true,
  },
  meetingSchedule: {
    frequency: {
      type: String,
      enum: ["weekly", "bi-weekly", "monthly", "as-needed"],
      default: "weekly",
    },
    dayOfWeek: {
      type: String,
      enum: ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"],
    },
    time: String,
    location: String,
  },
  achievements: [{
    title: {
      type: String,
    },
    description: String,
    date: {
      type: Date,
      default: Date.now,
    },
    evidenceLink: String,
  }],
  tags: [{
    type: String,
    trim: true,
    lowercase: true,
  }],
  isPublic: {
    type: Boolean,
    default: true,
  },
  membershipRequirement: {
    type: String,
    enum: ["open", "application", "invite-only", "audition"],
    default: "open",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for member count - FIXED
TeamSchema.virtual('memberCount').get(function() {
  return this.members && Array.isArray(this.members) 
    ? this.members.filter(member => member.isActive).length 
    : 0;
});

// Virtual for active members - FIXED
TeamSchema.virtual('activeMembers').get(function() {
  return this.members && Array.isArray(this.members)
    ? this.members.filter(member => member.isActive)
    : [];
});

// Pre-save middleware to generate slug
TeamSchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim('-');
  }
  next();
});

// Update updatedAt on save
TeamSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for better query performance
TeamSchema.index({ societyId: 1, status: 1 });
TeamSchema.index({ slug: 1 });
TeamSchema.index({ category: 1 });
TeamSchema.index({ tags: 1 });

const Team = mongoose.model("Team", TeamSchema);

module.exports = Team;