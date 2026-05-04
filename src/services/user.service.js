const AppDataSource = require("../config/db");

const createUser = async (data) => {
  const repo = AppDataSource.getRepository("User");
  const user = repo.create(data);
  return await repo.save(user);
};

module.exports = { createUser };