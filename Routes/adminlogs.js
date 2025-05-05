// routes/logRoutes.js
const express = require('express');
const router = express.Router();
const SecurityLog = require('../Model/SecurityLog');
// const { isAuthenticated, authorizeRoles } = require('../middleware/auth');


router.route('/security-logs')
  .get(async (req, res) => {
    try {
      const { 
        page = 1, 
        limit = 50,
        severity,
        eventType,
        user,
        dateFrom,
        dateTo,
        search
      } = req.query;

      // Build filter object
      const filter = {};
      
      if (severity) filter.severity = severity;
      if (eventType) filter.eventType = eventType;
      if (user) filter.$or = [
        { username: new RegExp(user, 'i') },
        { email: new RegExp(user, 'i') },
        { user: user }
      ];

      // Date range filter
      if (dateFrom || dateTo) {
        filter.timestamp = {};
        if (dateFrom) filter.timestamp.$gte = new Date(dateFrom);
        if (dateTo) filter.timestamp.$lte = new Date(dateTo);
      }

      // Text search
      if (search) {
        filter.$or = [
          { description: new RegExp(search, 'i') },
          { ipAddress: new RegExp(search, 'i') },
          { 'location.city': new RegExp(search, 'i') }
        ];
      }

      const options = {
        page: parseInt(page),
        limit: parseInt(limit),
        sort: { timestamp: -1 },
        lean: true
      };

      const result = await SecurityLog.paginate(filter, options);

      res.status(200).json({
        success: true,
        logs: result.docs,
        pagination: {
          total: result.totalDocs,
          pages: result.totalPages,
          page: result.page,
          limit: result.limit
        }
      });

    } catch (error) {
      console.error('Error fetching security logs:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  });

  router.get('/security-logs/stats', 
    // isAuthenticated,  // Uncomment when ready
    // authorizeRoles('admin'),  // Uncomment when ready
    async (req, res) => {
      try {
        const stats = await SecurityLog.aggregate([
          {
            $facet: {
              // Count by severity
              severityStats: [
                { $group: { _id: "$severity", count: { $sum: 1 } } }
              ],
              // Count by event type
              eventStats: [
                { $group: { _id: "$eventType", count: { $sum: 1 } } }
              ],
              // Recent critical events
              criticalEvents: [
                { 
                  $match: { severity: { $in: ['high', 'critical'] } }
                },
                { 
                  $sort: { timestamp: -1 } 
                },
                { 
                  $limit: 5 
                }
              ],
              // Failed login attempts by IP
              suspiciousIPs: [
                { 
                  $match: { eventType: 'login_failure' } 
                },
                { 
                  $group: { 
                    _id: "$ipAddress", 
                    count: { $sum: 1 },
                    lastAttempt: { $max: "$timestamp" }
                  } 
                },
                { 
                  $sort: { count: -1 } 
                },
                { 
                  $limit: 5 
                }
              ]
            }
          }
        ]);
  
        res.status(200).json({
          success: true,
          stats: stats[0] // $facet returns array with single result
        });
  
      } catch (error) {
        console.error('Error fetching security stats:', error);
        res.status(500).json({
          success: false,
          message: 'Failed to load security statistics',
          error: error.message
        });
      }
    }
  );

module.exports = router;