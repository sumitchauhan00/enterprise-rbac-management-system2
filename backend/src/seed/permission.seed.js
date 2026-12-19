import Permission from "../models/permission.model.js";
const permissions = [
    // Product
    {
        name: "Create Product",
        code: "CREATE_PRODUCT",
        module: "Product",
    },
    {
        name: "Update Product",
        code: "UPDATE_PRODUCT",
        module: "Product",
    },
    {
        name: "Delete Product",
        code: "DELETE_PRODUCT",
        module: "Product",
    },
    {
        name: "View Product",
        code: "VIEW_PRODUCT",
        module: "Product",
    },
    // Category
    {
        name: "Create Category",
        code: "CREATE_CATEGORY",
        module: "Category",
    },
    {
        name: "Update Category",
        code: "UPDATE_CATEGORY",
        module: "Category",
    },
    {
        name: "Delete Category",
        code: "DELETE_CATEGORY",
        module: "Category",
    },
    {
        name: "View Category",
        code: "VIEW_CATEGORY",
        module: "Category",
    },
    // Role
    {
        name: "Create Role",
        code: "CREATE_ROLE",
        module: "Role",
    },
    {
        name: "Update Role",
        code: "UPDATE_ROLE",
        module: "Role",
    },
    {
        name: "Delete Role",
        code: "DELETE_ROLE",
        module: "Role",
    },
    {
        name: "View Role",
        code: "VIEW_ROLE",
        module: "Role",
    },
    // Permission
    {
        name: "Create Permission",
        code: "CREATE_PERMISSION",
        module: "Permission",
    },
    {
        name: "Update Permission",
        code: "UPDATE_PERMISSION",
        module: "Permission",
    },
    {
        name: "Delete Permission",
        code: "DELETE_PERMISSION",
        module: "Permission",
    },
    {
        name: "View Permission",
        code: "VIEW_PERMISSION",
        module: "Permission",
    },
    // rolePermission
    {
        name: "Create rolePermission",
        code: "CREATE_ROLE_PERMISSION",
        module: "rolePermission",
    },
    {
        name: "Update rolePermission",
        code: "UPDATE_ROLE_PERMISSION",
        module: "rolePermission",
    },
    {
        name: "Delete rolePermission",
        code: "DELETE_ROLE_PERMISSION",
        module: "rolePermission",
    },
    {
        name: "View rolePermission",
        code: "VIEW_ROLE_PERMISSION",
        module: "rolePermission",
    },
    // User
    {
        name: "View User",
        code: "VIEW_USER",
        module: "User",
    },
    {
        name: "Update User",
        code: "UPDATE_USER",
        module: "User",
    },
    {
        name: "Delete User",
        code: "DELETE_USER",
        module: "User",
    }
];
export const seedPermissions = async () => {
    try {
        for (const permission of permissions) {
            const exists = await Permission.findOne({
                code: permission.code,
                "audit.isDeleted": false
            });
            if (!exists) {
                await Permission.create(permission);
                console.log(`✅ ${permission.code} inserted`);
            }
            else {
                console.log(`ℹ️ ${permission.code} already exists`);
            }
        }
        console.log("🎉 Permissions seeded successfully.");
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
