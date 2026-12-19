import { body, param } from "express-validator";
// ==========================================
// CREATE CATEGORY
// ==========================================
export const createCategoryValidation = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Category name is required")
        .bail()
        .isLength({ min: 2, max: 100 })
        .withMessage("Category name must be between 2 and 100 characters"),
    body("description")
        .optional()
        .trim()
        .isLength({ max: 500 })
        .withMessage("Description cannot exceed 500 characters"),
    body("image")
        .optional()
        .trim()
        .isURL()
        .withMessage("Image must be a valid URL"),
    body("parentCategory")
        .optional()
        .isMongoId()
        .withMessage("Invalid parent category id"),
];
// ==========================================
// UPDATE CATEGORY
// ==========================================
export const updateCategoryValidation = [
    param("id")
        .notEmpty()
        .withMessage("Category id is required")
        .isMongoId()
        .withMessage("Invalid category id"),
    body("name")
        .optional()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage("Category name must be between 2 and 100 characters"),
    body("description")
        .optional()
        .trim()
        .isLength({ max: 500 })
        .withMessage("Description cannot exceed 500 characters"),
    body("image")
        .optional()
        .trim()
        .isURL()
        .withMessage("Image must be a valid URL"),
    body("parentCategory")
        .optional()
        .isMongoId()
        .withMessage("Invalid parent category id"),
];
// ==========================================
// GET BY ID / DELETE
// ==========================================
export const categoryIdValidation = [
    param("id")
        .notEmpty()
        .withMessage("Category id is required")
        .isMongoId()
        .withMessage("Invalid category id"),
];
