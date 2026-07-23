// models/securityLog.js
const mongoose = require('mongoose');
const { Schema } = mongoose;
const mongoosePaginate = require('mongoose-paginate-v2');

const securityLogSchema = new Schema({
  // Core event information
  timestamp: {
    type: Date,
    default: Date.now,
    required: true,
    index: true
  },
  eventType: {
    type: String,
    required: true,
    enum: [
      'login_attempt',
      'login_success',
      'login_failure',
      'mfa_initiated',        // Added
      'mfa_success',          // Added
      'mfa_failure',          // Added
      'password_change',
      'account_lockout',
      'brute_force_attempt',
      'suspicious_activity',
      'unauthorized_access',
      'system_event'
    ]
  },
  severity: {
    type: String,
    required: true,
    enum: ['info', 'low', 'medium', 'high', 'critical'],
    default: 'info'
  },

  // User context
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    index: true
  },
  username: String,
  email: String,
  userRole: {
    type: String,
    enum: ['user', 'admin', 'lead', 'creator', 'guest', 'vice-president']
  },

  // Request context
  ipAddress: {
    type: String,
    required: true
  },
  userAgent: String,
  location: {
    country: String,
    region: String,
    city: String,
    coordinates: {
      type: [Number], // [longitude, latitude]
      index: '2dsphere'
    }
  },

  // Event details
  description: {
    type: String,
    required: true
  },
  metadata: {
    type: Schema.Types.Mixed,
    default: {}
  },

  // System information
  service: {
    type: String,
    enum: ['authentication', 'api', 'admin', 'payment', 'system'],
    required: true
  },
  statusCode: Number
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes for faster querying
securityLogSchema.index({ timestamp: -1 }); // Most recent first
securityLogSchema.index({ eventType: 1, severity: 1 });
securityLogSchema.index({ ipAddress: 1 });

// Add text index for search
securityLogSchema.index({
  description: 'text',
  username: 'text',
  email: 'text'
});

// Add the plugin
securityLogSchema.plugin(mongoosePaginate);


const SecurityLog = mongoose.model('SecurityLog', securityLogSchema);

module.exports = SecurityLog;