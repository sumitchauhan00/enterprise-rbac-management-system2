import express from "express";
import { register, login, verifyOTPController, forgotPasswordController, resetPasswordController, refreshAccessTokenController, } from "../controllers/auth.controller.js";
import { forgotPasswordValidation, loginValidation, registerValidation, verifyOTPValidation, resetPasswordValidation, } from "../validations/auth.validation.js";
import { validationMiddleware } from "../middlewares/validation.middleware.js";
// import { validationMiddleware } from "../controllers/auth.controller.js"
import { refreshTokenValidation } from "../validations/refreshToken.validation.js";
const router = express.Router();
router.post("/register", registerValidation, validationMiddleware, register);
router.post("/login", loginValidation, validationMiddleware, login);
router.post("/forgot-password", forgotPasswordValidation, validationMiddleware, forgotPasswordController);
router.post("/verify-otp", verifyOTPValidation, validationMiddleware, verifyOTPController);
router.post("/reset-password", resetPasswordValidation, validationMiddleware, resetPasswordController);
router.post("/refresh-token", refreshTokenValidation, validationMiddleware, refreshAccessTokenController);
export default router;
