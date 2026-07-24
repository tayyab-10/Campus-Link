
const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const Event = require("../Model/EventModel");
const SocietyMember = require("../Model/SocietyMember");
const ErrorHandler = require("../utiles/Errorhandler");
const { sendNotificationToUsers } = require('../utiles/notification');
const withTransaction = require("../utiles/withTransaction");

exports.createEvent = catchAsyncErrors(async (req, res) => {
  await withTransaction(async (session) => {
    const societyId = req.params.societyId;
    const {
      name,
      eventType,
      date,
      time,
      location,
      description,
      paid,
      ticketPrice,
      totalSeats,
      availableSeats,
      bankDetails,
      guests,
      speakers
    } = req.body;
    const newEvent = await Event.create([
      {
        societyId,
        name,
        eventType,
        date,
        time,
        location,
        description,
        paid: paid || false,
        ticketPrice: paid ? ticketPrice : 0,
        totalSeats,
        availableSeats,
        bankDetails: paid ? bankDetails : undefined,
        guests,
        speakers
      }
    ], { session });
    const event = newEvent[0];
    // Notify all users except admins of the society
    if (event && event.societyId) {
      const members = await SocietyMember.find({ societyId: event.societyId }).session(session);
      const userIds = members.filter(m => m.role !== 'admin').map(m => m.userId);
      if (userIds.length > 0) {
        await sendNotificationToUsers({
          userIds,
          societyId: event.societyId,
          type: 'event',
          title: 'New Event Created',
          message: `A new event "${event.name}" has been created in your society!`,
          data: { eventId: event._id }
        });
      }
    }
    res.status(201).json({ message: "Event created successfully", newEvent: event });
  });
});

// GET all events for a society
exports.getEventsForSociety = async (req, res) => {
  try {
    const societyId = req.params.societyId;
    const events = await Event.find({ societyId });

    if (!events || events.length === 0) {
      return res
        .status(404)
        .json({ message: "No events found for this society" });
    }

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: "Error fetching events", error });
  }
};

// GET events for societies in which the user is registered
exports.getUserRegisteredSocietyEvents = async (req, res) => {
  try {
    const { userId } = req.params;
    const events = await Event.find({
      "attendees.userId": userId,
    })
      .populate("societyId", "name")
      .populate("attendees.userId", "name email");

    if (!events || events.length === 0) {
      return res
        .status(404)
        .json({ message: "No events are registered by the user" });
    }

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching events for the user",
      error,
    });
  }
};

exports.getEventbyId = async (req, res) => {
  try {
    const eventId = req.params.eventId;
    const event = await Event.findById(eventId)
      .populate("societyId")
      .populate("attendees.userId", "name email");

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json(event);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching event",
      error,
    });
  }
};

// UPDATE an event
exports.updateEvent = catchAsyncErrors(async (req, res) => {
  await withTransaction(async (session) => {
    const eventId = req.params.eventId;
    let updates = { ...req.body };

    // Parse guests and speakers if sent as JSON strings
    if (typeof updates.guests === 'string') {
      try { updates.guests = JSON.parse(updates.guests); } catch {}
    }
    if (typeof updates.speakers === 'string') {
      try { updates.speakers = JSON.parse(updates.speakers); } catch {}
    }

    const filesUploaded = req.filesUploaded || req.files;
    if (filesUploaded) {
      if (filesUploaded['guestFiles[0]']) {
        updates.guests = updates.guests || [{}];
        updates.guests[0].picture = {
          public_id: filesUploaded['guestFiles[0]'].public_id || '',
          url: filesUploaded['guestFiles[0]'].url || '',
          name: filesUploaded['guestFiles[0]'].name,
        };
      }
      if (filesUploaded['speakerFiles[0]']) {
        updates.speakers = updates.speakers || [{}];
        updates.speakers[0].picture = {
          public_id: filesUploaded['speakerFiles[0]'].public_id || '',
          url: filesUploaded['speakerFiles[0]'].url || '',
          name: filesUploaded['speakerFiles[0]'].name,
        };
      }
    }

    const updatedEvent = await Event.findByIdAndUpdate(eventId, updates, {
      new: true,
      session
    });

    if (updatedEvent && updatedEvent.societyId) {
      const members = await SocietyMember.find({ societyId: updatedEvent.societyId }).session(session);
      const userIds = members.filter(m => m.role !== 'admin').map(m => m.userId);
      await sendNotificationToUsers({
        userIds,
        societyId: updatedEvent.societyId,
        type: 'event',
        title: 'Event Updated',
        message: `The event "${updatedEvent.name}" has been updated in your society with the following changes: ${JSON.stringify(updates)}`,
        data: { eventId: updatedEvent._id }
      });
    }

    if (!updatedEvent) {
      return res.status(404).json({ message: "Event not found" });
    }

    return res.status(200).json({ success: true, message: "Event updated successfully", updatedEvent });
  });
});



