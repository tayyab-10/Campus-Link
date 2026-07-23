const express = require("express");
const router = express.Router();
const {
  createEvent,
  deleteEvent,
  updateEvent,
  getEventsForSociety,
  getUserRegisteredSocietyEvents,
  registerEvent,
  giveFeedback,
  cancelRegistration,
  getAllFeedback,
  getUpcomingEvents,
  getEventsOrganizedPerYear,
  getEventsAttendedPerSociety,
  getEventbyId,
} = require("../Controllers/EventController");
const { isAuthenticatedUser } = require("../Middleware/auth");
const { uploadFileToCloudinary } = require("../Middleware/cloudinary");

// Static / named routes MUST come before /:eventId or they are treated as IDs
router
  .route("/createEvent/:societyId")
  .post(isAuthenticatedUser("admin"), createEvent);
router
  .route("/updateEvent/:eventId")
  .patch(
    isAuthenticatedUser("admin"),
    uploadFileToCloudinary("speakerFiles[0]", "event_speakers"),
    uploadFileToCloudinary("guestFiles[0]", "event_guests"),
    updateEvent
  );
router
  .route("/getEventsForSociety/:societyId")
  .post(isAuthenticatedUser("admin"), getEventsForSociety);
router
  .route("/getUserRegisteredSocietyEvents/:userId")
  .get(isAuthenticatedUser("admin"), getUserRegisteredSocietyEvents);
router
  .route("/getUpcomingEvents")
  .get(isAuthenticatedUser("user"), getUpcomingEvents);
router
  .route("/registerEvent/:eventId")
  .post(isAuthenticatedUser("user"), registerEvent);
router
  .route("/giveFeedback/:eventId")
  .post(isAuthenticatedUser("user"), giveFeedback);
router
  .route("/cancelRegistration/:eventId")
  .put(isAuthenticatedUser("user"), cancelRegistration);
router
  .route("/getAllFeedbacks/:eventId")
  .get(isAuthenticatedUser("admin"), getAllFeedback);

router.get("/events-per-year/:societyId", getEventsOrganizedPerYear);

router.get(
  "/eventsAttended-per-year",
  isAuthenticatedUser("user"),
  getEventsAttendedPerSociety
);

// Parametric routes last
router
  .route("/:eventId")
  .delete(isAuthenticatedUser("admin"), deleteEvent)
  .get(isAuthenticatedUser("user"), getEventbyId);

module.exports = router;
