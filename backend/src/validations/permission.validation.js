import { body, param } from "express-validator";
// ==========================================
// CREATE PERMISSION
// ==========================================
export const createPermissionValidation = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("PERMISSION_NAME_REQUIRED")
        .isString()
        .withMessage("PERMISSION_NAME_MUST_BE_STRING")
        .isLength({ min: 2, max: 100 })
        .withMessage("INVALID_PERMISSION_NAME"),
    body("code")
        .trim()
        .notEmpty()
        .withMessage("PERMISSION_CODE_REQUIRED")
        .isString()
        .withMessage("PERMISSION_CODE_MUST_BE_STRING")
        .isLength({ min: 2, max: 100 })
        .withMessage("INVALID_PERMISSION_CODE")
        .matches(/^[A-Z_]+$/)
        .withMessage("INVALID_PERMISSION_CODE_FORMAT"),
    body("description")
        .optional()
        .trim()
        .isString()
        .withMessage("PERMISSION_DESCRIPTION_MUST_BE_STRING")
        .isLength({ max: 500 })
        .withMessage("PERMISSION_DESCRIPTION_TOO_LONG"),
];
// ==========================================
// GET PERMISSION BY ID
// ==========================================
export const getPermissionByIdValidation = [
    param("id")
        .notEmpty()
        .withMessage("PERMISSION_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_PERMISSION_ID"),
];
// ==========================================
// UPDATE PERMISSION
// ==========================================
export const updatePermissionValidation = [
    param("id")
        .notEmpty()
        .withMessage("PERMISSION_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_PERMISSION_ID"),
    body("name")
        .optional()
        .trim()
        .isString()
        .withMessage("PERMISSION_NAME_MUST_BE_STRING")
        .isLength({ min: 2, max: 100 })
        .withMessage("INVALID_PERMISSION_NAME"),
    body("code")
        .optional()
        .trim()
        .isString()
        .withMessage("PERMISSION_CODE_MUST_BE_STRING")
        .isLength({ min: 2, max: 100 })
        .withMessage("INVALID_PERMISSION_CODE")
        .matches(/^[A-Z_]+$/)
        .withMessage("INVALID_PERMISSION_CODE_FORMAT"),
    body("description")
        .optional()
        .trim()
        .isString()
        .withMessage("PERMISSION_DESCRIPTION_MUST_BE_STRING")
        .isLength({ max: 500 })
        .withMessage("PERMISSION_DESCRIPTION_TOO_LONG"),
];
// ==========================================
// DELETE PERMISSION
// ==========================================
export const deletePermissionValidation = [
    param("id")
        .notEmpty()
        .withMessage("PERMISSION_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_PERMISSION_ID"),
];
