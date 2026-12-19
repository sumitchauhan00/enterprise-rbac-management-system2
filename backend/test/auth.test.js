import "dotenv/config";
console.log(process.env.MONGO_URI);
import request from "supertest";
import { beforeAll, afterAll, describe, expect, it } from "vitest";
import app from "../src/app.js";
import connectDB from "../src/config/database.js";
import User from "../src/models/User.js";
beforeAll(async () => {
    await connectDB();
});
afterAll(async () => {
    await User.deleteMany({
        email: {
            $in: [
                "customer@test.com",
                "vendor@test.com",
                "duplicate@test.com"
            ]
        }
    });
});
describe("Register API", () => {
    const customer = {
        username: "customer123",
        firstName: "Sumit",
        lastName: "Chauhan",
        email: "customer@test.com",
        phoneNumber: "9876543210",
        password: "Password@123"
    };
    const vendor = {
        username: "vendor123",
        firstName: "Vendor",
        lastName: "Test",
        email: "vendor@test.com",
        phoneNumber: "9876543211",
        password: "Password@123",
        role: "VENDOR"
    };
    it("should register customer successfully", async () => {
        const res = await request(app)
            .post("/api/auth/register")
            .send(customer);
        expect(res.status).toBe(201);
        expect(res.body.success).toBe(true);
        expect(res.body.data.email)
            .toBe(customer.email);
    });
    it("should register vendor successfully", async () => {
        const res = await request(app)
            .post("/api/auth/register")
            .send(vendor);
        expect(res.status).toBe(201);
        expect(res.body.success).toBe(true);
    });
});