// DELETE an event
exports.deleteEvent = catchAsyncErrors(async (req, res) => {
  await withTransaction(async (session) => {
    const eventId = req.params.eventId;
    const event = await Event.findByIdAndDelete(eventId, { session });

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    if (event && event.societyId) {
      const members = await SocietyMember.find({ societyId: event.societyId }).session(session);
      const userIds = members.filter(m => m.role !== 'admin').map(m => m.userId);
      await sendNotificationToUsers({
        userIds,
        societyId: event.societyId,
        type: 'event',
        title: 'Event Deleted',
        message: `The event "${event.name}" has been deleted from your society.`,
        data: { eventId: event._id }
      });
    }
    res.status(200).json({ message: "Event deleted successfully" });
  });
});

// Register for an event
exports.registerEvent = catchAsyncErrors(async (req, res, next) => {
  await withTransaction(async (session) => {
    const userId = req.user.id;
    const { eventId } = req.params;
    // Find the event
    const eventDoc = await Event.findById(eventId).session(session);
    if (!eventDoc) return next(new ErrorHandler("Event not found", 404));

    // Check for available seats
    if (eventDoc.availableSeats <= 0) {
      return next(new ErrorHandler("No seats available for this event", 400));
    }

    let attendeeData = {
      userId,
      name: req.user.name,
      email: req.user.email,
      picture: req.user.avatar,
      university: req.user.university,
      registerationDate: new Date(),
      status: "registered"
    };

    // Handle paid events
    if (eventDoc.paid) {
      const { transactionId } = req.body;
      if (!transactionId) {
        return next(new ErrorHandler("Transaction ID is required for paid events", 400));
      }
      attendeeData.transactionId = transactionId.trim();
    }

    // Check if user is already registered
    const alreadyRegistered = eventDoc.attendees.some(
      attendee => attendee.userId.toString() === userId.toString()
    );

    if (alreadyRegistered) {
      return next(new ErrorHandler("You are already registered for this event", 400));
    }

    // Register for the event and decrement availableSeats
    const event = await Event.findOneAndUpdate(
      { _id: eventId, availableSeats: { $gt: 0 } },
      {
        $push: { attendees: attendeeData },
        $inc: { availableSeats: -1 }
      },
      { new: true, runValidators: true, session }
    ).populate("attendees.userId", "name email");

    if (!event) return next(new ErrorHandler("Event not found", 404));

    // Send notifications to society admins/leads
    if (event && event.societyId) {
      const members = await SocietyMember.find({ 
        societyId: event.societyId, 
        role: { $in: ["admin", "lead"] } 
      }).session(session);
      const userIds = members.map(m => m.userId);
      if (userIds.length > 0) {
        const notificationData = {
          eventId: event._id,
          registrationType: event.paid ? 'paid' : 'free'
        };
        if (event.paid && attendeeData.transactionId) {
          notificationData.transactionId = attendeeData.transactionId;
        }
        await sendNotificationToUsers({
          userIds,
          societyId: event.societyId,
          type: 'registration',
          title: 'Event Registration',
          message: `${req.user.name} has registered for the event "${event.name}".`,
          data: notificationData
        });
      }
    }

    res.status(200).json({
      success: true,
      message: event.paid 
        ? "Registered for paid event successfully. Payment verification pending." 
        : "Registered for event successfully",
      event: {
        _id: event._id,
        name: event.name,
        paid: event.paid,
        registrationStatus: event.paid ? 'payment_verification_pending' : 'confirmed'
      },
      paymentDetails: event.paid ? attendeeData.paymentDetails : undefined
    });
  });
});
// Cancel registration for an event

