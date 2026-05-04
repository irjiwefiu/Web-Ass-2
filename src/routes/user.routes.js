const express = require("express");
const router = express.Router();
const { registerUser } = require("../controllers/user.controller");

// Maps the POST request to the controller function
router.post("/users", registerUser);

// CRITICAL: This must be here for app.js to work
module.exports = router;