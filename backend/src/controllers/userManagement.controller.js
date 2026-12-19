import HTTP_STATUS from "../enums/httpStatus.enum.js";
import RESPONSE_MESSAGE from "../enums/responseMessage.js";
import ApiResponse from "../utils/ApiResponse.js";
import { getMessage } from "../utils/translation.js";
import * as userManagementService from "../services/userManagement.service.js";
// ==========================================
// CREATE USER
// ==========================================
export const createUserController = async (req, res, next) => {
    try {
        const result = await userManagementService.createUserService(req.body, req.user);
        return res.status(HTTP_STATUS.CREATED).json(new ApiResponse(HTTP_STATUS.CREATED, getMessage(RESPONSE_MESSAGE.USER.CREATED, req), result));
    }
    catch (error) {
        next(error);
    }
};
// ==========================================
// GET USER BY ID
// ==========================================
export const getUserByIdController = async (req, res, next) => {
    try {
        const result = await userManagementService.getUserByIdService(req.params.id);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.USER.FOUND, req), result));
    }
    catch (error) {
        next(error);
    }
};
// ==========================================
// GET USERS
// ==========================================
export const getUsersController = async (req, res, next) => {
    try {
        const result = await userManagementService.getUsersService(req.query);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.USER.FETCHED_ALL, req), result));
    }
    catch (error) {
        next(error);
    }
};
// ==========================================
// UPDATE USER
// ==========================================
export const updateUserController = async (req, res, next) => {
    try {
        const result = await userManagementService.updateUserService(req.params.id, req.body, req.user);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.USER.UPDATED, req), result));
    }
    catch (error) {
        next(error);
    }
};
// ==========================================
// DELETE USER
// ==========================================
export const deleteUserController = async (req, res, next) => {
    try {
        const result = await userManagementService.deleteUserService(req.params.id, req.user);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.USER.DELETED, req), result));
    }
    catch (error) {
        next(error);
    }
};
// ==========================================
// RESTORE USER
// ==========================================
export const restoreUserController = async (req, res, next) => {
    try {
        const result = await userManagementService.restoreUserService(req.params.id, req.user);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.USER.UPDATED, req), result));
    }
    catch (error) {
        next(error);
    }
};
// ==========================================
// ACTIVATE USER
// ==========================================
export const activateUserController = async (req, res, next) => {
    try {
        const result = await userManagementService.activateUserService(req.params.id, req.user);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.USER.ACTIVATED, req), result));
    }
    catch (error) {
        next(error);
    }
};
// ==========================================
// DEACTIVATE USER
// ==========================================
export const deactivateUserController = async (req, res, next) => {
    try {
        const result = await userManagementService.deactivateUserService(req.params.id, req.user);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.USER.DEACTIVATED, req), result));
    }
    catch (error) {
        next(error);
    }
};
// ==========================================
// ASSIGN ROLE
// ==========================================
export const assignRoleController = async (req, res, next) => {
    try {
        const result = await userManagementService.assignRoleService(req.params.id, req.body.roleCode, req.user);
        return res.status(HTTP_STATUS.OK).json(new ApiResponse(HTTP_STATUS.OK, getMessage(RESPONSE_MESSAGE.ROLE.ALREADY_ASSIGNED, req), result));
    }
    catch (error) {
        next(error);
    }
};
