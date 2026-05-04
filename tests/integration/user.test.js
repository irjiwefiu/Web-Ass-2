const http = require("http");
const assert = require("assert");

const app = require("../../src/app");
const TestDataSource = require("../setup/test-db");
const cleanDB = require("../setup/cleanup");

let server;

describe("POST /users", () => {

  before(async () => {
    await TestDataSource.initialize();

    // Start server manually for testing
    server = app.listen(4000);
  });

  afterEach(async () => {
    await cleanDB();
  });

  after(async () => {
    await TestDataSource.destroy();
    server.close();
  });

  it("should create a new user in DB", (done) => {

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
        "Content-Length": data.length
      }
    };

    const req = http.request(options, (res) => {
      let body = "";

      res.on("data", chunk => {
        body += chunk;
      });

      res.on("end", async () => {
        const parsed = JSON.parse(body);

        // Assertions (manual)
        assert.strictEqual(res.statusCode, 201);
        assert.ok(parsed.id);
        assert.strictEqual(parsed.email, "test@example.com");

        // DB verification
        const repo = TestDataSource.getRepository("User");
        const user = await repo.findOneBy({ email: "test@example.com" });

        assert.ok(user);

        done();
      });
    });

    req.on("error", (err) => {
      done(err);
    });

    req.write(data);
    req.end();
  });
});