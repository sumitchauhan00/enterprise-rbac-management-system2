import * as userRepo from "../repositories/user.repository.js";
import { throwAppError } from "../utils/throwError.js";
// ==========================================
// GET PROFILE
// ==========================================
export const getProfileService = async (userId) => {
    const user = await userRepo.findActiveUserById(userId);
    if (!user) {
        throwAppError("USER_NOT_FOUND");
    }
    return user;
};
// ==========================================
// UPDATE PROFILE
// ==========================================
export const updateProfileService = async (userId, data) => {
    const user = await userRepo.findActiveUserById(userId);
    if (!user) {
        throwAppError("USER_NOT_FOUND");
    }
    const { username, firstName, lastName } = data;
    if (username === user.username &&
        firstName === user.firstName &&
        lastName === user.lastName) {
        throwAppError("NO_CHANGES_DETECTED");
    }
    return await userRepo.updateUser(userId, {
        username,
        firstName,
        lastName,
        "audit.updatedBy": userId
    });
};
// ==========================================
// DELETE MY OWN ACCOUNT
// ==========================================
export const deleteMyOwnAccountService = async (userId) => {
    const user = await userRepo.findActiveUserById(userId);
    if (!user) {
        throwAppError("USER_NOT_FOUND");
    }
    return await userRepo.softDeleteUser(userId, userId);
};
// ==========================================
// UPDATE PROFILE PICTURE
// ==========================================
export const updateProfilePictureService = async (userId, file) => {
    if (!file) {
        throwAppError("FILE_REQUIRED");
    }
    const user = await userRepo.findActiveUserById(userId);
    if (!user) {
        throwAppError("USER_NOT_FOUND");
    }
    const relativePath = file.path.replace(/\\/g, "/");
    return await userRepo.updateProfilePicture(userId, relativePath);
};
