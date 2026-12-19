import { body, param } from "express-validator";
export const createProductValidation = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Product name is required"),
    body("description")
        .optional()
        .trim(),
    body("price")
        .notEmpty()
        .withMessage("Price is required")
        .isFloat({ min: 0 })
        .withMessage("Price must be greater than or equal to 0"),
    body("stock")
        .optional()
        .isInt({ min: 0 })
        .withMessage("Stock cannot be negative"),
    body("category")
        .optional()
        .isMongoId()
        .withMessage("Invalid category id"),
];
export const updateProductValidation = [
    param("id")
        .isMongoId()
        .withMessage("Invalid product id"),
    body("name")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Product name cannot be empty"),
    body("price")
        .optional()
        .isFloat({ min: 0 })
        .withMessage("Price must be greater than or equal to 0"),
    body("stock")
        .optional()
        .isInt({ min: 0 })
        .withMessage("Stock cannot be negative"),
    body("category")
        .optional()
        .isMongoId()
        .withMessage("Invalid category id"),
];
export const productIdValidation = [
    param("id")
        .isMongoId()
        .withMessage("Invalid product id"),
];
