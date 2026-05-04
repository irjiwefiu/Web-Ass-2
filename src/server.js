require("dotenv").config(); // Load environment variables
const app = require("./app");
const AppDataSource = require("./config/db");

const PORT = process.env.PORT || 5000;

// Initialize the main production/dev database
AppDataSource.initialize()
  .then(() => {
    console.log("Database connected successfully");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });