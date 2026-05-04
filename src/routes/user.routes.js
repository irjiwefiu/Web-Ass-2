const express = require("express");
const router = express.Router();
const { registerUser } = require("../controllers/user.controller");

router.post("/users", registerUser);

module.exports = router;