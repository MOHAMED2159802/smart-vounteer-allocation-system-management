const express = require("express");
const router = express.Router();
const Organization = require("../controllers/Organization");

router.post("/volunteerList", Organization.volunteerList);
router.post("/createPost",Organization.createPost);
router.post("/prevPost",Organization.prevPost);
router.post("/setVolunteer",Organization.setVolunteer);

module.exports = router;
