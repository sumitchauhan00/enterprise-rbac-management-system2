import BaseController from "./BaseController.js";
import rolePermissionService from "../services/rolePermission.service.js";
import RESPONSE_MESSAGE from "../enums/responseMessage.js";
import { getMessage } from "../utils/translation.js";
class RolePermissionController extends BaseController {
    constructor() {
        super(rolePermissionService);
    }
    // ==========================================
    // GET ROLE-PERMISSION MATRIX
    // ==========================================
    getPermissionMatrix = async (req, res, next) => {
        try {
            const matrix = await rolePermissionService
                .getPermissionMatrix();
            return res.status(200).json({
                success: true,
                data: matrix
            });
        }
        catch (error) {
            next(error);
        }
    };
    // ==========================================
    // UPDATE ROLE-PERMISSION MATRIX
    // ==========================================
    updatePermissionMatrix = async (req, res, next) => {
        try {
            const { roleId, permissionId, assigned } = req.body;
            const { priority } = req.user;
            const result = await rolePermissionService
                .updatePermissionMatrix(roleId, permissionId, assigned, req.user.id, priority);
            return res.status(200).json({
                success: true,
                message: assigned
                    ? getMessage(RESPONSE_MESSAGE.ROLE_PERMISSION.CREATED, req)
                    : getMessage(RESPONSE_MESSAGE.ROLE_PERMISSION.DELETED, req),
                data: result
            });
        }
        catch (error) {
            next(error);
        }
    };
}
export default new RolePermissionController();
