require("dotenv").config({ path: ".env.test" });
const { DataSource } = require("typeorm");
const User = require("../../src/models/user.model");

const TestDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true,
  entities: [User]
});

module.exports = TestDataSource;