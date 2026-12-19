import { getProfileService, updateProfileService, updateProfilePictureService, deleteMyOwnAccountService } from "../services/user.service.js";
import HTTP_STATUS from "../enums/httpStatus.enum.js";
import RESPONSE_MESSAGE from "../enums/responseMessage.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import { getMessage } from "../utils/translation.js";
// ==========================
// Get Profile
// ==========================
export const getProfileController = async (req, res, next) => {
    try {
        const user = await getProfileService(req.user.id);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.USER.FOUND, req), user));
    }
    catch (error) {
        next(error);
    }
};
// ==========================
// Update Profile
// ==========================
export const updateProfileController = async (req, res, next) => {
    try {
        const result = await updateProfileService(req.user.id, req.body);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.USER.PROFILE_UPDATED, req), result));
    }
    catch (error) {
        next(error);
    }
};
//delete my own account soft delete
export const deleteMyOwnAccount = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const result = await deleteMyOwnAccountService(userId);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.USER.DELETED, req), result));
    }
    catch (error) {
        next(error);
    }
};
// ==========================
// Update Profile Picture
// ==========================
export const updateProfilePictureController = async (req, res, next) => {
    try {
        if (!req.file) {
            throw new ApiError(HTTP_STATUS.BAD_REQUEST, RESPONSE_MESSAGE.FILE.REQUIRED);
        }
        const result = await updateProfilePictureService(req.user.id, req.file);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.USER.PROFILE_PICTURE_UPDATED, req), result));
    }
    catch (error) {
        next(error);
    }
};
