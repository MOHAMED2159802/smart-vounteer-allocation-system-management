const express = require("express");
const router = express.Router();
const Users = require("../controllers/User");

router.post("/", Users.login);
router.post("/addUser", Users.signup);
router.post("/updateData",Users.updateData);

module.exports = router;
