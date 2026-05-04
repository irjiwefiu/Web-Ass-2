const app = require("./app");
const AppDataSource = require("./config/db");

const PORT = process.env.PORT || 5000;

AppDataSource.initialize()
  .then(() => {
    console.log("DB connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => console.error(err));