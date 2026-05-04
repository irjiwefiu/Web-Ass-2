const AppDataSource = require("../config/db");
const TestDataSource = require("../../tests/setup/test-db");

const createUser = async (userData) => {
  // Logic to select the active connection (Test vs Production)
  const dataSource = TestDataSource.isInitialized ? TestDataSource : AppDataSource;
  
  if (!dataSource.isInitialized) {
    throw new Error("DataSource is not initialized. Check your server or test setup.");
  }

  const userRepository = dataSource.getRepository("User");
  
  // Create a new entity instance and save it to the DB
  const newUser = userRepository.create(userData);
  return await userRepository.save(newUser);
};

module.exports = { createUser };