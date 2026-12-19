import authorizationService from "../services/authorization.service.js";
import { throwAppError } from "../utils/throwError.js";
const authorize = (permissionCode) => {
    return async (req, res, next) => {
        try {
            const { roleId, roleCode } = req.user;
            console.log("ROLE ID:", roleId);
            console.log("ROLE CODE:", roleCode);
            // ==========================================
            // SUPER ADMIN BYPASS
            // ==========================================
            if (roleCode === "SUPER_ADMIN") {
                return next();
            }
            // ==========================================
            // GET ACTUAL ROLE ID
            // ==========================================
            const actualRoleId = typeof roleId === "string"
                ? roleId
                : roleId?._id?.toString();
            console.log("ACTUAL ROLE ID:", actualRoleId);
            if (!actualRoleId) {
                throwAppError("UNAUTHORIZED");
            }
            // ==========================================
            // CHECK PERMISSION
            // ==========================================
            await authorizationService.hasPermission(actualRoleId, permissionCode);
            return next();
        }
        catch (error) {
            next(error);
        }
    };
};
export default authorize;
