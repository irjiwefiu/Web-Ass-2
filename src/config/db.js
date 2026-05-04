const { DataSource } = require("typeorm");
const User = require("../models/user.model"); // Ensure this path is correct

const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: true, // Auto-creates tables based on entities
    entities: [User],  // CRITICAL: TypeORM needs this to find "User" metadata
});

module.exports = AppDataSource;