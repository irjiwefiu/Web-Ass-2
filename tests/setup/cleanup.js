const TestDataSource = require("./test-db");

const cleanDB = async () => {
  const repo = TestDataSource.getRepository("User");
  await repo.query("DELETE FROM users;");
};

module.exports = cleanDB;