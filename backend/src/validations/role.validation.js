import { body, param } from "express-validator";
// ==========================================
// CREATE ROLE
// ==========================================
export const createRoleValidation = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("ROLE_NAME_REQUIRED")
        .isString()
        .withMessage("ROLE_NAME_MUST_BE_STRING")
        .isLength({ min: 2, max: 50 })
        .withMessage("INVALID_ROLE_NAME"),
    body("roleCode")
        .trim()
        .notEmpty()
        .withMessage("ROLE_CODE_REQUIRED")
        .isString()
        .withMessage("ROLE_CODE_MUST_BE_STRING")
        .isLength({ min: 2, max: 50 })
        .withMessage("INVALID_ROLE_CODE")
        .matches(/^[A-Z_]+$/)
        .withMessage("INVALID_ROLE_CODE_FORMAT"),
    body("priority")
        .notEmpty()
        .withMessage("ROLE_PRIORITY_REQUIRED")
        .isInt({ min: 0 })
        .withMessage("INVALID_ROLE_PRIORITY"),
    body("description")
        .optional()
        .trim()
        .isString()
        .withMessage("ROLE_DESCRIPTION_MUST_BE_STRING")
        .isLength({ max: 500 })
        .withMessage("ROLE_DESCRIPTION_TOO_LONG"),
    body("isSystem")
        .optional()
        .isBoolean()
        .withMessage("INVALID_SYSTEM_ROLE_VALUE"),
];
// ==========================================
// GET ROLE BY ID
// ==========================================
export const getRoleByIdValidation = [
    param("id")
        .notEmpty()
        .withMessage("ROLE_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_ROLE_ID"),
];
// ==========================================
// UPDATE ROLE
// ==========================================
export const updateRoleValidation = [
    param("id")
        .notEmpty()
        .withMessage("ROLE_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_ROLE_ID"),
    body("name")
        .optional()
        .trim()
        .isString()
        .withMessage("ROLE_NAME_MUST_BE_STRING")
        .isLength({ min: 2, max: 50 })
        .withMessage("INVALID_ROLE_NAME"),
    body("roleCode")
        .optional()
        .trim()
        .isString()
        .withMessage("ROLE_CODE_MUST_BE_STRING")
        .isLength({ min: 2, max: 50 })
        .withMessage("INVALID_ROLE_CODE")
        .matches(/^[A-Z_]+$/)
        .withMessage("INVALID_ROLE_CODE_FORMAT"),
    body("priority")
        .optional()
        .isInt({ min: 0 })
        .withMessage("INVALID_ROLE_PRIORITY"),
    body("description")
        .optional()
        .trim()
        .isString()
        .withMessage("ROLE_DESCRIPTION_MUST_BE_STRING")
        .isLength({ max: 500 })
        .withMessage("ROLE_DESCRIPTION_TOO_LONG"),
];
// ==========================================
// DELETE ROLE
// ==========================================
export const deleteRoleValidation = [
    param("id")
        .notEmpty()
        .withMessage("ROLE_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_ROLE_ID"),
];
