import mongoose from "mongoose";
import dotenv from "dotenv";
import { seedRoles } from "./role.seed.js";
import { seedPermissions } from "./permission.seed.js";
import { seedRolePermissions } from "./rolePermission.seed.js";
import { seedAdmin } from "./admin.seed.js";
dotenv.config({
    path: "./.env.local"
});
const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("✅ MongoDB Connected");
        // Step 1: Roles
        await seedRoles();
        // Step 2: Permissions
        await seedPermissions();
        // Step 3: Role-Permission Mapping
        await seedRolePermissions();
        // Step 4: Admin User
        await seedAdmin();
        console.log("🎉 Database Seeded Successfully");
        process.exit(0);
    }
    catch (error) {
        console.error("❌ Seeding Failed:", error);
        process.exit(1);
    }
};
seed();
