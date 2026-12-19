import { body, param } from "express-validator";
// ==========================================
// CREATE ROLE PERMISSION
// ==========================================
export const assignPermissionValidation = [
    body("roleId")
        .notEmpty()
        .withMessage("ROLE_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_ROLE_ID"),
    body("permissionId")
        .notEmpty()
        .withMessage("PERMISSION_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_PERMISSION_ID"),
];
// ==========================================
// GET ROLE PERMISSION BY ID
// ==========================================
export const getRolePermissionByIdValidation = [
    param("id")
        .notEmpty()
        .withMessage("ROLE_PERMISSION_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_ROLE_PERMISSION_ID"),
];
// ==========================================
// UPDATE ROLE PERMISSION
// ==========================================
export const updateRolePermissionValidation = [
    param("id")
        .notEmpty()
        .withMessage("ROLE_PERMISSION_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_ROLE_PERMISSION_ID"),
    body("roleId")
        .optional()
        .isMongoId()
        .withMessage("INVALID_ROLE_ID"),
    body("permissionId")
        .optional()
        .isMongoId()
        .withMessage("INVALID_PERMISSION_ID"),
];
// ==========================================
// DELETE ROLE PERMISSION
// ==========================================
export const removePermissionValidation = [
    param("id")
        .notEmpty()
        .withMessage("ROLE_PERMISSION_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_ROLE_PERMISSION_ID"),
];
// ==========================================
// UPDATE PERMISSION MATRIX
// ==========================================
export const updatePermissionMatrixValidation = [
    body("roleId")
        .notEmpty()
        .withMessage("Role id is required")
        .isMongoId()
        .withMessage("Invalid role id"),
    body("permissionId")
        .notEmpty()
        .withMessage("Permission id is required")
        .isMongoId()
        .withMessage("Invalid permission id"),
    body("assigned")
        .notEmpty()
        .withMessage("Assigned is required")
        .isBoolean()
        .withMessage("Assigned must be a boolean")
];
