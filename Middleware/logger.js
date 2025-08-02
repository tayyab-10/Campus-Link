// middlewares/securityLogger.js
const SecurityLog = require('../Model/SecurityLog');
const geoip = require('geoip-lite');
const { v4: uuidv4 } = require('uuid');

const logSecurityEvent = async (eventData) => {
  try {
    // Add geo-location data
    const geo = geoip.lookup(eventData.ipAddress) || {};
    
    const logEntry = new SecurityLog({
      ...eventData,
      location: {
        country: geo.country,
        region: geo.region,
        city: geo.city,
        coordinates: geo.ll ? [geo.ll[1], geo.ll[0]] : undefined
      },
      correlationId: eventData.correlationId || uuidv4()
    });

    await logEntry.save();
    
    // Optional: Trigger real-time alerts for critical events
    if (eventData.severity === 'critical') {
      triggerAlert(logEntry);
    }
    
  } catch (error) {
    console.error('Failed to save security log:', error);
    // Fallback to file logging if DB fails
    fallbackFileLogger(eventData);
  }
};

module.exports = {
  logSecurityEvent,
  securityLogger: (req, res, next) => {
    req.logSecurityEvent = logSecurityEvent;
    next();
  }
};