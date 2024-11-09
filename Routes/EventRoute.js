const express=require("express");
const router=express.Router();
const { createEvent,deleteEvent,updateEvent, getEventsForSociety } = require("../Controllers/EventController");
const { isAuthenticatedUser } = require("../Middleware/auth");

router.route("/createEvent/:societyId").post(isAuthenticatedUser("admin"),createEvent);
router.route("/deleteEvent/:eventId").delete(isAuthenticatedUser("admin"),deleteEvent);
router.route("/updateEvent/:eventId").patch(isAuthenticatedUser("admin"),updateEvent);
router.route("/getEventsForSociety/:societyId").post(isAuthenticatedUser("admin"),getEventsForSociety);



module.exports =router;