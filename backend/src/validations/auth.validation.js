import { body } from "express-validator";
import * as constants from "../utils/constants.js";
export const registerValidation = [
    body("role")
        .optional()
        .trim()
        .customSanitizer((value) => value.toUpperCase())
        .isIn([
        constants.ROLE.CUSTOMER,
        constants.ROLE.VENDOR,
    ])
        .withMessage("Invalid role"),
    body("username")
        .trim()
        .notEmpty()
        .withMessage("Username is required").bail()
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage('Username can only contain letters, numbers, and underscores!')
        .isLength({ min: 3, max: 20 })
        .withMessage("Username must be between 3 and 20 characters").escape()
        .toLowerCase(),
    body("firstName")
        .trim()
        .notEmpty()
        .withMessage("First name is required").bail()
        .isLength({ min: 3, max: 20 })
        .withMessage("First name must be between 3 and 20 characters").bail()
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage("First name can only contain letters, numbers, and underscores!"),
    body("lastName")
        .trim()
        .notEmpty()
        .withMessage("Last name is required").bail()
        .isLength({ min: 3, max: 20 })
        .withMessage("Last name must be between 3 and 20 characters").bail()
        .matches(/^[a-zA-Z0-9_]+$/)
        .withMessage("Last name can only contain letters, numbers, and underscores!"),
    body("email")
        .isLength({ max: 256 }).withMessage("maximum character you can use is 256")
        .trim()
        .notEmpty()
        .withMessage("Email is required").bail()
        .isEmail()
        .withMessage("Invalid email address")
        .normalizeEmail(),
    body("phoneNumber")
        .optional()
        .trim()
        .matches(/^\+?[1-9]\d{1,14}$/)
        .withMessage("Invalid phone number format. It should be in E.164 format."),
    body("password")
        .trim()
        .notEmpty()
        .withMessage("Password is required").bail()
        .isLength({ min: 8 })
        .withMessage("Password must be at least 8 characters").bail()
        .matches(/[A-Z]/)
        .withMessage("Password must contain at least one uppercase letter").bail()
        .matches(/[a-z]/)
        .withMessage("Password must contain at least one lowercase letter").bail()
        .matches(/[0-9]/)
        .withMessage("Password must contain at least one number").bail()
        .matches(/[!@#$%^&*]/)
        .withMessage("Password must contain at least one special character"),
];
export const loginValidation = [
    body("email")
        .notEmpty()
        .withMessage("Email is required").bail()
        .isEmail()
        .withMessage("Please enter a valid email"),
    body("password")
        .notEmpty()
        .withMessage("Password is required").bail()
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters")
];
export const forgotPasswordValidation = [
    body("email")
        .notEmpty()
        .withMessage("Email is required").bail()
        .isEmail()
        .withMessage("Invalid email")
];
export const verifyOTPValidation = [
    body("email")
        .notEmpty()
        .withMessage("Email is required").bail()
        .isEmail()
        .withMessage("Invalid email"),
    body("otp")
        .notEmpty()
        .withMessage("OTP is required").bail()
        .isLength({ min: 6, max: 6 })
        .withMessage("OTP must be 6 digits")
];
export const resetPasswordValidation = [
    body("email")
        .notEmpty()
        .withMessage("Email is required").bail()
        .isEmail()
        .withMessage("Invalid email"),
    body("newPassword")
        .notEmpty()
        .withMessage("New password is required").bail()
        .isLength({ min: 6, max: 20 })
        .withMessage("Password must be between 6 and 20 characters"),
    body("confirmPassword")
        .notEmpty()
        .withMessage("Confirm password is required")
];
function isIn(arg0) {
    throw new Error("Function not implemented.");
}
