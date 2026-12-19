import OTP from "../models/Otp.model.js";
export const createOTP = async (data) => {
    return await OTP.create(data);
};
export const findOTPByUserId = async (userId) => {
    return await OTP.findOne({ userId });
};
export const deleteOTPByUserId = async (userId) => {
    return await OTP.deleteMany({ userId });
};
export const updateOTPVerified = async (userId) => {
    return await OTP.findOneAndUpdate({ userId }, { verified: true }, { new: true });
};
