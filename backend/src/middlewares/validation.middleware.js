import { validationResult } from "express-validator";
import ApiError from "../utils/ApiError.js";
import HTTP_STATUS from "../enums/httpStatus.enum.js";
import RESPONSE_MESSAGE from "../enums/responseMessage.js";
export const validationMiddleware = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const formattedErrors = errors.array().map(error => {
            const e = error;
            return {
                field: e.path || e.param || e.location,
                message: e.msg,
            };
        });
        // Use the FIRST validation error message as the main message
        const firstErrorMessage = formattedErrors[0]?.message || RESPONSE_MESSAGE.VALIDATION.FAILED;
        return next(new ApiError(HTTP_STATUS.BAD_REQUEST, firstErrorMessage, formattedErrors));
    }
    next();
};
export default validationMiddleware;
