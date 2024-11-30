const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const Event = require("../Model/EventModel");
const SocietyMember = require("../Model/SocietyMember"); // Import SocietyMember model to check user's memberships
const ErrorHandler = require("../utiles/Errorhandler");

// CREATE a new event in a society
exports.createEvent = async (req, res) => {
  try {
    const societyId = req.params.societyId;
    const { name, eventType, date, time, location, description } = req.body;

    const newEvent = new Event({
      societyId,
      name,
      eventType,
      date,
      time,
      date,
      time,
      location,
      description,
    });

    await newEvent.save();
    res.status(201).json({ message: "Event created successfully", newEvent });
  } catch (error) {
    res.status(500).json({ message: "Error creating event", error });
  }
};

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
    const userId = req.params.userId;

    // Step 1: Find all society IDs where the user is a member
    const memberships = await SocietyMember.find({ userId }).select(
      "societyId"
    );
    const societyIds = memberships.map((membership) => membership.societyId);

    if (!societyIds || societyIds.length === 0) {
      return res
        .status(404)
        .json({ message: "User is not registered in any societies" });
    }

    // Step 2: Find events for those societies
    const events = await Event.find({ societyId: { $in: societyIds } });

    if (!events || events.length === 0) {
      return res
        .status(404)
        .json({ message: "No events found for user's registered societies" });
    }

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching events for user's registered societies",
      error,
    });
  }
};
exports.getallSocietyEvents = async (req, res) => {
  try {
    const societyId = req.params;

    // Step 1: Find all society IDs where the user is a member
    const events = await Event.find({ societyId }).select(
      "userId"
    );
  
    if (!events || events.length === 0) {
      return res
        .status(404)
        .json({ message: "No events found for the specific society" });
    }

    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching events for user's registered societies",
      error,
    });
  }
};

// UPDATE an event
exports.updateEvent = async (req, res) => {
  try {
    const eventId = req.params.eventId;
    const updates = req.body;

    const updatedEvent = await Event.findByIdAndUpdate(eventId, updates, {
      new: true,
    });

    if (!updatedEvent) {
      return res.status(404).json({ message: "Event not found" });
    }

    res
      .status(200)
      .json({ message: "Event updated successfully", updatedEvent });
  } catch (error) {
    res.status(500).json({ message: "Error updating event", error });
  }
};

// DELETE an event
exports.deleteEvent = async (req, res) => {
  try {
    const eventId = req.params.eventId;

    const event = await Event.findByIdAndDelete(eventId);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting event", error });
  }
};

// Register for an event
exports.registerEvent = catchAsyncErrors(async (req, res) => {
  const userId = req.user.id;
  const { eventId } = req.params;
  const event = await Event.findByIdAndUpdate(
    eventId,
    { $push: { attendees: { userId, ...req.body } } },
    { new: true }
  )
    .populate("attendees.userId")
    .exec();
  if (!event) return next(new ErrorHandler("Event not found", 404));
  res.status(200).json({
    success: true,
    message: "Registered for event successfully",
    event,
  });
});

// Cancel registration for an event

exports.cancelRegistration = catchAsyncErrors(async (req, res) => {
  const userId = req.user.id;

  const { eventId } = req.params;
  const event = await Event.findByIdAndUpdate(
    eventId,
    { $pull: { attendees: { userId } } },
    { new: true }
  );
  if (!event) return next(new ErrorHandler("Event not found", 404));
  res.status(200).json({
    success: true,
    message: "Registration cancelled successfully",
    event,
  });
});

// Give feedback for an event
exports.giveFeedback = catchAsyncErrors(async (req, res) => {
  console.log(req.body);
  const userId = req.user.id;
  const { eventId } = req.params;
  const event = await Event.findByIdAndUpdate(
    eventId,
    { $push: { feedback: { userId, ...req.body } } },
    { new: true }
  )
    .populate("feedback.attendeeId")
    .exec();
  if (!event) return next(new ErrorHandler("Event not found", 404));
  res.status(200).json({
    success: true,
    message: "Feedback submitted successfully",
    event,
  });
});

// Get all feedback for an event
exports.getAllFeedback = catchAsyncErrors(async (req, res) => {
  const { eventId } = req.params;
  const event = await Event.findById(eventId).populate("feedback.attendeeId");
  if (!event) return next(new ErrorHandler("Event not found", 404));
  res.status(200).json({
    success: true,
    feedback: event.feedback,
  });
});
