const express = require("express");
const router = express.Router();
const Volunteer = require("../controllers/Volunteer");

router.post("/post", Volunteer.fetchPost);
router.post("/sendRequests", Volunteer.sendRequests);
router.post("/getAppliedEvent", Volunteer.getAppliedEvent);
router.post("/activityReport", Volunteer.activityReport);
router.post("/ApprovedEvent", Volunteer.ApprovedEvent);

module.exports = router;
