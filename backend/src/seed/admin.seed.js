import bcrypt from "bcrypt";
import User from "../models/User.js";
import roleRepository from "../repositories/role.repository.js";
import { throwAppError } from "../utils/throwError.js";
export const seedAdmin = async () => {
    const role = await roleRepository.findByRoleCode("SUPER_ADMIN");
    if (!role) {
        throwAppError("NOT_FOUND");
    }
    const exists = await User.findOne({ roleId: role.id, isDeleted: false });
    if (exists) {
        console.log("Admin user already exists.");
        return;
    }
    const password = "admin123";
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
        roleCode: "SUPER_ADMIN",
        username: "superadmin",
        firstName: "Super",
        lastName: "Admin",
        email: "superadmin@gmail.com",
        password: hashedPassword,
        roleId: role.id,
        audit: {},
    });
    console.log("Admin user seeded successfully.");
    return user;
};