exports.cancelRegistration = catchAsyncErrors(async (req, res) => {
  await withTransaction(async (session) => {
    const userId = req.user.id;
    const { eventId } = req.params;
    const event = await Event.findByIdAndUpdate(
      eventId,
      { $pull: { attendees: { userId } } },
      { new: true, session }
    );
    if (!event) return next(new ErrorHandler("Event not found", 404));
    res.status(200).json({
      success: true,
      message: "Registration cancelled successfully",
      event,
    });
  });
});

// Give feedback for an event
exports.giveFeedback = catchAsyncErrors(async (req, res) => {
  await withTransaction(async (session) => {
    const userId = req.user.id;
    const { eventId } = req.params;
    const event = await Event.findByIdAndUpdate(
      eventId,
      { $push: { feedback: { userId, ...req.body } } },
      { new: true, session }
    )
      .populate("feedback.userId")
      .exec();
    if (event && event.societyId) {
      const members = await SocietyMember.find({ societyId: event.societyId, role: { $in: ["admin", "lead"] } }).session(session);
      const userIds = members.map(m => m.userId);
      if (userIds.length > 0) {
        await sendNotificationToUsers({
          userIds,
          societyId: event.societyId,
          type: 'event-feedback',
          title: 'Event Feedback',
          message: `${req.user.name} has given feedback for the event "${event.name}".`,
          data: { eventId: event._id }
        });
      }
    }
    if (!event) return next(new ErrorHandler("Event not found", 404));
    res.status(200).json({
      success: true,
      message: "Feedback submitted successfully",
      event,
    });
  });
});

// Get all feedback for an event
exports.getAllFeedback = catchAsyncErrors(async (req, res) => {
  const { eventId } = req.params;
  const event = await Event.findById(eventId).populate("feedback.userId");
  if (!event) return next(new ErrorHandler("Event not found", 404));
  res.status(200).json({
    success: true,
    feedback: event.feedback,
  });
});

// // Get all feedback for the user
// exports.getuserFeedbacks = catchAsyncErrors(async (req, res) => {
//   const userId=req.user.id
//   const event = await Event.findById(eventId).populate("feedback.attendeeId");
//   if (!event) return next(new ErrorHandler("Event not found", 404));
//   res.status(200).json({
//     success: true,
//     feedback: event.feedback,
//   });
// });
// Get Upcoming Events For The Societies User Is Member Of

exports.getUpcomingEvents = catchAsyncErrors(async (req, res) => {
  const userId = req.user.id;
  const member = await SocietyMember.find({ userId });
  const societyIds = member.map((m) => m.societyId);
  const events = await Event.find({
    societyId: { $in: societyIds },
    attendees: { $nin: [{ userId }] },
    date: { $gte: new Date() },
  }).populate("societyId").populate("attendees.userId");
  console.log(events);
  if (!events || events.length === 0)
    return res
      .status(404)
      .json({ message: "No upcoming events found for the user" });
  res.status(200).json({
    success: true,
    events,
  });
});

exports.getEventsOrganizedPerYear = async (req, res, next) => {
  try {
    const { societyId } = req.params;

    if (!societyId) {
      return res.status(400).json({
        success: false,
        message: "Society ID is required",
      });
    }

    const result = await Event.aggregate([
      {
        $match: {
          societyId: new (require("mongoose").Types.ObjectId)(societyId),
        },
      },
      {
        $group: {
          _id: { $year: "$date" },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    const formattedResult = result.map(item => ({
      year: item._id,
      count: item.count,
    }));

    res.status(200).json({
      success: true,
      eventsbyyear: formattedResult,
    });
  } catch (error) {
    next(error);
  }
};

exports.getEventsAttendedPerSociety = async (req, res) => {
  try {
    const userId = req.user._id;

    const attendedEvents = await Event.aggregate([
      {
        $match: {
          "attendees": {
            $elemMatch: {
              userId: new mongoose.Types.ObjectId(userId),
              status: "attended"
            }
          }
        }
      },
      {
        $group: {
          _id: "$societyId",
          attendedCount: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: "societies",
          localField: "_id",
          foreignField: "_id",
          as: "society"
        }
      },
      {
        $unwind: "$society"
      },
      {
        $project: {
          societyId: "$_id",
          societyName: "$society.name",
          attendedCount: 1,
          _id: 0
        }
      }
    ]);

    res.status(200).json({
      success: true,
      userId,
      societies: attendedEvents
    });
  } catch (error) {
    console.error("Error in getEventsAttendedPerSociety:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
