import Role from "../models/Role.model.js";
import Permission from "../models/permission.model.js";
import RolePermission from "../models/rolePermission.model.js";
import * as constants from "../utils/constants.js";
export const seedRolePermissions = async () => {
    try {
        const superAdminRole = await Role.findOne({
            roleCode: constants.ROLE.SUPER_ADMIN,
        });
        const adminRole = await Role.findOne({
            roleCode: constants.ROLE.ADMIN,
        });
        const managerRole = await Role.findOne({
            roleCode: constants.ROLE.MANAGER,
        });
        const customerRole = await Role.findOne({
            roleCode: constants.ROLE.CUSTOMER,
        });
        const vendorRole = await Role.findOne({
            roleCode: constants.ROLE.VENDOR,
        });
        if (!superAdminRole ||
            !adminRole ||
            !managerRole ||
            !customerRole ||
            !vendorRole) {
            throw new Error("Roles not found.");
        }
        const permissions = await Permission.find();
        // ============================================
        // SUPER ADMIN -> ALL PERMISSIONS
        // ============================================
        // for (const permission of permissions) {
        //   const exists = await RolePermission.findOne({
        //     roleId: superAdminRole._id,
        //     permissionId: permission._id,
        //   });
        //   if (!exists) {
        //     await RolePermission.create({
        //       roleId: superAdminRole._id,
        //       permissionId: permission._id,
        //       roleCode: superAdminRole.name,
        //       permissionCode: permission.code,
        //     });
        //   }
        // }
        // ============================================
        // ADMIN PERMISSIONS
        // ============================================
        const adminPermissions = [
            //rolePermission
            "CREATE_ROLE_PERMISSION",
            "UPDATE_ROLE_PERMISSION",
            "VIEW_ROLE_PERMISSION",
            "DELETE_ROLE_PERMISSION",
            // User
            "CREATE_USER",
            "UPDATE_USER",
            "DELETE_USER",
            "VIEW_USER",
            // Product
            "CREATE_PRODUCT",
            "UPDATE_PRODUCT",
            "DELETE_PRODUCT",
            "VIEW_PRODUCT",
            // Category
            "CREATE_CATEGORY",
            "UPDATE_CATEGORY",
            "DELETE_CATEGORY",
            "VIEW_CATEGORY",
            // Role
            "CREATE_ROLE",
            "UPDATE_ROLE",
            "DELETE_ROLE",
            "VIEW_ROLE",
            // Permission
            "CREATE_PERMISSION",
            "UPDATE_PERMISSION",
            "DELETE_PERMISSION",
            "VIEW_PERMISSION",
        ];
        for (const code of adminPermissions) {
            const permission = await Permission.findOne({ code });
            if (!permission)
                continue;
            const exists = await RolePermission.findOne({
                roleId: adminRole._id,
                permissionId: permission._id,
            });
            if (!exists) {
                await RolePermission.create({
                    roleId: adminRole._id,
                    roleCode: adminRole.roleCode,
                    permissionId: permission._id,
                    permissionCode: permission.code
                });
            }
        }
        // ============================================
        // MANAGER PERMISSIONS
        // ============================================
        const managerPermissions = [
            "CREATE_PRODUCT",
            "UPDATE_PRODUCT",
            "VIEW_PRODUCT",
            "CREATE_CATEGORY",
            "UPDATE_CATEGORY",
            "VIEW_CATEGORY",
        ];
        for (const code of managerPermissions) {
            const permission = await Permission.findOne({ code });
            if (!permission)
                continue;
            const exists = await RolePermission.findOne({
                roleId: managerRole._id,
                permissionId: permission._id,
            });
            if (!exists) {
                await RolePermission.create({
                    roleId: managerRole._id,
                    roleCode: managerRole.roleCode,
                    permissionId: permission._id,
                    permissionCode: permission.code,
                });
            }
        }
        // ============================================
        // VENDOR PERMISSIONS
        // ============================================
        const vendorPermissions = [
            "CREATE_PRODUCT",
            "UPDATE_PRODUCT",
            "DELETE_PRODUCT",
            "VIEW_PRODUCT",
            "VIEW_CATEGORY",
        ];
        for (const code of vendorPermissions) {
            const permission = await Permission.findOne({ code });
            if (!permission)
                continue;
            const exists = await RolePermission.findOne({
                roleId: vendorRole._id,
                permissionId: permission._id,
            });
            if (!exists) {
                await RolePermission.create({
                    roleId: vendorRole._id,
                    roleCode: vendorRole.roleCode,
                    permissionId: permission._id,
                    permissionCode: permission.code,
                });
            }
        }
        // ============================================
        // CUSTOMER PERMISSIONS
        // ============================================
        const customerPermissions = ["VIEW_PRODUCT", "VIEW_CATEGORY"];
        for (const code of customerPermissions) {
            const permission = await Permission.findOne({ code });
            if (!permission)
                continue;
            const exists = await RolePermission.findOne({
                roleId: customerRole._id,
                permissionId: permission._id,
            });
            if (!exists) {
                await RolePermission.create({
                    roleId: customerRole._id,
                    roleCode: customerRole.roleCode,
                    permissionId: permission._id,
                    permissionCode: permission.code
                });
            }
        }
        console.log("✅ Role Permissions seeded successfully.");
    }
    catch (error) {
        console.error(error);
        throw error;
    }
};
