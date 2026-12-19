import Role from "../models/Role.model.js";
import * as constants from "../utils/constants.js";
const roles = [
    {
        roleCode: constants.ROLE.SUPER_ADMIN,
        name: "super duper admin",
        description: "Super Administrator",
        priority: 100,
        isSystem: true,
    },
    {
        roleCode: constants.ROLE.ADMIN,
        name: "sirf admin",
        description: "System Administrator",
        priority: 99,
        isSystem: true,
    },
    {
        roleCode: constants.ROLE.MANAGER,
        name: "fuddu sa manager",
        description: "Manager",
        priority: 98,
        isSystem: true,
    },
    {
        roleCode: constants.ROLE.CUSTOMER,
        name: "customer",
        description: "Application User",
        priority: 1,
        isSystem: true,
    },
    {
        roleCode: constants.ROLE.VENDOR,
        name: "dukandaar",
        description: "Vendor",
        priority: 2,
        isSystem: true,
    }
];
export const seedRoles = async () => {
    try {
        for (const role of roles) {
            const exists = await Role.findOne({
                name: role.name,
                "audit.isDeleted": false,
            });
            if (!exists) {
                await Role.create(role);
                console.log(`✅ ${role.name} inserted`);
            }
            else {
                console.log(`ℹ️ ${role.name} already exists`);
            }
        }
        console.log("🎉 Roles seeded successfully.");
    }
    catch (error) {
        console.error("❌ Error while seeding roles:", error);
        throw error;
    }
};
