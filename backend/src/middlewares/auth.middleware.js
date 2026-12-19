import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";
import HTTP_STATUS from "../enums/httpStatus.enum.js";
import RESPONSE_MESSAGE from "../enums/responseMessage.js";
export const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            throw new ApiError(HTTP_STATUS.UNAUTHORIZED, RESPONSE_MESSAGE.AUTH.TOKEN_REQUIRED);
        }
        const token = authHeader.split(" ")[1];
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new ApiError(HTTP_STATUS.INTERNAL_SERVER_ERROR, "JWT Secret is missing.");
        }
        const decoded = jwt.verify(token, secret);
        req.user = decoded;
        // console.log("Decoded Token:", decoded);
        next();
    }
    catch (error) {
        if (error instanceof Error &&
            (error.name === "JsonWebTokenError" ||
                error.name === "TokenExpiredError")) {
            return next(new ApiError(HTTP_STATUS.UNAUTHORIZED, RESPONSE_MESSAGE.AUTH.INVALID_TOKEN));
        }
        next(error);
    }
};
