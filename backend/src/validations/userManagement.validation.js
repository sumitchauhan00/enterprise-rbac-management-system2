import { body, param, query } from "express-validator";
// ==========================================
// CREATE USER
// POST /api/users
// ==========================================
export const createUserValidation = [
    body("username")
        .trim()
        .notEmpty()
        .withMessage("USERNAME_REQUIRED")
        .isString()
        .withMessage("USERNAME_MUST_BE_STRING")
        .isLength({ min: 3, max: 50 })
        .withMessage("INVALID_USERNAME"),
    body("email")
        .trim()
        .notEmpty()
        .withMessage("EMAIL_REQUIRED")
        .isEmail()
        .withMessage("INVALID_EMAIL")
        .normalizeEmail(),
    body("password")
        .notEmpty()
        .withMessage("PASSWORD_REQUIRED")
        .isString()
        .withMessage("PASSWORD_MUST_BE_STRING")
        .isLength({ min: 8, max: 100 })
        .withMessage("INVALID_PASSWORD"),
    body("roleId")
        .notEmpty()
        .withMessage("ROLE_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_ROLE_ID"),
];
// ==========================================
// GET ALL USERS
// GET /api/users
// ==========================================
export const getUsersValidation = [
    query("page")
        .optional()
        .isInt({ min: 1 })
        .withMessage("INVALID_PAGE"),
    query("limit")
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage("INVALID_LIMIT"),
    query("search")
        .optional()
        .trim()
        .isString()
        .withMessage("INVALID_SEARCH"),
];
// ==========================================
// GET USER BY ID
// GET /api/users/:id
// ==========================================
export const getUserByIdValidation = [
    param("id")
        .notEmpty()
        .withMessage("USER_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_USER_ID"),
];
// ==========================================
// UPDATE USER
// PUT /api/users/:id
// ==========================================
export const updateUserValidation = [
    param("id")
        .notEmpty()
        .withMessage("USER_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_USER_ID"),
    body("username")
        .optional()
        .trim()
        .isString()
        .withMessage("USERNAME_MUST_BE_STRING")
        .isLength({ min: 3, max: 50 })
        .withMessage("INVALID_USERNAME"),
    body("email")
        .optional()
        .trim()
        .isEmail()
        .withMessage("INVALID_EMAIL")
        .normalizeEmail(),
    body("firstName")
        .optional()
        .trim()
        .isString()
        .withMessage("FIRST_NAME_MUST_BE_STRING")
        .isLength({ min: 1, max: 50 })
        .withMessage("INVALID_FIRST_NAME"),
    body("lastName")
        .optional()
        .trim()
        .isString()
        .withMessage("LAST_NAME_MUST_BE_STRING")
        .isLength({ min: 1, max: 50 })
        .withMessage("INVALID_LAST_NAME"),
];
// ==========================================
// DELETE USER
// DELETE /api/users/:id
// ==========================================
export const deleteUserValidation = [
    param("id")
        .notEmpty()
        .withMessage("USER_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_USER_ID"),
];
// ==========================================
// RESTORE USER
// PATCH /api/users/:id/restore
// ==========================================
export const restoreUserValidation = [
    param("id")
        .notEmpty()
        .withMessage("USER_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_USER_ID"),
];
// ==========================================
// ACTIVATE USER
// PATCH /api/users/:id/activate
// ==========================================
export const activateUserValidation = [
    param("id")
        .notEmpty()
        .withMessage("USER_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_USER_ID"),
];
// ==========================================
// DEACTIVATE USER
// PATCH /api/users/:id/deactivate
// ==========================================
export const deactivateUserValidation = [
    param("id")
        .notEmpty()
        .withMessage("USER_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_USER_ID"),
];
// ==========================================
// ASSIGN ROLE
// PATCH /api/users/:id/assign-role
// ==========================================
export const assignRoleValidation = [
    param("id")
        .notEmpty()
        .withMessage("USER_ID_REQUIRED")
        .isMongoId()
        .withMessage("INVALID_USER_ID"),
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
];
