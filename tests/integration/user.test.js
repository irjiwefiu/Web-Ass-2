const http = require("http");
const assert = require("assert");

const app = require("../../src/app");
const TestDataSource = require("../setup/test-db");
const cleanDB = require("../setup/cleanup");

let server;

describe("POST /users", () => {

  before(async () => {
    // Ensure the data source is initialized before starting the server
    if (!TestDataSource.isInitialized) {
      await TestDataSource.initialize();
    }
    // Start server on port 4000
    server = app.listen(4000);
  });

  afterEach(async () => {
    // Clear the ecommerce_test database tables
    await cleanDB();
  });

  after(async () => {
    // Clean up connections
    await TestDataSource.destroy();
    server.close();
  });

  it("should create a new user in DB", async () => {
    const data = JSON.stringify({
      name: "Hasnain",
      email: "test@example.com",
      password: "123456"
    });

    const options = {
      hostname: "localhost",
      port: 4000,
      path: "/users",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(data)
      }
    };

    await new Promise((resolve, reject) => {
      const req = http.request(options, (res) => {
        let body = "";

        res.on("data", chunk => {
          body += chunk;
        });

        res.on("end", async () => {
          try {
            const parsed = JSON.parse(body);

            // DEBUG: If the test fails with 500, this helps you see the actual error from your Express code
            if (res.statusCode === 500) {
              console.log("\n--- SERVER ERROR LOG ---");
              console.log(parsed);
              console.log("------------------------\n");
            }

            // 1. Check API Response
            assert.strictEqual(res.statusCode, 201, `Expected 201 but got ${res.statusCode}. Error: ${parsed.message || body}`);
            assert.ok(parsed.id, "Response body should contain a user ID");
            assert.strictEqual(parsed.email, "test@example.com");

            // 2. Check Database directly
            const repo = TestDataSource.getRepository("User");
            const user = await repo.findOneBy({ email: "test@example.com" });

            assert.ok(user, "User was not found in the database records");
            
            resolve();
          } catch (err) {
            reject(err);
          }
        });
      });

      req.on("error", (err) => {
        reject(err);
      });

      req.write(data);
      req.end();
    });
  });
});