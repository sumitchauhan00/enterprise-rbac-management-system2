import ApiError from "../utils/ApiError.js";
import { getMessage } from "../utils/translation.js";
const errorHandler = (error, req, res, next) => {
    console.log(error);
    // ==========================================
    // API ERROR
    // ==========================================
    if (error instanceof ApiError) {
        return res.status(error.statusCode).json({
            success: false,
            statusCode: error.statusCode,
            message: getMessage(error.message, req),
            errors: error.errors || null
        });
    }
    // ==========================================
    // UNKNOWN ERROR
    // ==========================================
    return res.status(500).json({
        success: false,
        statusCode: 500,
        message: getMessage("SERVER.INTERNAL_ERROR", req),
        errors: null
    });
};
export default errorHandler;
