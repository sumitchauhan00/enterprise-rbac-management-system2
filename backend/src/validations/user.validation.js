import { body } from "express-validator";
export const updateProfileValidation = [
    body("username")
        .trim()
        .notEmpty()
        .withMessage("Username is required")
        .isLength({ min: 3, max: 20 })
        .withMessage("Username must be between 3 and 20 characters"),
    body("firstName")
        .trim()
        .notEmpty()
        .withMessage("First name is required"),
    body("lastName")
        .trim()
        .notEmpty()
        .withMessage("Last name is required"),
];
