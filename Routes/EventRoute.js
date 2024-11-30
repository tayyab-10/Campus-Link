const express=require("express");
const router=express.Router();
const { createEvent,deleteEvent,updateEvent, getEventsForSociety, getUserRegisteredSocietyEvents, registerEvent, giveFeedback, cancelRegistration, getAllFeedback } = require("../Controllers/EventController");
const { isAuthenticatedUser } = require("../Middleware/auth");

router.route("/createEvent/:societyId").post(isAuthenticatedUser("admin"),createEvent);
router.route("/deleteEvent/:eventId").delete(isAuthenticatedUser("admin"),deleteEvent);
router.route("/updateEvent/:eventId").patch(isAuthenticatedUser("admin"),updateEvent);
router.route("/getEventsForSociety/:societyId").post(isAuthenticatedUser("admin"),getEventsForSociety);
router.route("/getUserRegisteredSocietyEvents/:userId").get(isAuthenticatedUser("admin"),getUserRegisteredSocietyEvents);
router.route("/registerEvent/:eventId").post(isAuthenticatedUser("user"),registerEvent);
router.route("/giveFeedback/:eventId").post(isAuthenticatedUser("user"),giveFeedback);
router.route("/cancelRegistration/:eventId").put(isAuthenticatedUser("user"),cancelRegistration);
router.route("/getAllFeedbacks/:eventId").get(isAuthenticatedUser("admin"),getAllFeedback);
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
} = require("../Controllers/EventController");
const { isAuthenticatedUser } = require("../Middleware/auth");

router
  .route("/createEvent/:societyId")
  .post(isAuthenticatedUser("admin"), createEvent);
router
  .route("/deleteEvent/:eventId")
  .delete(isAuthenticatedUser("admin"), deleteEvent);
router
  .route("/updateEvent/:eventId")
  .patch(isAuthenticatedUser("admin"), updateEvent);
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

module.exports = router;
