const express = require("express");
const userRoutes = require("./routes/user.routes");

const app = express();

app.use(express.json()); // Middleware to parse JSON bodies
app.use(userRoutes);     // User-specific routes (e.g., POST /users)

module.exports = app;