 const request = require("supertest");
const app = require("./index");

const mongoose = require("mongoose");
mongoose.connect("mongodb://localhost:27017/devopscse");

describe("GET /", () => {
it("should return 200 as a status and message object", async () => {
const response = await request(app).get("/");
expect(response.statusCode).toBe(200);
 expect(response.body.message).toBe("Welcome to CSE");
 });
});

describe("GET /data/:id", () => {
  it("should return student details", async () => {
    const res = await request(app).get("/data/501");
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("Durga");
  });
});

afterAll(async () => {
  await mongoose.connection.close();
});