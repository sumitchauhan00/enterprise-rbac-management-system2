import { loginService, registerService, forgotPasswordService, verifyOTPService, resetPasswordService, } from "../services/auth.service.js";
import HTTP_STATUS from "../enums/httpStatus.enum.js";
import ApiResponse from "../utils/ApiResponse.js";
import RESPONSE_MESSAGE from "../enums/responseMessage.js";
import { refreshAccessTokenService } from "../services/auth.service.js";
import { getMessage } from "../utils/translation.js";
// ==========================
// Register
// ==========================
export const register = async (req, res, next) => {
    try {
        const user = await registerService(req.body);
        return res.status(HTTP_STATUS.CREATED).json(new ApiResponse(HTTP_STATUS.CREATED, getMessage(RESPONSE_MESSAGE.AUTH.REGISTER_SUCCESS, req), user));
    }
    catch (error) {
        next(error);
    }
};
// ==========================
// Login
// ==========================
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const result = await loginService({ email, password });
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.AUTH.LOGIN_SUCCESS, req), result));
    }
    catch (error) {
        next(error);
    }
};
// ==========================
// Forgot Password
// ==========================
export const forgotPasswordController = async (req, res, next) => {
    try {
        await forgotPasswordService(req.body);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.OTP.SENT, req)));
    }
    catch (error) {
        next(error);
    }
};
// ==========================
// Verify OTP
// ==========================
export const verifyOTPController = async (req, res, next) => {
    try {
        await verifyOTPService(req.body);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.OTP.VERIFIED, req)));
    }
    catch (error) {
        next(error);
    }
};
// ==========================
// Reset Password
// ==========================
export const resetPasswordController = async (req, res, next) => {
    try {
        await resetPasswordService(req.body);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.AUTH.PASSWORD_RESET_SUCCESS, req)));
    }
    catch (error) {
        next(error);
    }
};
// ==========================================
// REFRESH ACCESS TOKEN
// POST /auth/refresh-token
// ==========================================
export const refreshAccessTokenController = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        const data = await refreshAccessTokenService(refreshToken);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.AUTH.TOKEN_REFRESHED, req), data));
    }
    catch (error) {
        next(error);
    }
};
