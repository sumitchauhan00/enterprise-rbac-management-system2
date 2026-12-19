import { throwAppError } from "../utils/throwError.js";
import { hashPassword, comparePassword } from "../utils/bcrypt.js";
import { generateToken } from "../utils/jwt.js";
import { generateOTP } from "../utils/otp.js";
import { sendOTPEmail } from "./email.service.js";
import RESPONSE_MESSAGE from "../enums/responseMessage.js";
import refreshTokenService from "../services/refreshToken.service.js";
import { createOTP, findOTPByUserId, updateOTPVerified, deleteOTPByUserId, } from "../repositories/otp.repository.js";
import { createUser, findUserByEmail, findUserByUsername, updatePassword, findUserById } from "../repositories/user.repository.js";
import roleRepository from "../repositories/role.repository.js";
// ==========================================
// REGISTER SERVICE
// ==========================================
// ==========================================
// REGISTER SERVICE
// ==========================================
export const registerService = async (data) => {
    const { username, firstName, lastName, email, password, role, phoneNumber } = data;
    if (phoneNumber < 10) {
        throwAppError("INVALID_PHONE_NUMBER");
    }
    if (!username || !firstName || !lastName || !email || !password) {
        throwAppError("BAD_REQUEST");
    }
    const emailExists = await findUserByEmail(email);
    if (emailExists) {
        throwAppError("USER_ALREADY_EXISTS");
    }
    const usernameExists = await findUserByUsername(username);
    if (usernameExists) {
        throwAppError("USER_ALREADY_EXISTS");
    }
    const hashedPassword = await hashPassword(password);
    // Default Role
    let roleCode = "CUSTOMER";
    // Agar role bheja hai to validate karo
    if (role) {
        roleCode = role.toUpperCase();
        const allowedRoles = ["CUSTOMER", "VENDOR"];
        if (!allowedRoles.includes(roleCode)) {
            throwAppError("INVALID_ROLE");
        }
    }
    const selectedRole = await roleRepository.findByRoleCode(roleCode);
    if (!selectedRole) {
        throwAppError("ROLE_NOT_FOUND");
    }
    const user = await createUser({
        username,
        firstName,
        lastName,
        email,
        phoneNumber,
        password: hashedPassword,
        roleId: selectedRole._id,
        roleCode: selectedRole.roleCode
    });
    return user;
};
// ==========================================
// LOGIN SERVICE
// ==========================================
export const loginService = async ({ email, password }) => {
    //  console.log(email)
    if (!email || !password) {
        throwAppError("BAD_REQUEST");
    }
    const user = await findUserByEmail(email);
    if (!user) {
        throwAppError("USER_NOT_FOUND");
    }
    if (!user.password) {
        throwAppError("USER_NOT_FOUND");
    }
    const isPasswordMatched = await comparePassword(password, user.password);
    if (!isPasswordMatched) {
        throwAppError("INVALID_CREDENTIALS");
    }
    const token = generateToken({ id: user._id, email: user.email, roleId: user.roleId._id,
        priority: user.roleId.priority, roleCode: user.roleId.roleCode
    });
    // GENERATE REFRESH TOKEN
    const refreshToken = await refreshTokenService.createRefreshToken(user._id.toString());
    const userData = user.toObject();
    delete userData.password;
    return {
        user: userData,
        token,
        refreshToken: refreshToken.token
    };
};
// ==========================================
// FORGOT PASSWORD SERVICE
// ==========================================
export const forgotPasswordService = async ({ email }) => {
    if (!email) {
        throwAppError("BAD_REQUEST");
    }
    const user = await findUserByEmail(email);
    if (!user) {
        throwAppError("USER_NOT_FOUND");
    }
    await deleteOTPByUserId(user.id);
    const otp = generateOTP();
    await createOTP({
        userId: user.id,
        otp,
        expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });
    await sendOTPEmail(user.email, otp);
    return {
        message: RESPONSE_MESSAGE.OTP.SENT,
    };
};
// ==========================================
// VERIFY OTP SERVICE
// ==========================================
export const verifyOTPService = async ({ email, otp }) => {
    if (!email || !otp || String(otp).trim() === "") {
        throwAppError("BAD_REQUEST");
    }
    const user = await findUserByEmail(email);
    if (!user) {
        throwAppError("USER_NOT_FOUND");
    }
    const otpRecord = await findOTPByUserId(user._id);
    if (!otpRecord) {
        throwAppError("OTP_NOT_FOUND");
    }
    const { expiresAt, otp: otpValue, verified } = otpRecord;
    if (new Date() > new Date(expiresAt)) {
        throwAppError("OTP_EXPIRED");
    }
    if (otpValue !== String(otp).trim()) {
        throwAppError("INVALID_OTP");
    }
    if (verified) {
        throwAppError("OTP_ALREADY_VERIFIED");
    }
    await updateOTPVerified(user._id);
    return {
        message: RESPONSE_MESSAGE.OTP.VERIFIED,
    };
};
// ==========================================
// RESET PASSWORD SERVICE
// ==========================================
export const resetPasswordService = async ({ email, newPassword, confirmPassword }) => {
    if (!email || !newPassword || !confirmPassword) {
        throwAppError("BAD_REQUEST");
    }
    if (newPassword !== confirmPassword) {
        throwAppError("BAD_REQUEST");
    }
    const user = await findUserByEmail(email);
    if (!user) {
        throwAppError("USER_NOT_FOUND");
    }
    const otpRecord = await findOTPByUserId(user._id);
    if (!otpRecord) {
        throwAppError("OTP_NOT_FOUND");
    }
    const { verified } = otpRecord;
    if (!verified) {
        throwAppError("FORBIDDEN");
    }
    const hashedPassword = await hashPassword(newPassword);
    await updatePassword(user._id, hashedPassword);
    await deleteOTPByUserId(user._id);
    return {
        message: RESPONSE_MESSAGE.AUTH.PASSWORD_RESET_SUCCESS,
    };
};
// ==========================================
// REFRESH ACCESS TOKEN SERVICE
// ==========================================
export const refreshAccessTokenService = async (refreshToken) => {
    // ==========================================
    // VALIDATE INPUT
    // ==========================================
    if (!refreshToken) {
        throwAppError("INVALID_REFRESH_TOKEN");
    }
    // ==========================================
    // VERIFY REFRESH TOKEN
    // ==========================================
    const storedToken = await refreshTokenService.verifyRefreshToken(refreshToken);
    // ==========================================
    // FIND USER
    // ==========================================
    const user = await findUserById(storedToken.userId.toString());
    if (!user) {
        throwAppError("USER_NOT_FOUND");
    }
    // ==========================================
    // GENERATE NEW ACCESS TOKEN
    // ==========================================
    const token = generateToken({
        id: user._id,
        email: user.email,
        roleId: user.roleId._id,
        priority: user.roleId.priority,
        roleCode: user.roleId.roleCode
    });
    return {
        token
    };
};
