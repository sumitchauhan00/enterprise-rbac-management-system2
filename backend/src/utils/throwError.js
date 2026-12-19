import ApiError from "./ApiError.js";
import HTTP_STATUS from "../enums/httpStatus.enum.js";
import RESPONSE_MESSAGE from "../enums/responseMessage.js";
const ERROR_MAP = Object.freeze({
    // ==========================================
    // COMMON
    // ==========================================
    BAD_REQUEST: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.VALIDATION.INVALID_REQUEST,
    },
    NO_CHANGES_DETECTED: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.COMMON.NO_CHANGES,
    },
    NOT_FOUND: {
        statusCode: HTTP_STATUS.NOT_FOUND,
        message: RESPONSE_MESSAGE.COMMON.NOT_FOUND,
    },
    CONFLICT: {
        statusCode: HTTP_STATUS.CONFLICT,
        message: "Conflict occurred.",
    },
    INTERNAL_SERVER_ERROR: {
        statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
        message: RESPONSE_MESSAGE.SERVER.INTERNAL_ERROR,
    },
    // ==========================================
    // AUTH
    // ==========================================
    UNAUTHORIZED: {
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        message: RESPONSE_MESSAGE.AUTH.ACCESS_DENIED,
    },
    FORBIDDEN: {
        statusCode: HTTP_STATUS.FORBIDDEN,
        message: RESPONSE_MESSAGE.AUTH.ACCESS_DENIED,
    },
    INVALID_CREDENTIALS: {
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        message: RESPONSE_MESSAGE.AUTH.INVALID_CREDENTIALS,
    },
    TOKEN_REQUIRED: {
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        message: RESPONSE_MESSAGE.AUTH.TOKEN_REQUIRED,
    },
    INVALID_TOKEN: {
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        message: RESPONSE_MESSAGE.AUTH.INVALID_TOKEN,
    },
    TOKEN_EXPIRED: {
        statusCode: HTTP_STATUS.UNAUTHORIZED,
        message: RESPONSE_MESSAGE.AUTH.TOKEN_EXPIRED,
    },
    INVALID_PHONE_NUMBER: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.AUTH.INVALID_PHONE_NUMBER,
    },
    INVALID_REFRESH_TOKEN: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.AUTH.INVALID_REFRESH_TOKEN
    },
    REFRESH_TOKEN_EXPIRED: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.AUTH.REFRESH_TOKEN_EXPIRED
    },
    // ==========================================
    // USER
    // ==========================================
    USER_NOT_FOUND: {
        statusCode: HTTP_STATUS.NOT_FOUND,
        message: RESPONSE_MESSAGE.USER.NOT_FOUND,
    },
    USER_ALREADY_EXISTS: {
        statusCode: HTTP_STATUS.CONFLICT,
        message: RESPONSE_MESSAGE.USER.ALREADY_EXISTS,
    },
    USERNAME_ALREADY_EXISTS: {
        statusCode: HTTP_STATUS.CONFLICT,
        message: RESPONSE_MESSAGE.USER.USERNAME_ALREADY_EXISTS,
    },
    EMAIL_ALREADY_EXISTS: {
        statusCode: HTTP_STATUS.CONFLICT,
        message: RESPONSE_MESSAGE.USER.EMAIL_ALREADY_EXISTS,
    },
    USER_ALREADY_DELETED: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.USER.ALREADY_DELETED,
    },
    USER_ALREADY_ACTIVE: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.USER.ALREADY_ACTIVE,
    },
    USER_ALREADY_INACTIVE: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.USER.ALREADY_INACTIVE,
    },
    CANNOT_DELETE_SELF: {
        statusCode: HTTP_STATUS.FORBIDDEN,
        message: RESPONSE_MESSAGE.USER.CANNOT_DELETE_SELF,
    },
    CANNOT_UPDATE_SELF: {
        statusCode: HTTP_STATUS.FORBIDDEN,
        message: RESPONSE_MESSAGE.USER.CANNOT_UPDATE_SELF,
    },
    USER_ALREADY_DEACTIVATED: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.USER.ALREADY_DEACTIVATED,
    },
    CANNOT_DEACTIVATE_SELF: {
        statusCode: HTTP_STATUS.FORBIDDEN,
        message: RESPONSE_MESSAGE.USER.CANNOT_DEACTIVATE_SELF,
    },
    // ==========================================
    // ROLE
    // ==========================================
    ROLE_NOT_FOUND: {
        statusCode: HTTP_STATUS.NOT_FOUND,
        message: RESPONSE_MESSAGE.ROLE.NOT_FOUND,
    },
    ROLE_ALREADY_EXISTS: {
        statusCode: HTTP_STATUS.CONFLICT,
        message: RESPONSE_MESSAGE.ROLE.ALREADY_EXISTS,
    },
    ROLE_ALREADY_ASSIGNED: {
        statusCode: HTTP_STATUS.CONFLICT,
        message: RESPONSE_MESSAGE.ROLE.ALREADY_ASSIGNED,
    },
    INVALID_ROLE: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.ROLE.INVALID,
    },
    SYSTEM_ROLE_CANNOT_BE_UPDATED: {
        statusCode: HTTP_STATUS.FORBIDDEN,
        message: RESPONSE_MESSAGE.ROLE.SYSTEM_ROLE_CANNOT_BE_UPDATED,
    },
    SYSTEM_ROLE_CANNOT_BE_DELETED: {
        statusCode: HTTP_STATUS.FORBIDDEN,
        message: RESPONSE_MESSAGE.ROLE.SYSTEM_ROLE_CANNOT_BE_DELETED,
    },
    SYSTEM_ROLE_CANNOT_BE_ASSIGNED: {
        statusCode: HTTP_STATUS.FORBIDDEN,
        message: RESPONSE_MESSAGE.ROLE.SYSTEM_ROLE_CANNOT_BE_ASSIGNED,
    },
    INSUFFICIENT_ROLE_PRIORITY: {
        statusCode: HTTP_STATUS.FORBIDDEN,
        message: RESPONSE_MESSAGE.ROLE.INSUFFICIENT_ROLE_PRIORITY,
    },
    ROLE_ALREADY_DELETED: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.ROLE.ROLE_ALREADY_DELETED
    },
    INVALID_PRIORITY: {
        statusCode: HTTP_STATUS.NOT_ACCEPTABLE,
        message: RESPONSE_MESSAGE.ROLE.INVALID_PRIORITY
    },
    // ==========================================
    // PERMISSION
    // ==========================================
    PERMISSION_NOT_FOUND: {
        statusCode: HTTP_STATUS.NOT_FOUND,
        message: RESPONSE_MESSAGE.PERMISSION.NOT_FOUND,
    },
    PERMISSION_ALREADY_EXISTS: {
        statusCode: HTTP_STATUS.CONFLICT,
        message: RESPONSE_MESSAGE.PERMISSION.ALREADY_EXISTS,
    },
    PERMISSION_ALREADY_ASSIGNED: {
        statusCode: HTTP_STATUS.CONFLICT,
        message: RESPONSE_MESSAGE.PERMISSION.ALREADY_ASSIGNED,
    },
    PERMISSION_DENIED: {
        statusCode: HTTP_STATUS.FORBIDDEN,
        message: RESPONSE_MESSAGE.PERMISSION.DENIED,
    },
    INVALID_PERMISSION: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.PERMISSION.INVALID_PERMISSION
    },
    SYSTEM_PERMISSION_CANNOT_BE_DELETED: {
        statusCode: HTTP_STATUS.FORBIDDEN,
        message: RESPONSE_MESSAGE.PERMISSION.SYSTEM_PERMISSION_CANNOT_BE_DELETED
    },
    PERMISSION_ALREADY_DELETED: {
        statusCode: HTTP_STATUS.FORBIDDEN,
        message: RESPONSE_MESSAGE.PERMISSION.PERMISSION_ALREADY_DELETED
    },
    SYSTEM_PERMISSION_CANNOT_BE_UPDATED: {
        statusCode: HTTP_STATUS.FORBIDDEN,
        message: RESPONSE_MESSAGE.PERMISSION.SYSTEM_PERMISSION_CANNOT_BE_UPDATED
    },
    // ==========================================
    // ROLE PERMISSION
    // ==========================================
    ROLE_PERMISSION_NOT_FOUND: {
        statusCode: HTTP_STATUS.NOT_FOUND,
        message: RESPONSE_MESSAGE.ROLE_PERMISSION.NOT_FOUND,
    },
    ROLE_PERMISSION_ALREADY_EXISTS: {
        statusCode: HTTP_STATUS.CONFLICT,
        message: RESPONSE_MESSAGE.ROLE_PERMISSION.ALREADY_EXISTS,
    },
    ROLE_PERMISSION_ALREADY_DELETED: {
        statusCode: HTTP_STATUS.CONFLICT,
        message: RESPONSE_MESSAGE.ROLE_PERMISSION.ROLE_PERMISSION_ALREADY_DELETED,
    },
    // ==========================================
    // PRODUCT
    // ==========================================
    PRODUCT_NOT_FOUND: {
        statusCode: HTTP_STATUS.NOT_FOUND,
        message: RESPONSE_MESSAGE.PRODUCT.NOT_FOUND,
    },
    PRODUCT_ALREADY_EXISTS: {
        statusCode: HTTP_STATUS.CONFLICT,
        message: RESPONSE_MESSAGE.PRODUCT.ALREADY_EXISTS,
    },
    PRODUCT_ALREADY_DELETED: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.PRODUCT.ALREADY_DELETED,
    },
    // ==========================================
    // CATEGORY
    // ==========================================
    CATEGORY_NOT_FOUND: {
        statusCode: HTTP_STATUS.NOT_FOUND,
        message: RESPONSE_MESSAGE.CATEGORY.NOT_FOUND,
    },
    CATEGORY_ALREADY_EXISTS: {
        statusCode: HTTP_STATUS.CONFLICT,
        message: RESPONSE_MESSAGE.CATEGORY.ALREADY_EXISTS,
    },
    CATEGORY_ALREADY_DELETED: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.CATEGORY.ALREADY_DELETED,
    },
    INVALID_PARENT_CATEGORY: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.CATEGORY.INVALID_PARENT_CATEGORY,
    },
    CATEGORY_HAS_CHILDREN: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.CATEGORY.CATEGORY_HAS_CHILDREN,
    },
    // ==========================================
    // OTP
    // ==========================================
    OTP_NOT_FOUND: {
        statusCode: HTTP_STATUS.NOT_FOUND,
        message: RESPONSE_MESSAGE.OTP.NOT_FOUND,
    },
    INVALID_OTP: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.OTP.INVALID,
    },
    OTP_EXPIRED: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.OTP.EXPIRED,
    },
    OTP_ALREADY_VERIFIED: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.OTP.ALREADY_VERIFIED,
    },
    // ==========================================
    // FILE
    // ==========================================
    FILE_REQUIRED: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.FILE.REQUIRED,
    },
    INVALID_FILE_TYPE: {
        statusCode: HTTP_STATUS.BAD_REQUEST,
        message: RESPONSE_MESSAGE.FILE.INVALID_TYPE,
    },
    FILE_TOO_LARGE: {
        statusCode: HTTP_STATUS.PAYLOAD_TOO_LARGE,
        message: RESPONSE_MESSAGE.FILE.TOO_LARGE,
    },
    FILE_UPLOAD_FAILED: {
        statusCode: HTTP_STATUS.INTERNAL_SERVER_ERROR,
        message: RESPONSE_MESSAGE.FILE.UPLOAD_FAILED,
    },
});
export const throwAppError = (errorKey) => {
    const error = ERROR_MAP[errorKey];
    if (!error) {
        throw new ApiError(HTTP_STATUS.INTERNAL_SERVER_ERROR, "SERVER.INTERNAL_ERROR");
    }
    throw new ApiError(error.statusCode, error.message);
};
